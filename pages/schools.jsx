import Link from 'next/link';
import { ArrowRight, Check, FlaskConical, Clock, MessageSquareText, Hand, Mic, LineChart, Repeat } from 'lucide-react';

import Seo, { SITE } from '../components/Seo';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { SUBJECTS, practicals } from '../lib/practicals';

// Who this page is for: a head of science or a school deciding whether to pilot LaboraVR.
// Rules (DESIGN.md §9): no school, pilot or outcome that does not exist; hardware is "tested on Meta Quest 3S" only;
// the pilot terms are the same three points as on /contact.

const PROBLEMS = [
  {
    icon: FlaskConical,
    title: 'Not enough equipment to go round',
    body: 'Reagents run out, apparatus breaks, and a practical becomes a demonstration at the front while the class watches.',
  },
  {
    icon: Clock,
    title: 'Not enough lab time',
    body: 'Most students do each required practical once, if at all, before they meet it in the practical paper.',
  },
  {
    icon: MessageSquareText,
    title: 'Marks depend on exact words',
    body: '“Blue” is not “light blue precipitate, insoluble in excess”. Students rarely get feedback on the wording until the exam.',
  },
];

const STEPS = [
  { icon: Hand, title: 'Do it with their own hands', body: 'Pour, heat, time and measure at a virtual bench, with bare hands. No controllers.' },
  { icon: Mic, title: 'Say what they saw', body: 'The lab marks the spoken observation point by point against the wording a mark scheme accepts, and says what was missing.' },
  { icon: LineChart, title: 'Use their own readings', body: 'Each reading goes into their own table, and their own results are plotted on their own graph.' },
  { icon: Repeat, title: 'Do it again', body: 'Missed the change? Watch it again, slowly. Practise as often as needed, with nothing used up.' },
];

const PILOT = [
  'No cost, and no commitment to buy afterwards.',
  'We fit the first practicals to your existing syllabus, not a generic one.',
  'In exchange we want honest feedback from demonstrators and students.',
];

const FAQ = [
  {
    q: 'Does it replace real practicals?',
    a: 'No. It gives every student hands-on practice and marked feedback before and after the real practical, as often as they need it.',
  },
  {
    q: 'Which syllabus does it follow?',
    a: 'Cambridge IGCSE Chemistry (0620), Physics (0625) and Biology (0610). WASSCE is next.',
  },
  {
    q: 'Which headset does it run on?',
    a: 'LaboraVR is built for Meta Quest and tested on Meta Quest 3S.',
  },
  {
    q: 'What does the pilot cost?',
    a: 'Nothing, and there is no commitment to buy afterwards. We ask for honest feedback from demonstrators and students.',
  },
  {
    q: 'Can a parent or a student join without a school?',
    a: 'Yes. The pilot is open to parents, guardians and students as well as schools. Choose who you are on the pilot form.',
  },
  {
    q: 'Is there anything students can use without a headset?',
    a: 'Yes. The free tools and the practical pages work in any browser, for homework and revision.',
  },
];

