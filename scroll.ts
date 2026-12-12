import {RM} from './env';
export const SEC=['welcome','identity','skills','projects','youtube','contact'];
let tops:number[]=[];
export const measure=()=>{tops=SEC.map(id=>document.getElementById(id)!.offsetTop)};
/** continuous section index (e.g. 1.4 = 40% of the way from Identity to Skills) */
export function sIndex(){const y=scrollY;let i=0;for(let k=0;k<6;k++)if(tops[k]<=y+2)i=k;
 const end=i<5?tops[i+1]:document.documentElement.scrollHeight-innerHeight;
 const f=i<5?Math.min(1,Math.max(0,(y-tops[i])/Math.max(1,end-tops[i]))):0;return i+f}
export function go(i:number){document.getElementById(SEC[i])!.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});history.replaceState(null,'','#'+SEC[i])}
