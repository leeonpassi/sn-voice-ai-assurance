import {html,css} from 'lit'
import {AIUXElement} from '@servicenow/aiux/aiux-components-core'
class Calls extends AIUXElement{
 static properties={items:{state:true},call:{state:true},review:{state:true},busy:{state:true},error:{state:true}}
 static styles=css`
 :host{display:block;min-height:100vh;background:#f7f7fc;color:#23233d;font:16px/1.5 system-ui}
 main{max-width:1240px;margin:auto;padding:4vw}h1{font-size:clamp(32px,4vw,54px);line-height:1.1;letter-spacing:-2px;margin:12px 0}small{font-weight:650;color:#6650b1}
 section{display:grid;grid-template-columns:260px 1fr;gap:28px;margin-top:32px}
 article,aside{background:white;padding:24px;border-radius:20px;border:1px solid #ddddec}
 button{background:#5534b7;border:0;border-radius:12px;color:white;font:inherit;cursor:pointer;padding:13px 18px}button:disabled{opacity:.6}
 nav button{display:block;text-align:left;background:none;color:#353151;width:100%;margin:8px 0}nav button[aria-pressed=true]{background:#e6e1ff}
 nav span{display:block;font-size:14px}ul{padding:0;list-style:none}li{display:grid;grid-template-columns:1fr 1fr 90px;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #eee}i{display:block;background:#7359d1;height:10px;border-radius:6px}b{font-variant-numeric:tabular-nums}
 aside{background:#f4f1ff}h2,h3{margin-top:0}a{color:#5038a0} @media(max-width:740px){section{grid-template-columns:1fr}nav{max-height:180px;overflow:auto}li{grid-template-columns:1fr 70px}i{display:none}}
 `
 async api(action,id){
  const r=await fetch('/api/x_snc_ai_voice/workflow/case',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-UserToken':window.g_ck},body:JSON.stringify({action,id})})
  if(!r.ok)throw Error('Unable to complete this step. Check access and agent execution history.')
  return (await r.json()).result
 }
 async firstUpdated(){try{this.items=(await this.api('list')).items;this.call=this.items[0]}catch(e){this.error=e.message}}
 async run(){
  this.busy=true;this.error=''
  try{
   if(!this.review)this.review=await this.api('start',this.call.id)
   for(let i=0;i<48;i++){
    const res=await this.api('read',this.review.id)
    this.review={...this.review,...res}
    if(res.briefing)return
    await new Promise(done=>setTimeout(done,2500))
   }
   this.error='Still waiting for a verified agent response. Check again shortly.'
  }catch(e){this.error=e.message}finally{this.busy=false}
 }
 render(){
  const c=this.call,r=this.review
  return html`<main><small>CONTACT CENTER &nbsp; / &nbsp; SUPERVISOR</small><h1>Which calls need coaching?</h1><p>Compare call events and ask Now Assist to flag a moment for your next one-to-one.</p>
  ${this.error?html`<p role="alert">${this.error}</p>`:''}
  ${!c?html`<p>${this.items?'No accessible voice events linked to calls.':'Loading recent calls…'}</p>`:html`
  <section><nav><strong>Recent calls</strong>${this.items.map(x=>html`<button ?disabled=${this.busy} aria-pressed=${x===c} @click=${()=>{this.call=x;this.review=null;this.error=''}}>${x.label}<span>${x.when}</span></button>`)}</nav>
  <article><h2>${c.label} · ${c.status}</h2><a href=${'/interaction.do?sys_id='+c.id}>Open interaction ↗</a>
  <p>Recorded event durations in sequence. Events can overlap.</p>
  <ul>${c.facts.map(f=>html`<li><div>${f.event.replaceAll('_',' ')}<br><small>${f.status}</small></div><i style=${'width:'+Math.max(1,100*f.ms/Math.max(1,...c.facts.map(x=>x.ms)))+'%'}></i><b>${f.ms} ms</b></li>`)}</ul>
  <aside aria-live="polite"><h3>Coaching brief</h3>${r?.briefing?html`<p>${r.briefing}</p>${r.state==='Accepted'?'Saved for coaching':html`<button @click=${async()=>{try{this.review=await this.api('accept',r.id)}catch(e){this.error=e.message}}}>Save for coaching</button>`}`:html`<button ?disabled=${this.busy} @click=${this.run}>${this.busy?'Reviewing call events…':r?'Check progress':'Ask Now Assist'}</button>`}</aside>
  </article></section>`}</main>`
 }
}
customElements.define('live-review',Calls)
