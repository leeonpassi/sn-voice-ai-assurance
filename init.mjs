import {randomBytes} from 'node:crypto';
import {mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('.data',{recursive:true,mode:0o700});
for(const name of ['writer','reviewer']){
  try{writeFileSync('.data/'+name,randomBytes(32).toString('hex'),{flag:'wx',mode:0o644});}
  catch(err){if(err.code!=='EEXIST')throw err;}
}
