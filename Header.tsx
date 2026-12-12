import {useState,MouseEvent} from 'react';
import {useI18n} from '../i18n';import {go,SEC} from '../scroll';
export default function Header({active,onTerm}:{active:number;onTerm:()=>void}){
 const {t,lang,toggle}=useI18n();const [open,setOpen]=useState(false);const names:string[]=t('n');
 const nav=(i:number)=>(e:MouseEvent)=>{e.preventDefault();setOpen(false);go(i)};
 return <>
  <header>
   <a className="brand" href="#welcome" onClick={nav(0)}><i/>NOOR.SEC</a>
   <nav id="nav" className={open?'open':''} aria-label="Main"><ul>{names.map((n,i)=><li key={i}><a href={'#'+SEC[i]} aria-current={active===i} onClick={nav(i)}>{n}</a></li>)}</ul></nav>
   <div className="tools">
    <button className="chip" onClick={onTerm} aria-label="Open terminal">&gt;_</button>
    <button className="chip" onClick={toggle} aria-label="Language">{lang==='ar'?'EN':'عربي'}</button>
    <button className="chip" id="menu" aria-expanded={open} aria-label="Menu" onClick={()=>setOpen(o=>!o)}>☰</button>
   </div>
  </header>
  <div className="dots" aria-hidden="true">{names.map((n,i)=><a key={i} href={'#'+SEC[i]} aria-current={active===i} aria-label={n} onClick={nav(i)}/>)}</div></>}
