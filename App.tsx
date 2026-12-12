import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {CONFIG} from './content';import {useI18n} from './i18n';import {go,measure,sIndex,SEC} from './scroll';import {toast} from './toast';
import {createUniverse} from './universe';
import Header from './components/Header';import Hero from './components/Hero';import Identity from './components/Identity';import Skills from './components/Skills';
import Projects from './components/Projects';import YouTube from './components/YouTube';import Contact from './components/Contact';
import Terminal from './components/Terminal';import ProjectModal from './components/ProjectModal';import Cursor from './components/Cursor';

function Toast(){const [m,setM]=useState('');const [on,setOn]=useState(false);const tm=useRef<any>();
 useEffect(()=>{const h=(e:any)=>{setM(e.detail);setOn(true);clearTimeout(tm.current);tm.current=setTimeout(()=>setOn(false),3200)};addEventListener('toast',h);return()=>removeEventListener('toast',h)},[]);
 return <div id="toast" role="status" style={{opacity:on?1:0}}>{m}</div>}

const KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export default function App(){
 const {t,lang}=useI18n();const tRef=useRef(t);tRef.current=t;
 const [unlocked,setUnlocked]=useState(false),[term,setTerm]=useState(false),[proj,setProj]=useState<number|null>(null),[active,setActive]=useState(0),[nogl,setNogl]=useState(false);
 const un=useRef(false);un.current=unlocked;
 const canvas=useRef<HTMLCanvasElement>(null),uni=useRef<any>(null),eggs=useRef(0),kp=useRef(0);

 useLayoutEffect(()=>{measure()},[lang,unlocked,nogl]);
 useEffect(()=>{document.body.classList.toggle('nogl',nogl)},[nogl]);
 useEffect(()=>{uni.current?.layout()},[lang]);

 useEffect(()=>{
  const onR=()=>measure(),onS=()=>setActive(Math.round(sIndex()));
  addEventListener('resize',onR);addEventListener('load',onR);addEventListener('scroll',onS,{passive:true});measure();onS();
  try{uni.current=createUniverse(canvas.current!,{isUnlocked:()=>un.current,onUnlock:()=>{setUnlocked(true);toast(tRef.current('unlocked'));
    setTimeout(()=>{measure();document.getElementById('sk')?.scrollIntoView({behavior:'smooth',block:'center'})},80)}})}
  catch(e){console.warn('3D unavailable, using fallback',e);setNogl(true);setUnlocked(true)}
  const i=SEC.indexOf(location.hash.slice(1));if(i>0)setTimeout(()=>go(i),200);
  console.log('%cNOOR.SEC','color:#ff2a3d;font:800 22px sans-serif','\nCurious? Press ` for the terminal.');
  return()=>{removeEventListener('resize',onR);removeEventListener('load',onR);removeEventListener('scroll',onS);uni.current?.dispose()}},[]);

 useEffect(()=>{const k=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){setTerm(false);setProj(null)}
   if(e.key==='`'&&!/INPUT|TEXTAREA/.test((document.activeElement as Element).tagName)){e.preventDefault();setTerm(o=>!o)}
   kp.current=e.key===KONAMI[kp.current]?kp.current+1:(e.key===KONAMI[0]?1:0);
   if(kp.current===KONAMI.length){kp.current=0;uni.current?.pulse();toast('◈ RED ALERT: you found the hidden channel.')}};
  addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);

 const egg=()=>{if(++eggs.current>=5){eggs.current=0;uni.current?.pulse();toast('◈ Hidden message: curiosity is the first exploit.')}};
 return <>
  <a className="skip" href="#identity">{t('skip')}</a>
  <canvas id="gl" ref={canvas} aria-hidden="true"/><div id="flash"/><Cursor/><Toast/>
  <Header active={active} onTerm={()=>setTerm(true)}/>
  <main><Hero/><Identity/>
   <Skills unlocked={unlocked} onUnlock={()=>uni.current?uni.current.unlock():setUnlocked(true)}/>
   <Projects onOpen={setProj}/><YouTube/><Contact/></main>
  <footer><span onClick={egg}>© {CONFIG.name}</span> · <span>{t('hid')}</span></footer>
  <Terminal open={term} onClose={()=>setTerm(false)}/><ProjectModal index={proj} onClose={()=>setProj(null)}/>
 </>}
