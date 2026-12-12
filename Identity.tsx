import {useRef,PointerEvent} from 'react';
import {CONFIG,LK,href} from '../content';import {useI18n} from '../i18n';import {RM} from '../env';
export default function Identity(){const {t}=useI18n();const ref=useRef<HTMLDivElement>(null);
 const move=(e:PointerEvent)=>{if(RM)return;const el=ref.current!,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty('--ry',(x-.5)*16+'deg');el.style.setProperty('--rx',(.5-y)*14+'deg');el.style.setProperty('--gx',x*100+'%');el.style.setProperty('--gy',y*100+'%')};
 const leave=()=>{ref.current!.style.setProperty('--rx','0deg');ref.current!.style.setProperty('--ry','0deg')};
 return <section id="identity"><div className="wrap idgrid">
  <div className="txt blk"><h2>{t('idT')}</h2><p>{t('bio')}</p>
   <div className="trio">{[1,2,3].map(n=><div className="glass" key={n}><b>{t('t'+n)}</b><span>{t('t'+n+'b')}</span></div>)}</div></div>
  <div className="card3d"><div className="card glass" ref={ref} tabIndex={0} aria-label="Digital identity card" onPointerMove={move} onPointerLeave={leave}>
   <div className="ph"><img src={CONFIG.photo} alt="Portrait of Noor Aldeen Raed Al-Dajjah"/></div>
   <h3>{CONFIG.name}</h3><div className="ar" lang="ar" dir="rtl">نور الدين رائد الدعجة</div>
   <div className="tags"><span>{t('tag1')}</span><span>{t('tag2')}</span><span>ACCESS: PUBLIC</span></div>
   <div className="soc">{LK.filter(l=>(CONFIG.links as any)[l[1]]).map(l=><a key={l[1]} href={href(l[1],(CONFIG.links as any)[l[1]])} target="_blank" rel="noopener noreferrer">{l[0]}</a>)}</div>
  </div></div></div></section>}
