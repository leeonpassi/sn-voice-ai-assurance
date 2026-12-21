import {DatabaseSync} from 'node:sqlite';
import {createServer} from 'node:http';
import {createHash,randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {evaluate,policy} from './policy.mjs';

export function ledger(file) {
  const db=new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode=WAL;
    PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY, input TEXT, result TEXT, digest TEXT, created INTEGER);
    CREATE TABLE IF NOT EXISTS reviews(id TEXT PRIMARY KEY, verdict TEXT, at INTEGER);
    CREATE TABLE IF NOT EXISTS outbox(id TEXT PRIMARY KEY, event TEXT);`);
  const lookup=id=>db.prepare('SELECT * FROM runs WHERE id=?').get(id);
  const transaction=fn=>{
    db.exec('BEGIN IMMEDIATE');
    try { const value=fn(); db.exec('COMMIT'); return value; }
    catch(error){db.exec('ROLLBACK');throw error;}
  };
  return {
    close:()=>db.close(),
    submit(id,input){
      const raw=JSON.stringify(input);
      return transaction(()=>{
        const old=lookup(id);
        if(old){
          if(old.input!==raw) throw Error('conflict');
          return JSON.parse(old.result);
        }
        const created=Date.now();
        const result={id,policy,created,...evaluate(input,created)};
        if(JSON.stringify(result).length>7400) throw Error('size');
        result.digest=createHash('sha256').update(JSON.stringify([raw,result])).digest('hex');
        db.prepare('INSERT INTO runs VALUES(?,?,?,?,?)').run(id,raw,JSON.stringify(result),result.digest,created);
        return result;
      });
    },
    replay(id){
      const row=lookup(id);
      if(!row) throw Error('missing');
      const input=JSON.parse(row.input);
      const recorded=JSON.parse(row.result);
      const current=evaluate(input,row.created);
      return {recorded,current,changed:recorded.policy!==policy || recorded.decision!==current.decision ||
        JSON.stringify(recorded.evidence)!==JSON.stringify(current.evidence),
        review:db.prepare('SELECT * FROM reviews WHERE id=?').get(id)??null};
    },
    review(id,{digest,verdict}){
      return transaction(()=>{
        const row=lookup(id);
        if(!row || row.digest!==digest || !['accept','reject'].includes(verdict)) throw Error('conflict');
        const result=JSON.parse(row.result);
        if(verdict==='accept' && (!result.eligible || Date.now()-row.created>900000 || this.replay(id).changed)) throw Error('blocked');
        if(db.prepare('SELECT id FROM reviews WHERE id=?').get(id)) throw Error('conflict');
        db.prepare('INSERT INTO reviews VALUES(?,?,?)').run(id,verdict,Date.now());
        if(verdict==='accept') db.prepare('INSERT INTO outbox VALUES(?,?)').run(id,JSON.stringify({id,digest,policy}));
        return {id,verdict,queued:verdict==='accept'};
      });
    }
  };
}

export function api(store,writer,reviewer){
  if(!writer || !reviewer || writer===reviewer || Math.min(writer.length,reviewer.length)<24) throw Error('Configure distinct service keys');
  return createServer(async(req,res)=>{
    const trace=randomUUID();
    function send(status,value){
      res.writeHead(status,{'Content-Type':'application/json','X-Request-ID':trace,'Cache-Control':'no-store'});
      res.end(JSON.stringify(value));
      console.log(JSON.stringify({trace,status,policy}));
    }
    if(req.url==='/health' && req.method==='GET') return send(200,{policy});
    const submit=req.url==='/v1/runs' && req.method==='POST';
    const match=/^\/v1\/runs\/([a-zA-Z0-9_-]{1,64})\/(replay|review)$/.exec(req.url);
    if(!submit && !match) return send(404,{});
    if(req.headers.authorization!=='Bearer '+(submit?writer:reviewer)) return send(403,{});
    try {
      if(match?.[2]==='replay' && req.method==='GET') return send(200,store.replay(match[1]));
      if(req.method!=='POST'||match?.[2]==='replay') return send(405,{});
      const parts=[];
      let size=0;
      for await(const part of req){size+=part.length;if(size>16000)return send(413,{});parts.push(part);}
      const data=JSON.parse(Buffer.concat(parts).toString());
      const id=submit?req.headers['idempotency-key']:match[1];
      if(!id || !/^[a-zA-Z0-9_-]{1,64}$/.test(id)) return send(400,{});
      send(200,submit?store.submit(id,data):store.review(id,data));
    }catch(error){
      const code={conflict:409,blocked:409,missing:404}[error.message];
      send(code||422,{error:code?error.message:'invalid request or processing failure'});
    }
  });
}

if(import.meta.main){
  const read=name=>readFileSync('/run/secrets/'+name,'utf8').trim();
  const store=ledger('/data/runs.sqlite');
  const server=api(store,read('writer'),read('reviewer'));
  server.requestTimeout=15000;
  server.listen(8080,'0.0.0.0');
  process.on('SIGTERM',()=>server.close(()=>store.close()));
}
