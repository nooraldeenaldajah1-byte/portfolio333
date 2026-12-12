import {useEffect,useRef} from 'react';import {FINE,RM} from '../env';
export default function Cursor(){const r=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!FINE||RM)return;document.body.classList.add('cc');const c=r.current!;let x=0,y=0,tx=0,ty=0,id=0;
  const mv=(e:PointerEvent)=>{tx=e.clientX;ty=e.clientY;c.classList.toggle('h',!!(e.target as Element).closest('a,button,input,textarea')||document.body.style.cursor==='pointer')};
  addEventListener('pointermove',mv,{passive:true});const k=()=>{x+=(tx-x)*.25;y+=(ty-y)*.25;c.style.transform=`translate(${x-13}px,${y-13}px)`;id=requestAnimationFrame(k)};k();
  return()=>{removeEventListener('pointermove',mv);cancelAnimationFrame(id);document.body.classList.remove('cc')}},[]);
 return <div id="cur" ref={r}/>}
