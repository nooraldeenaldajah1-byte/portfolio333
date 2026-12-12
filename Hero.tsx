import {CONFIG} from '../content';import {useI18n} from '../i18n';import {go} from '../scroll';
export default function Hero(){const {t}=useI18n();
 return <section id="welcome"><div className="wrap"><div className="txt blk">
  <div className="badge glass"><img src={CONFIG.photo} alt="Noor Aldeen"/><span>{t('badge')}</span></div>
  <h1 dangerouslySetInnerHTML={{__html:t('h1')}}/>
  <p className="role">{t('sub')}</p><p className="mut">{t('arline')}</p>
  <div className="btns">
   <a className="btn" href="#identity" onClick={e=>{e.preventDefault();go(1)}}>{t('cta1')}</a>
   <a className="btn ghost" href="#projects" onClick={e=>{e.preventDefault();go(3)}}>{t('cta2')}</a>
  </div></div></div></section>}
