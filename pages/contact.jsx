import Seo from '../components/Seo';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail, MessageCircle } from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import GlowCard from '../components/GlowCard';

const labelClass = 'block font-mono text-[10px] tracking-[0.18em] text-uv mb-2.5';

const inputClass =
  'w-full bg-white/50 backdrop-blur-sm border border-edge/60 rounded-xl px-4 py-3.5 text-chalk placeholder:text-muted/50 ' +
  'focus:outline-none focus:border-uv focus:ring-4 focus:ring-uv/10 focus:bg-white ' +
  'hover:border-uv/30 hover:bg-white/80 transition-all duration-300 shadow-[inset_0_2px_6px_rgba(15,23,42,0.02)]';

const pilotPoints = [
  'No cost, and no commitment to buy afterwards.',
  'We fit the first practicals to your existing syllabus, not a generic one.',
  'In exchange we want honest feedback from teachers, parents and students.',
];

// Who is getting in touch. Keep in step with ROLES in pages/api/contact.js.
const ROLES = ['School or teacher', 'Parent or guardian', 'Student', 'Other'];

const EMPTY = { role: '', name: '', email: '', university: '', department: '', curriculum: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const isSchool = form.role === 'School or teacher';
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Join the pilot — LaboraVR"
        description="Join the LaboraVR pilot: schools, teachers, parents and students are all welcome. Tell us who you are and what you study or teach."
      />
      <Navbar />

      <PageHeader
        eyebrow="PILOT PROGRAMME"
        title="Tell us who you are."
        intro="Schools, teachers, parents and students are all welcome. We're fitting the first labs around real syllabuses. Tell us what you teach or study and we'll come back within two working days."
      />

      <section className="relative bg-void grain py-20 md:py-28 overflow-hidden">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-reticle absolute inset-0 opacity-25" />
        </div>
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-[1fr_320px] gap-10">

          {/* Form */}
          <div>
            {/* Success state */}
            <AnimatePresence>
              {status === 'sent' && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-8 glass border border-uv/30 rounded-xl px-5 py-5 flex gap-4 items-start"
                >
                  <div className="w-8 h-8 rounded-full bg-uv/20 border border-uv/30 flex items-center justify-center flex-shrink-0">
                    <Check size={14} className="text-uv" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-uv mb-1">RECEIVED</p>
                    <p className="text-chalk">Thanks — we&apos;ll be in touch within two working days.</p>
                  </div>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-8 bg-red-500/10 border border-red-500/30 rounded-xl px-5 py-5"
                >
                  <p className="font-mono text-[10px] tracking-[0.18em] text-red-400 mb-1">NOT SENT</p>
                  <p className="text-chalk">
                    The form didn&apos;t go through. Try again, or email{' '}
                    <a href="mailto:hello@laboravr.com" className="text-uv hover:underline">
                      hello@laboravr.com
                    </a>{' '}
                    directly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              <fieldset>
                <legend className={labelClass}>I AM A</legend>
                <div className="flex flex-wrap gap-2">
                  {ROLES.map((r) => (
                    <label
                      key={r}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-uv/40 focus-within:ring-offset-2 ${
                        form.role === r ? 'border-uv bg-uv text-white' : 'border-edge bg-white text-chalk hover:border-uv/40'
                      }`}
                    >
                      <input
                        type="radio" name="role" value={r} required
                        checked={form.role === r} onChange={handleChange}
                        className="sr-only"
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={labelClass}>YOUR NAME</label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    className={inputClass} placeholder="Dr Ama Mensah"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>EMAIL</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    className={inputClass} placeholder="you@school.edu.gh"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="university" className={labelClass}>
                  {isSchool ? 'SCHOOL OR INSTITUTION' : 'SCHOOL (OPTIONAL)'}
                </label>
                <input
                  id="university" name="university" type="text" required={isSchool}
                  value={form.university} onChange={handleChange}
                  className={inputClass}
                  placeholder={isSchool ? 'A school or university' : 'The school you or your child attend, if you like'}
                />
              </div>

              <div>
                <label htmlFor="department" className={labelClass}>SUBJECT</label>
                <select
                  id="department" name="department" required
                  value={form.department} onChange={handleChange}
                  className={inputClass + ' cursor-pointer'}
                >
                  <option value="">Select a subject</option>
                  <option value="All three sciences">All three sciences</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Physics">Physics</option>
                  <option value="Biology">Biology</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="curriculum" className={labelClass}>CURRICULUM</label>
                <select
                  id="curriculum" name="curriculum" required
                  value={form.curriculum} onChange={handleChange}
                  className={inputClass + ' cursor-pointer'}
                >
                  <option value="">Select a curriculum</option>
                  <option value="Cambridge IGCSE">Cambridge IGCSE</option>
                  <option value="A Levels">A Levels</option>
                  <option value="WASSCE">WASSCE (coming next)</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  {isSchool ? 'WHAT PRACTICALS ARE HARDEST TO RUN? (OPTIONAL)' : 'ANYTHING ELSE WE SHOULD KNOW? (OPTIONAL)'}
                </label>
                <textarea
                  id="message" name="message" rows={5}
                  value={form.message} onChange={handleChange}
                  className={inputClass + ' resize-none'}
                  placeholder={
                    isSchool
                      ? "Class sizes, equipment you're short of, anything that gets cut first."
                      : 'The exam year, the practicals that are hard to get to do at school, where you are.'
                  }
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-glow w-full sm:w-auto bg-uv text-white px-10 py-4 rounded-xl font-semibold hover:bg-uv-bright disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uv"
              >
                {status === 'sending' ? 'Sending…' : 'Join the pilot'}
              </button>
            </form>
          </div>

          {/* Aside */}
          <aside>
            <GlowCard innerClassName="p-7 space-y-8">
              {/* What the pilot involves */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-uv mb-5">
                  WHAT THE PILOT INVOLVES
                </p>
                <ul className="space-y-4">
                  {pilotPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted leading-relaxed">
                      <Check size={13} className="text-uv flex-shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Divider */}
              <div className="h-px bg-edge" />

              {/* Contact methods */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-uv mb-4">
                  DIRECT CONTACT
                </p>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/+491623598902"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-chalk-dim hover:text-[#25D366] transition-colors group"
                  >
                    <MessageCircle size={14} className="text-uv/70 group-hover:text-[#25D366] transition-colors" />
                    WhatsApp Us
                  </a>
                  <a
                    href="mailto:hello@laboravr.com"
                    className="flex items-center gap-2.5 text-chalk-dim hover:text-chalk transition-colors group"
                  >
                    <Mail size={14} className="text-uv/70 group-hover:text-uv transition-colors" />
                    hello@laboravr.com
                  </a>
                </div>
              </div>

              <p className="pt-2 text-sm leading-relaxed text-muted">
                Based in France. Schools, parents and students in Ghana are especially welcome to get in touch.
              </p>
            </GlowCard>
          </aside>

        </div>
      </section>

      <Footer />
    </>
  );
}