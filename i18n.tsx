import {createContext,useContext,useLayoutEffect,useState,ReactNode} from 'react';
import {I} from './dictionary';
export type Lang='en'|'ar';
const Ctx=createContext<any>(null);
export const useI18n=()=>useContext(Ctx);
export function I18nProvider({children}:{children:ReactNode}){
 const [lang,setLang]=useState<Lang>(()=>{try{return (localStorage.getItem('lang') as Lang)||'en'}catch{return 'en'}});
 useLayoutEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';try{localStorage.setItem('lang',lang)}catch{}},[lang]);
 const t=(k:string):any=>I[lang][k];
 return <Ctx.Provider value={{lang,t,toggle:()=>setLang(l=>l==='en'?'ar':'en')}}>{children}</Ctx.Provider>}
