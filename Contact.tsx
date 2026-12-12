import {useState,FormEvent} from 'react';
import {CONFIG,LK,href} from '../content';import {useI18n} from '../i18n';import {toast} from '../toast';
export default function Contact(){const {t}=useI18n();
 const [f,setF]=useState({name:'',email:'',message:''});const [err,setErr]=useState<any>({});const [st,setSt]=useState<'idle'|'nc'|'busy'|'ok'|'fail'>('idle');
 const submit=async(e:FormEvent)=>{e.preventDefault();
  const v={name:f.name.trim().length>1,email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()),message:f.message.trim().length>=10};
  setErr({name:!v.name&&t('v1'),email:!v.email&&t('v2'),message:!v.message&&t('v3')});if(!(v.name&&v.email&&v.message))return;
  if(!CONFIG.formEndpoint){setSt('nc');return}
  setSt('busy');try{const r=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(f)});if(!r.ok)throw 0;setSt('ok');setF({name:'',email:'',message:''})}catch{setSt('fail')}};
 const L=(k:string)=>(CONFIG.links as any)[k];
 return <section id="contact"><div className="wrap cgrid">
  <div className="txt blk"><h2>{t('coT')}</h2><p>{t('coL')}</p>
   <div className="links">{LK.map(l=>L(l[1])?<a key={l[1]} className="glass" href={href(l[1],L(l[1]))} target="_blank" rel="noopener noreferrer"><span>{l[0]}</span><span>↗</span></a>:<span key={l[1]} className="glass" style={{padding:'14px 18px',font:'400 14px var(--mono)',color:'var(--mut)'}}>{l[0]} {t('noLink')}</span>)}</div></div>
  <form className="glass" onSubmit={submit} noValidate>
   {([['name','fn','text','name'],['email','fe','email','email'],['message','fm','','']] as const).map(([k,lab,type,ac])=><label key={k}><span>{t(lab)}</span>
    {k==='message'?<textarea rows={5} value={f.message} onChange={e=>setF({...f,message:e.target.value})}/>:<input type={type} autoComplete={ac} value={(f as any)[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>}
    <span className="err">{err[k]||''}</span></label>)}
   <button className="btn" type="submit">{t('send')}</button>
   <div id="fs" role="status">{st==='nc'&&<><span>{t('nc')} </span><button type="button" className="chip" onClick={()=>navigator.clipboard?.writeText(`${f.name} <${f.email}>\n\n${f.message}`).then(()=>toast('✓'))}>{t('copy')}</button></>}
    {st==='busy'&&'…'}{st==='ok'&&t('sentok')}{st==='fail'&&t('senterr')}</div>
  </form></div></section>}
