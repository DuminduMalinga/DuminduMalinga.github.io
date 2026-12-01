import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { site } from '../data/site';

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!form.checkValidity() || !data.message.trim()) {
      setStatus({ type: 'error', msg: 'Please enter your name, a valid email and a message.' });
      return;
    }
    setSending(true);
    setStatus({ type: '', msg: '' });
    try {
      await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        { ...data, subject: 'Portfolio enquiry', reply_to: data.from_email },
        site.emailjs.publicKey,
      );
      setStatus({ type: 'success', msg: `Message sent. Thanks ${data.from_name}, I'll get back to you soon.` });
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus({ type: 'error', msg: 'Send failed. Please email me directly instead.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
<section id="contact" style={{ marginTop: "144px", borderTop: "1px solid rgba(237,224,206,.08)", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" className="grid-bg" style={{ position: "absolute", inset: "0", WebkitMaskImage: "radial-gradient(70% 80% at 20% 40%, #000, transparent)", maskImage: "radial-gradient(70% 80% at 20% 40%, #000, transparent)" }}></div>
<div className="wrap contact" style={{ position: "relative", paddingTop: "112px", paddingBottom: "112px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
<p className="lbl" style={{ margin: "0" }}>08 / Contact</p>
<h2 className="serif" style={{ margin: "0", fontSize: "104px", lineHeight: ".92", fontWeight: "300", letterSpacing: "-0.02em" }}>Let's build<br /><em style={{ color: "#D6A36F" }}>something.</em></h2>
<p style={{ margin: "0", maxWidth: "420px", fontSize: "17px", lineHeight: "1.6", color: "#B9B0A4" }}>Looking for a Flutter developer for your Android and iOS apps? I reply quickly and I'm ready to start now.</p>
<div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
<a href={`mailto:${site.email}`} className="btn btn-p email-btn" data-cursor="Email" style={{ height: "56px", padding: "0 26px" }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>
<span className="email-text">{site.email}</span></a>
<a href={site.cvUrl} download="Dumindu_Malinga_CV.pdf" className="btn btn-o" style={{ height: "56px" }}>Download CV</a>
</div>
<div style={{ display: "flex", gap: "28px", marginTop: "8px" }}>
<a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="mono" style={{ fontSize: "12px", letterSpacing: ".14em", textDecoration: "none" }}>LINKEDIN ↗</a>
<a href={site.github} target="_blank" rel="noopener noreferrer" className="mono" style={{ fontSize: "12px", letterSpacing: ".14em", textDecoration: "none" }}>GITHUB ↗</a>
</div>
</div>
<form className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "18px", background: "rgba(19,17,15,.85)" }} onSubmit={submit} noValidate>
<div><label className="fl-lbl" htmlFor="cf-name">Name</label><input className="inp" id="cf-name" name="from_name" required type="text" placeholder="Your name" autoComplete="name" /></div>
<div><label className="fl-lbl" htmlFor="cf-email">Email</label><input className="inp" id="cf-email" name="from_email" required type="email" placeholder="you@company.com" autoComplete="email" /></div>
<div><label className="fl-lbl" htmlFor="cf-msg">Message</label><textarea className="inp" id="cf-msg" name="message" required rows={5} placeholder="Tell me about the role or project" style={{ height: "140px", padding: "14px 16px", resize: "vertical" }}></textarea></div>
<p role="status" className={`form-status ${status.type}`}>{status.msg}</p>
<button type="submit" disabled={sending} className="btn btn-p" style={{ justifyContent: "center", height: "54px" }}>{sending ? 'Sending…' : 'Send message'}
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg></button>
</form>
</div>
</section>
    </>
  );
}
