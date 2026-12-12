import {CONFIG} from '../content';import {useI18n} from '../i18n';
export default function YouTube(){const {t}=useI18n();const V=CONFIG.youtube.videos;
 return <section id="youtube"><div className="wrap ytbox">
  <div className="blk"><div className="ytlogo"><b>N</b><div><h2 style={{margin:0,fontSize:'clamp(24px,3.4vw,40px)'}}>{CONFIG.youtube.name}</h2><span className="role">{CONFIG.youtube.handle}</span></div></div>
   <p>{t('ytL')}</p><div className="btns"><a className="btn" href={CONFIG.links.youtube} target="_blank" rel="noopener noreferrer">{t('sub1')}</a></div></div>
  <div className="cards" style={{gridTemplateColumns:'1fr'}}>{V.length?V.map((v,i)=><a key={i} className="glass pc" href={v.url} target="_blank" rel="noopener noreferrer">{v.thumb&&<img src={v.thumb} alt="" style={{width:'100%',borderRadius:10}}/>}<h3>{v.title}</h3></a>)
   :<div className="glass pc empty"><p className="mut">{t('nov')}</p><div className="load"><i/></div></div>}</div>
 </div></section>}
