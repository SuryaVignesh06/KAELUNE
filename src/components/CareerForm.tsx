import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileUp } from 'lucide-react';

const endpoint = import.meta.env.VITE_CAREERS_ENDPOINT?.trim();
const inbox = 'kaeluneprivatelimited@gmail.com';

export function CareerForm() {
  const [sending,setSending] = useState(false);
  const [feedback,setFeedback] = useState('');
  const [fileName,setFileName] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const skills = String(body.get('skills')).trim();
    const name = String(body.get('name')).trim();
    const email = String(body.get('email')).trim();
    const resume = body.get('resume');
    if (!name || !skills) return setFeedback('Please enter your name and skills.');
    if (!(resume instanceof File) || !resume.size || resume.size > 2*1024*1024 || !/\.pdf$/i.test(resume.name)) {
      return setFeedback('Choose a PDF résumé up to 2 MB.');
    }
    setSending(true);
    setFeedback('');
    try {
      if (await resume.slice(0,5).text() !== '%PDF-') {
        return setFeedback('This file does not appear to be a PDF. Choose a different file.');
      }
      if (!endpoint) {
        const message = ['Hello KAELUNE,', '', 'I’m interested in future opportunities.', '', name, email, '', 'My skills', skills].join('\n');
        setFeedback('Attach '+resume.name+' in your email app before sending. Nothing was uploaded.');
        window.location.href = 'mailto:'+inbox+'?subject=Career%20enquiry&body='+encodeURIComponent(message);
        return;
      }
      const result = await fetch(endpoint,{method:'POST',body,signal:AbortSignal.timeout(25000)});
      if (result.status === 429) return setFeedback('Too many requests. Wait a minute and try again.');
      if (!result.ok || (await result.json()).ok !== true) throw new Error();
      form.reset();
      setFileName('');
      setFeedback('Your application was accepted for email delivery. Thank you for introducing yourself.');
    } catch {
      setFeedback('We could not confirm delivery. Please try again or email your résumé to '+inbox+'.');
    } finally { setSending(false); }
  }
  return <section className="careers-open career-form" id="introduce">
    <div>
      <span>Future opportunities</span>
      <h2>Introduce yourself.</h2>
      <p>Tell us what you do and which problems you’d like to work on. We welcome introductions even when there’s no open role.</p>
      <a href={'mailto:'+inbox}>{inbox}</a>
    </div>
    <form onSubmit={submit} onChange={()=>setFeedback('')}>
      <fieldset disabled={sending}>
        <label>Your name<input name="name" autoComplete="name" maxLength={90} required/></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>Skills<textarea name="skills" rows={4} maxLength={900} required placeholder="Share your skills and an example of something you’ve worked on."/></label>
        <label className="resume-file"><FileUp size={21}/><span>{fileName || 'Choose résumé'}<small>PDF · Up to 2 MB</small></span>
          <input aria-label="Choose résumé PDF" type="file" accept=".pdf,application/pdf" required name="resume" onChange={e=>setFileName(e.target.files?.[0]?.name || '')}/>
        </label>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden/>
        <p>{endpoint ? 'We’ll email your details and PDF to KAELUNE for recruitment.' : 'This opens an email draft. Attach your PDF in your email app before sending.'} <Link to="/legal/privacy">Privacy policy</Link></p>
        <button type="submit">{sending ? 'Preparing…' : endpoint ? 'Send application' : 'Open email draft'} <ArrowUpRight size={18}/></button>
      </fieldset>
      <p role="status">{feedback}</p>
    </form>
  </section>;
}
