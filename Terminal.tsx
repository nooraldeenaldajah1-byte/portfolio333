import {useEffect,useRef,useState,FormEvent,KeyboardEvent} from 'react';
import {CONFIG,LK} from '../content';import {useI18n} from '../i18n';import {go,SEC} from '../scroll';import {RM} from '../env';
type Line={t:string;c?:string};
const URLRE=/(https?:\/\/\S+)/;
const show=(s:string)=>{const m=URLRE.exec(s);if(!m)return s;const i=s.indexOf(m[1]);return <>{s.slice(0,i)}<a href={m[1]} target="_blank" rel="noopener noreferrer">{m[1]}</a>{s.slice(i+m[1].length)}</>};
/** Simulated portfolio terminal: only the commands in CMD exist. Nothing is ever executed. */
export default function Terminal({open,onClose}:{open:boolean;onClose:()=>void}){
 const {t,lang}=useI18n();const [lines,setLines]=useState<Line[]>([]);const [val,setVal]=useState('');
 const n=useRef(0),busy=useRef(false),hist=useRef<string[]>([]),hi=useRef(0),inp=useRef<HTMLInputElement>(null),out=useRef<HTMLDivElement>(null);
 useEffect(()=>{out.current&&(out.current.scrollTop=out.current.scrollHeight)},[lines]);
 const print=(text:string,c?:string)=>new Promise<void>(res=>{const idx=n.current++,quick=RM||text.length>90;
  setLines(l=>[...l,{t:quick?text:'',c}]);if(quick){res();return}let k=0;
  const iv=setInterval(()=>{k++;setLines(l=>l.map((x,j)=>j===idx?{...x,t:text.slice(0,k)}:x));if(k>=text.length){clearInterval(iv);res()}},7)});
 const CMD:Record<string,()=>string[]>={
  help:()=>['Available commands:','  about      who I am','  skills     what I\'m studying','  projects   my digital lab','  youtube    my channel','  contact    how to reach me','  go <name>  jump to a section ('+SEC.slice(1).join(', ')+')','  whoami · clear · exit'],
  about:()=>[CONFIG.name,'IT student · cybersecurity enthusiast',t('bio')],
  skills:()=>['Learning areas (no fake percentages):',...CONFIG.skills.map((s:any)=>`  ▸ ${s[lang]}: ${s.items.join(', ')}`)],
  projects:()=>CONFIG.projects.length?CONFIG.projects.map((p,i)=>`  [${i+1}] ${p.title[lang]} — ${(p.tech||[]).join(', ')}`):['No projects published yet.','NEW EXPERIMENTS IN DEVELOPMENT. THE NEXT PROJECT IS LOADING...'],
  youtube:()=>[`${CONFIG.youtube.name} (${CONFIG.youtube.handle})`,CONFIG.links.youtube],
  contact:()=>LK.map(l=>`  ${l[0].padEnd(10)} ${(CONFIG.links as any)[l[1]]||'(not set yet)'}`),
  whoami:()=>['visitor@universe — read-only access. Welcome.'],
  sudo:()=>['Nice try. This terminal is a simulation — nothing real runs here.'],
  hack:()=>['Scanning... target: curiosity','Access granted. Keep exploring: try the shield.'],
  shield:()=>{onClose();go(2);return['Routing to the shield...']},
  exit:()=>{onClose();return[]}};
 const run=async(raw:string)=>{const c=raw.trim();if(!c)return;busy.current=true;hist.current.push(c);hi.current=hist.current.length;
  await print('> '+c,'c');const [cmd,...arg]=c.toLowerCase().split(/\s+/);
  if(cmd==='clear'){n.current=0;setLines([])}
  else if(cmd==='go'){const i=SEC.indexOf(arg[0]);if(i<0)await print('usage: go '+SEC.join('|'),'e');else{onClose();go(i)}}
  else if(Object.prototype.hasOwnProperty.call(CMD,cmd)){for(const l of CMD[cmd]())await print(l)}
  else await print(`command not found: ${cmd.slice(0,30)} — type "help"`,'e');
  busy.current=false};
 useEffect(()=>{if(!open)return;setTimeout(()=>inp.current?.focus(),50);
  if(n.current===0&&!busy.current){busy.current=true;print('NOOR.SEC // simulated portfolio terminal v1.0').then(()=>print('Type "help" to begin.')).then(()=>{busy.current=false})}},[open]);
 const submit=(e:FormEvent)=>{e.preventDefault();if(busy.current)return;const v=val;setVal('');run(v)};
 const key=(e:KeyboardEvent)=>{if(e.key==='ArrowUp'){e.preventDefault();hi.current=Math.max(0,hi.current-1);setVal(hist.current[hi.current]||'')}else if(e.key==='ArrowDown'){e.preventDefault();hi.current=Math.min(hist.current.length,hi.current+1);setVal(hist.current[hi.current]||'')}};
 return <div id="term" className={open?'on':''} role="dialog" aria-label="Terminal" onClick={e=>{if(e.target===e.currentTarget)onClose()}}><div className="tw">
  <div className="tb"><span>noor@portfolio:~$ (simulated)</span><button className="chip" onClick={onClose}>esc ✕</button></div>
  <div id="out" ref={out} aria-live="polite">{lines.map((l,i)=><div key={i} className={l.c}>{show(l.t)}</div>)}</div>
  <div className="qk">{['help','about','skills','projects','youtube','contact','clear'].map(c=><button key={c} type="button" onClick={()=>{if(!busy.current)run(c)}}>{c}</button>)}</div>
  <form className="tin" onSubmit={submit}><span style={{color:'var(--red)'}}>&gt;</span><input ref={inp} value={val} onChange={e=>setVal(e.target.value)} onKeyDown={key} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Command"/></form>
 </div></div>}
