import {CONFIG} from '../content';import {useI18n} from '../i18n';
export default function Projects({onOpen}:{onOpen:(i:number)=>void}){const {t,lang}=useI18n();const P=CONFIG.projects;
 return <section id="projects"><div className="wrap">
  <div className="txt blk"><h2>{t('prT')}</h2><p>{t('prL')}</p></div>
  <div className="cards">{P.length?P.map((p,i)=><button key={i} className="glass pc" onClick={()=>onOpen(i)}><div><h3>{p.title[lang]}</h3><p className="mut">{p.desc[lang]}</p></div><small>{(p.tech||[]).join(' · ')}</small></button>)
   :['e1','e2','e3'].map((k,i)=><div key={k} className="glass pc empty"><div><h3>{t(k)}</h3></div><div className="load"><i style={{animationDelay:i*.5+'s'}}/></div></div>)}</div>
 </div></section>}
