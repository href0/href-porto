import { useRef, useState, type FormEvent } from 'react'
import { Send, CheckCircle, Copy } from 'lucide-react'
import { CONTACT_CHANNELS, profile, type ContactChannelId } from '../content'
import { SectionHeading, ExternalLink } from './PortfolioSections'
import { TurnstileBox } from './TurnstileBox'
import { TURNSTILE_SITE_KEY } from '../lib/turnstile'

type Fields={name:string;replyTo:string;subject:string;message:string}
type FieldErrors=Partial<Record<keyof Fields,string>>
const blank:Fields={name:'',replyTo:'',subject:'',message:''}
const labels:{key:keyof Fields;label:string;type:string;autoComplete?:string;min:number;max:number;placeholder:string}[]=[
  {key:'name',label:'Your name',type:'text',autoComplete:'name',min:2,max:100,placeholder:'Name'},
  {key:'replyTo',label:'Reply email',type:'email',autoComplete:'email',min:3,max:254,placeholder:'you@example.com'},
  {key:'subject',label:'Subject',type:'text',min:3,max:140,placeholder:'What are you working on?'},
  {key:'message',label:'Your message',type:'textarea',min:10,max:4000,placeholder:'Tell me a little about what you have in mind…'},
]
export function Contact(){
  const [channel,setChannel]=useState<ContactChannelId>('hello')
  const [fields,setFields]=useState<Fields>(blank)
  const [errors,setErrors]=useState<FieldErrors>({})
  const [website,setWebsite]=useState('')
  const [token,setToken]=useState('')
  const [resetKey,setResetKey]=useState(0)
  const [busy,setBusy]=useState(false)
  const submission=useRef(false)
  const [status,setStatus]=useState<{kind:'success'|'error';message:string}|null>(null)
  const [copied,setCopied]=useState('')
  const selected=CONTACT_CHANNELS.find(c=>c.id===channel)!
  function update(k:keyof Fields,v:string){setFields(f=>({...f,[k]:v}));setErrors(e=>({...e,[k]:undefined}));setStatus(null)}
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    if(submission.current)return
    const next:FieldErrors={}
    for(const l of labels){const v=fields[l.key].trim();if(v.length<l.min||v.length>l.max)next[l.key]='Enter '+l.label.toLowerCase()+' ('+l.min+'–'+l.max+' characters).'}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.replyTo.trim()))next.replyTo='Enter a valid email address.'
    setErrors(next)
    if(Object.keys(next).length){setStatus({kind:'error',message:'Please check the highlighted fields.'});return}
    if(TURNSTILE_SITE_KEY&&!token){setStatus({kind:'error',message:'Please complete the human check.'});return}
    submission.current=true;setBusy(true);setStatus(null)
    try{
      const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...fields,channel,website,turnstileToken:token})})
      const data=await res.json().catch(()=>null) as {ok?:boolean;error?:string;fieldErrors?:FieldErrors}|null
      if(!res.ok||data?.ok!==true){setErrors(data?.fieldErrors??{});setStatus({kind:'error',message:data?.error??'The postbox is unavailable right now. Your message is still here; try again later.'});return}
      setStatus({kind:'success',message:'Your message has been sent. Thank you for reaching out.'});setFields(blank);setWebsite('')
    }catch{setStatus({kind:'error',message:'The message could not be sent. Your draft is still here; please try again.'})}
    finally{submission.current=false;setBusy(false);setResetKey(k=>k+1);setToken('')}
  }
  async function copy(){try{await navigator.clipboard.writeText(selected.address);setCopied('Address copied.')}catch{setCopied(selected.address)}}
  return <section className="wrap section page-section"><SectionHeading eyebrow="THE POSTBOX / CONTACT" title="Let’s grow something together." description="Have a backend challenge, an opportunity or a question about my work? Leave a note here; I’d love to hear from you." illustration={4}/>
    <div className="postbox-layout"><aside className="postbox-aside"><h2>Where to send your note</h2><div className="contact-channels" role="group" aria-label="Contact channel">{CONTACT_CHANNELS.map(c=><button key={c.id} aria-pressed={channel===c.id} disabled={busy} onClick={()=>{setChannel(c.id);setCopied('');setStatus(null)}}><strong>{c.label}</strong><small>{c.purpose}</small><span>{c.address}</span></button>)}</div><button className="small-button copy-button" onClick={copy}><Copy size={15}/> Copy address</button><p role="status" className="copy-state">{copied}</p><div className="socials"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><a href={profile.resume} download>CV</a></div></aside>
      <form className="postbox-form" onSubmit={submit} noValidate><h2>Leave a note</h2><p className="recipient">To: {selected.address}</p><div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave blank</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div>
      <fieldset disabled={busy}><div className="form-fields">{labels.map(l=><div className={'field field-'+l.key} key={l.key}><label htmlFor={'contact-'+l.key}>{l.label}</label>{l.type==='textarea'?<textarea id={'contact-'+l.key} value={fields[l.key]} onChange={e=>update(l.key,e.target.value)} placeholder={l.placeholder} rows={6} required maxLength={l.max} aria-invalid={!!errors[l.key]} aria-describedby={errors[l.key]?'error-'+l.key:undefined}/>:<input id={'contact-'+l.key} type={l.type} name={l.key} autoComplete={l.autoComplete} required minLength={l.min} maxLength={l.max} placeholder={l.placeholder} value={fields[l.key]} onChange={e=>update(l.key,e.target.value)} aria-invalid={!!errors[l.key]} aria-describedby={errors[l.key]?'error-'+l.key:undefined}/>}</div>).map((field,i)=><div key={labels[i].key} className={'field-wrap field-'+labels[i].key}>{field}{errors[labels[i].key]&&<p className="field-error" id={'error-'+labels[i].key}>{errors[labels[i].key]}</p>}</div>)}</div>
      <TurnstileBox onToken={setToken} resetKey={resetKey}/><button className="primary submit-note" type="submit" disabled={busy}>{busy?'Sending…':'Send your note'} <Send size={17} aria-hidden="true"/></button></fieldset>
      <p className="form-privacy">Your details are used only to deliver and respond to this message. No account needed.</p>{status&&<div className={'form-status '+status.kind} role={status.kind==='error'?'alert':'status'}>{status.kind==='success'&&<CheckCircle size={19}/>}<span>{status.message}</span></div>}</form></div>
  </section>
}
