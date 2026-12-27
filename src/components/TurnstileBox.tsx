import { useEffect, useRef, useState } from 'react'
import { TURNSTILE_SITE_KEY } from '../lib/turnstile'
type TurnstileApi = {render:(el:HTMLElement,opts:{sitekey:string;callback:(token:string)=>void;'expired-callback':()=>void;'error-callback':()=>void;theme:'auto'})=>string;reset:(id:string)=>void;remove:(id:string)=>void}
declare global { interface Window { turnstile?: TurnstileApi } }
let loader:Promise<void>|undefined
function loadScript(){
  if(window.turnstile)return Promise.resolve()
  if(!loader)loader=new Promise<void>((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async=true
    script.onload=()=>resolve()
    script.onerror=()=>{script.remove();loader=undefined;reject(new Error('Human check unavailable'))}
    document.head.appendChild(script)
  })
  return loader
}
export function TurnstileBox({onToken,resetKey}:{onToken:(token:string)=>void;resetKey:number}){
  const ref=useRef<HTMLDivElement>(null),widget=useRef<string|null>(null),cb=useRef(onToken)
  const [error,setError]=useState(false)
  useEffect(()=>{cb.current=onToken},[onToken])
  useEffect(()=>{
    if(!TURNSTILE_SITE_KEY||!ref.current)return
    let cancelled=false
    const el=ref.current
    loadScript().then(()=>{
      if(cancelled)return
      if(!window.turnstile){setError(true);return}
      widget.current=window.turnstile.render(el,{sitekey:TURNSTILE_SITE_KEY,theme:'auto',callback:t=>{setError(false);cb.current(t)},'expired-callback':()=>cb.current(''),'error-callback':()=>{setError(true);cb.current('')}})
    }).catch(()=>{if(!cancelled)setError(true)})
    return()=>{cancelled=true;if(widget.current)window.turnstile?.remove(widget.current);widget.current=null}
  },[])
  useEffect(()=>{if(resetKey>0&&widget.current){window.turnstile?.reset(widget.current);cb.current('')}},[resetKey])
  return TURNSTILE_SITE_KEY?<div><div ref={ref}/>{error&&<p role="status">The human check is unavailable. Reload the page to try again.</p>}</div>:null
}
