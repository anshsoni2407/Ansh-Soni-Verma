import { ArrowUpRight, Check, Send } from "lucide-react";
import { useState } from "react";
import Button from "../../components/ui/Button";
import { PROFILE } from "../../data/resume";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = (event) => { event.preventDefault(); setIsSubmitted(true); };
  return <section id="contact" className="contact-section"><div className="section-wrap contact-inner"><div><p className="eyebrow">05 - Contact</p><h2>Let&apos;s make something<br /><em>meaningful.</em></h2><p>Have a role, a project, or an interesting problem? I&apos;d love to hear about it.</p><a className="email-link" href={`mailto:${PROFILE.email}`}>{PROFILE.email} <ArrowUpRight size={20} /></a></div><form onSubmit={handleSubmit}><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@example.com" /></label><label>Message<textarea required name="message" rows="3" placeholder="Tell me a little about your project..." /></label><Button className="primary" type="submit">{isSubmitted ? <><Check size={18} /> Message ready to send</> : <><Send size={17} /> Send message</>}</Button>{isSubmitted && <p className="form-note">Thanks! Your email client should open when you&apos;re ready to reach out.</p>}</form></div></section>;
}
