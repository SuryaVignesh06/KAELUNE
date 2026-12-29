import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submit } from './worker.mjs';

const origin = 'https://kaelune.com';
const env = { SITE_ORIGINS:origin, MAIL_FROM:'test@example.invalid',RESEND_API_KEY:'mock',LIMIT:{limit:async()=>({success:true})} };
const sample = '%PDF-1.7\nsample\n%%EOF';
function application(pdf=sample,site=origin) {
  const body = new FormData();
  body.set('resume',new File([pdf],'sample.pdf',{type:'application/pdf'}));
  body.set('skills','Design and engineering');
  body.set('name','Sample');
  body.set('email','test@example.org');
  const req = new Request(origin, {method:'POST',body,headers:{Origin:site}});
  req.headers.set('Content-Length',String(pdf.length+1024));
  return req;
}
test('forwards skills, reply address and PDF to the fixed inbox',async()=>{
  let mail;
  const response = await submit(application(),env,async(_,options)=>{
    mail=JSON.parse(options.body);
    return Response.json({id:'mock'});
  });
  assert.equal(response.status,200);
  assert.equal(response.headers.get('access-control-allow-origin'),origin);
  assert.deepEqual(mail.to,['kaeluneprivatelimited@gmail.com']);
  assert.equal(mail.reply_to,'test@example.org');
  assert.match(mail.text,/Design and engineering/);
  assert.equal(Buffer.from(mail.attachments[0].content,'base64').toString(),sample);
});
test('invalid requests and missing credentials never report success',async()=>{
  const reject=async()=>{throw Error('offline')};
  assert.equal((await submit(application('bad'),env,reject)).status,400);
  assert.equal((await submit(application(sample,'https://other.example'),env,reject)).status,403);
  assert.equal((await submit(application('x'.repeat(2200000)),env,reject)).status,413);
  assert.equal((await submit(application(),{...env,MAIL_FROM:''},reject)).status,503);
  assert.equal((await submit(application(),{...env,LIMIT:{limit:async()=>({success:false})}},reject)).status,429);
  assert.equal((await submit(application(),env,reject)).status,502);
  assert.equal((await submit(application(),env,async()=>Response.json({}))).status,502);
});
