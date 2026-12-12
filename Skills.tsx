import {CONFIG} from '../content';import {useI18n} from '../i18n';
export default function Skills({unlocked,onUnlock}:{unlocked:boolean;onUnlock:()=>void}){const {t,lang}=useI18n();
 return <section id="skills"><div className="wrap">
  <div className="txt blk"><h2>{t('skT')}</h2><p>{t('skL')}</p>
   {!unlocked&&<div id="unlock"><span className="mut" style={{font:'400 13px var(--mono)'}}>{t('shP')}</span><button className="btn" onClick={onUnlock}>{t('unl')}</button></div>}</div>
  <div id="sk" className={unlocked?'on':''} aria-live="polite">
   {unlocked&&CONFIG.skills.map((s:any,i:number)=><article className="glass" key={i} style={{animationDelay:i*90+'ms'}}><h3>{s[lang]}</h3><ul>{s.items.map((x:string)=><li key={x}>{x}</li>)}</ul><em>◦ {t('st')}</em></article>)}
  </div></div></section>}
