import { Buffer } from 'node:buffer';

const recipient = 'kaeluneprivatelimited@gmail.com';
const maxSize = 2 * 1024 * 1024;

export async function submit(request, env, send = fetch) {
  const origin = request.headers.get('Origin');
  const allowed = (env.SITE_ORIGINS || '').split(',').map(value => value.trim());
  if (!origin || !allowed.includes(origin)) return new Response(null, {status:403});
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control':'no-store', Vary:'Origin'
  };
  const result = status => Response.json({ok:status === 200}, {status,headers});
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
  if (request.method !== 'POST') return result(405);
  if (!env.RESEND_API_KEY || !env.MAIL_FROM || !env.LIMIT) return result(503);
  const limit = await env.LIMIT.limit({key:request.headers.get('CF-Connecting-IP') || 'local'});
  if (!limit.success) return result(429);
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data;')) return result(415);
  const length = Number(request.headers.get('content-length'));
  if (!length || length > maxSize + 16384) return result(413);

  let form;
  try { form = await request.formData(); } catch { return result(400); }
  const field = key => typeof form.get(key) === 'string' ? form.get(key).trim() : '';
  const name = field('name'), email = field('email'), skills = field('skills');
  const file = form.get('resume');
  if (field('website') || !name || name.length>90 || !skills || skills.length>900 ||
      email.length>254 || !/^[^\s@,<>;]+@[^\s@,<>;]+\.[^\s@,<>;]+$/.test(email)) return result(400);
  if (!(file instanceof File) || file.size>maxSize || !/\.pdf$/i.test(file.name) ||
      file.type !== 'application/pdf' || form.getAll('resume').length !== 1) return result(400);
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.subarray(0,5).toString() !== '%PDF-' || !bytes.subarray(-1024).includes('%%EOF')) return result(400);
  try {
    const response = await send('https://api.resend.com/emails', {
      method:'POST',
      headers:{Authorization:'Bearer '+env.RESEND_API_KEY, 'Content-Type':'application/json'},
      body:JSON.stringify({
        from:env.MAIL_FROM, to:[recipient], reply_to:email,
        subject:'KAELUNE career enquiry',
        text:[name,email,'','Skills',skills].join('\n'),
        attachments:[{filename:'resume.pdf',content:bytes.toString('base64')}]
      }),
      signal:AbortSignal.timeout(15000)
    });
    if (!response.ok || !(await response.json()).id) return result(502);
    return result(200);
  } catch { return result(502); }
}

export default { fetch: (request, env) => submit(request, env) };