export default function Schools() {
  const faq = {
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'For schools', item: `${SITE}/schools` },
    ],
  };

  return (
    <>
      <Seo
        title="For schools: IGCSE science practicals in VR — LaboraVR"
        description="LaboraVR gives every student hands-on IGCSE chemistry, physics and biology practicals in a headset, marked like an examiner. Schools, parents and students can join the free pilot."
        jsonLd={[faq, crumbs]}
      />
      <Navbar />
      <PageHeader
        eyebrow="FOR SCHOOLS"
        title="Every practical, for every student."
        intro="LaboraVR is a science lab for Meta Quest. Students do the IGCSE practicals with their own hands, say what they saw, and are marked like an examiner. We are looking for the first schools to pilot it."
      />

      {/* The problem */}
      <section className="bg-void pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-8 font-mono text-[11px] tracking-[0.2em] text-uv">THE PROBLEM IT ANSWERS</p>
          <div className="grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <ScrollReveal key={p.title}>
                <div className="h-full rounded-3xl border border-edge bg-white p-8 shadow-sm">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-uv/20 bg-uv-dim">
                    <p.icon size={22} className="text-uv" />
                  </span>
                  <h2 className="mb-3 text-xl font-bold text-chalk">{p.title}</h2>
                  <p className="leading-relaxed text-muted">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl leading-relaxed text-chalk-dim">
            LaboraVR comes from years of teaching IGCSE Chemistry and Physics in Accra, where these were everyday problems.
            It is built by{' '}
            <Link href="/about" className="font-semibold text-uv hover:text-uv-bright">
              Jeffery Nketiah
            </Link>
            , energy storage scientist and former IGCSE Chemistry and Physics teacher.
          </p>
        </div>
      </section>

      {/* What a student does */}
      <section className="border-y border-edge bg-panel py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">IN A LESSON</p>
          <h2 className="mb-12 max-w-2xl text-3xl font-extrabold tracking-tightest text-chalk md:text-4xl">
            What a student does in the headset
          </h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-edge bg-white p-7">
                <p className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <s.icon size={20} className="text-uv" />
                </p>
                <h3 className="mb-2 text-lg font-bold text-chalk">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            See it in the{' '}
            <Link href="/competition" className="font-semibold text-uv hover:text-uv-bright">
              competition film
            </Link>{' '}
            and on the{' '}
            <Link href="/labs" className="font-semibold text-uv hover:text-uv-bright">
              labs page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-void py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">SYLLABUS COVERAGE</p>
          <h2 className="mb-12 max-w-2xl text-3xl font-extrabold tracking-tightest text-chalk md:text-4xl">
            The practicals, by subject
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(SUBJECTS).map(([name, s]) => (
              <div key={name} className="flex flex-col rounded-3xl border border-edge bg-white p-7 shadow-sm">
                <p className="font-mono text-[10px] tracking-[0.18em] text-muted">{s.status.toUpperCase()}</p>
                <h3 className="mt-2 text-2xl font-bold text-chalk">{name}</h3>
                <p className="mb-5 text-sm text-muted">{s.syllabus}</p>
                <ul className="space-y-2">
                  {practicals
                    .filter((p) => p.subject === name)
                    .map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/practicals/${p.slug}`}
                          className="group inline-flex items-start gap-2 text-chalk hover:text-uv"
                        >
                          <ArrowRight size={14} className="mt-1 flex-shrink-0 text-uv transition-transform group-hover:translate-x-0.5" />
                          {p.short}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Each practical has a free page with the method, the expected results and what examiners look for. Not affiliated
            with or endorsed by Cambridge.
          </p>
        </div>
      </section>

      {/* What you need + pilot */}
      <section className="border-y border-edge bg-panel py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">WHAT YOU NEED</p>
            <ul className="space-y-4 text-chalk-dim">
              <li className="flex gap-3">
                <Check size={16} className="mt-1 flex-shrink-0 text-uv" />
                <span>Meta Quest headsets. LaboraVR is tested on Meta Quest 3S.</span>
              </li>
              <li className="flex gap-3">
                <Check size={16} className="mt-1 flex-shrink-0 text-uv" />
                <span>No reagents or consumables for the practicals done in the headset.</span>
              </li>
              <li className="flex gap-3">
                <Check size={16} className="mt-1 flex-shrink-0 text-uv" />
                <span>
                  For homework, the{' '}
                  <Link href="/tools" className="font-semibold text-uv hover:text-uv-bright">
                    free tools
                  </Link>{' '}
                  run in any browser, with no sign-up.
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-uv/30 bg-white p-8 shadow-sm">
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">THE PILOT</p>
            <ul className="mb-8 space-y-4 text-chalk-dim">
              {PILOT.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check size={16} className="mt-1 flex-shrink-0 text-uv" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="btn-glow inline-flex items-center gap-2 rounded-full bg-uv px-7 py-3.5 font-semibold text-white transition-colors hover:bg-uv-bright"
            >
              Join the pilot <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Parents and students */}
      <section className="bg-void pt-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 rounded-3xl border border-edge bg-white p-8 shadow-sm md:grid-cols-[3fr_2fr] md:p-12">
            <div>
              <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">NOT A SCHOOL? PARENTS AND STUDENTS</p>
              <h2 className="mb-5 text-3xl font-extrabold tracking-tightest text-chalk md:text-4xl">
                For the student who wants to be a doctor or an engineer.
              </h2>
              <p className="mb-4 leading-relaxed text-chalk-dim">
                Some students go to a school with little equipment. Some learn best by seeing and doing, not by memorising
                a description of a practical they never did. LaboraVR lets them do it with their own hands, as often as
                they need, wherever they are.
              </p>
              <p className="leading-relaxed text-chalk-dim">
                It does not replace the real practical. It gets them ready for it, and for the exam. Parents, guardians
                and students can join the pilot too.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-uv px-7 py-3.5 font-semibold text-white transition-colors hover:bg-uv-bright"
              >
                Join the pilot as a family <ArrowRight size={16} />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-edge px-7 py-3.5 font-semibold text-chalk transition-colors hover:border-uv/40"
              >
                Try the free tools first
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-void py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-uv">QUESTIONS</p>
          <h2 className="mb-10 text-3xl font-extrabold tracking-tightest text-chalk md:text-4xl">What schools ask</h2>
          <div className="divide-y divide-edge border-y border-edge">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-chalk">
                  {f.q}
                  <span className="text-2xl leading-none text-uv transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-chalk-dim">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="relative mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tightest md:text-4xl">Be one of the first schools.</h2>
          <p className="mt-6 text-base leading-relaxed text-white/70 md:text-lg">
            Tell us what you teach and which practicals are hardest to run. We reply within two working days.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-glow inline-block rounded-full bg-uv px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-uv-bright md:text-lg"
            >
              Join the pilot
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
