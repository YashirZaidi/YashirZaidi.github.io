import { useState, FormEvent } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { YASHIR_PROFILE } from '../data/yashirData';

export function ContactAndFooter() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = () => {
    navigator.clipboard?.writeText(YASHIR_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${YASHIR_PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 md:py-32 bg-[#121614] text-[#F6F4EE] relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#7CE4B8] mb-3">
                05 · Start a Conversation
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-[#E79776]">
                  measurable &amp; memorable.
                </span>
              </h2>
              <p className="mt-5 text-sm md:text-base text-white/70 max-w-lg leading-relaxed">
                Open to Data Engineering, AI/ML, Full-Stack Web, Blockchain, and UI/UX engagements
                as well as collaborative research or full-time engineering roles.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${YASHIR_PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/8 border border-white/15 hover:border-[#7CE4B8] text-sm font-mono"
                  >
                    <Mail className="w-4 h-4 text-[#7CE4B8]" />
                    <span>{YASHIR_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-mono cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#7CE4B8]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#E79776]" />
                    {YASHIR_PROFILE.phone}
                  </span>
                  <a
                    href={YASHIR_PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#7CE4B8]"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={YASHIR_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#7CE4B8]"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Document Downloads */}
              <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap gap-3">
                <a
                  href={YASHIR_PROFILE.docs.dataEngineerCv}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D6E4F] hover:bg-[#118963] text-xs font-mono text-white"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Data Engineer CV (PDF)
                </a>
                <a
                  href={YASHIR_PROFILE.docs.dataWebCv}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Data &amp; Web CV (PDF)
                </a>
                <a
                  href={YASHIR_PROFILE.docs.graphicsPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C85A32] hover:bg-[#d96940] text-xs font-mono text-white"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Graphics Portfolio (PDF)
                </a>
              </div>
            </div>

            {/* Quick Brief Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white/6 border border-white/12 p-6 md:p-8 space-y-4"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#7CE4B8]">
                  Direct Project Brief
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#7CE4B8]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#7CE4B8]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your data pipeline, AI model, web platform, or design project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#7CE4B8]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D6E4F] hover:bg-[#118963] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{sent ? 'Mail Client Opened' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B0E0C] text-white/60 py-8 border-t border-white/10 relative z-10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div>© 2026 {YASHIR_PROFILE.fullName}. All systems &amp; visuals documented.</div>
          <div>MUET Jamshoro · Karachi · DEVCORE</div>
        </div>
      </footer>
    </>
  );
}
