import {CONFIG} from '../content';import {useI18n} from '../i18n';
export default function ProjectModal({index,onClose}:{index:number|null;onClose:()=>void}){const {lang}=useI18n();const p=index!==null?CONFIG.projects[index]:null;
 return <div id="pm" className={p?'on':''} role="dialog" aria-label="Project" onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
  {p&&<div className="glass"><h2 style={{fontSize:28}}>{p.title[lang]}</h2><p>{p.desc[lang]}</p><p className="role">{(p.tech||[]).join(' · ')}</p>
   {(p.images||[]).map(s=><img key={s} src={s} alt="" style={{width:'100%',borderRadius:10,marginBottom:10}}/>)}
   <div className="btns">{p.github&&<a className="btn ghost" target="_blank" rel="noopener noreferrer" href={p.github}>GitHub</a>}{p.demo&&<a className="btn" target="_blank" rel="noopener noreferrer" href={p.demo}>Live demo</a>}<button className="btn ghost" autoFocus onClick={onClose}>✕</button></div></div>}</div>}
