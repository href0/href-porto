import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handleContact } from '../worker/contact.ts'
const origin='https://preview.example.test'
const valid={channel:'business',name:'Test Visitor',replyTo:'visitor@example.test',subject:'Test opportunity',message:'This is an automated mock test.',website:''}
const env={ASSETS:{fetch:async()=>new Response('asset')},CONTACT_DESTINATION_EMAIL:'recipient@example.test'}
const request=(body=valid,opts={})=>new Request(origin+'/api/contact',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...opts.headers},body:typeof body==='string'?body:JSON.stringify(body),...('method' in opts?{method:opts.method}:{})})
test('each allowed channel dispatches a MIME message from a fixed byhref sender; reply email is not sender',async()=>{
 for(const channel of ['hello','business','dev','herman']){
  let call
  const res=await handleContact(request({...valid,channel}),env,async(...args)=>{call=args})
  assert.equal(res.status,200)
  assert.equal((await res.json()).channel,channel+'@byhref.dev')
  assert.deepEqual(call.slice(0,2),[channel+'@byhref.dev','recipient@example.test'])
  assert.match(call[2],/Reply-To: <visitor@example.test>/)
  assert.match(call[2],/Content-Transfer-Encoding: base64/)
 }
})
test('rejects cross-origin, missing origin, unsupported method',async()=>{
 const never=async()=>assert.fail('unexpected send')
 assert.equal((await handleContact(request(valid,{headers:{Origin:'https://other.example.test'}}),env,never)).status,403)
 assert.equal((await handleContact(new Request(origin+'/api/contact',{method:'POST',body:'{}'}),env,never)).status,403)
 assert.equal((await handleContact(new Request(origin+'/api/contact',{method:'GET'}),env,never)).status,405)
})
test('rejects malformed, null, array, invalid fields and over-limit body',async()=>{
 const never=async()=>assert.fail('unexpected send')
 for(const invalid of ['{','null','[]']) assert.equal((await handleContact(request(invalid),env,never)).status,400)
 const result=await handleContact(request({...valid,replyTo:'invalid',message:'short'}),env,never)
 assert.equal(result.status,400);assert.ok((await result.json()).fieldErrors.replyTo)
 assert.equal((await handleContact(request({...valid,message:'あ'.repeat(6000)}),env,never)).status,413)
})
test('honeypot, rate limit, missing configuration, missing Turnstile token, and send failure',async()=>{
 const never=async()=>assert.fail('unexpected send')
 assert.equal((await handleContact(request({...valid,website:'bot'}),env,never)).status,200)
 assert.equal((await handleContact(request(),{...env,CONTACT_RATE_LIMITER:{limit:async()=>({success:false})}},never)).status,429)
 assert.equal((await handleContact(request(),{...env,CONTACT_RATE_LIMITER:{limit:async()=>{throw Error('unavailable')}}},never)).status,503)
 assert.equal((await handleContact(request(),env)).status,503)
 assert.equal((await handleContact(request(),{...env,TURNSTILE_SECRET_KEY:'test'},never)).status,403)
 assert.equal((await handleContact(request(),env,async()=>{throw Error('mock send failure')})).status,502)
})
test('prototype-like names cannot choose an arbitrary sender',async()=>{
 let from
 const response=await handleContact(request({...valid,channel:'constructor'}),env,async(f)=>{from=f})
 assert.equal(response.status,200);assert.equal(from,'hello@byhref.dev')
})
