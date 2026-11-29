import { useState } from 'react';
import Link from 'next/link';
import { Check, X, RotateCcw, ArrowRight } from 'lucide-react';

import ToolPage, { Chips } from '../../components/ToolPage';
import { QUIZ } from '../../lib/quiz';
import { getPractical } from '../../lib/practicals';

const SUBJECTS = ['Chemistry', 'Physics', 'Biology'];

export default function PracticalQuiz() {
  const [subject, setSubject] = useState(null);
  const [picked, setPicked] = useState({}); // question id -> chosen option index

  const questions = subject ? QUIZ.filter((q) => q.subject === subject) : QUIZ;
  const answered = questions.filter((q) => picked[q.id] !== undefined);
  const right = answered.filter((q) => picked[q.id] === q.answer).length;

  return (
    <ToolPage
      slug="practical-quiz"
      title="Practical paper quiz"
      metaTitle="IGCSE practical paper quiz: tests, apparatus and observations — LaboraVR"
      description={`${QUIZ.length} exam-style questions on the IGCSE chemistry, physics and biology practicals, marked as you answer, with the reason for each. Free.`}
      intro="Exam-style questions on the practicals, marked as you answer. Each one says why, and links to the practical behind it."
      related={[
        { href: '/practicals', label: 'All the practicals' },
        { href: '/tools/mark-my-observation', label: 'Mark my observation' },
        { href: '/tools/ion-identifier', label: 'Ion identifier' },
      ]}
    >
      <div className="z-10 md:sticky md:top-[72px]-mx-2 mb-8 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-edge bg-white/95 px-5 py-4 shadow-sm backdrop-blur">
        <div className="[&_fieldset]:mb-0">
          <Chips
            label="Subject"
            options={SUBJECTS}
            value={subject}
            onChange={setSubject}
            render={(o) => o}
          />
        </div>
        <div className="flex items-center gap-5" aria-live="polite">
          <p className="font-mono text-sm text-chalk">
            <span className="text-2xl font-bold text-uv">{right}</span> / {answered.length} right
            <span className="ml-2 text-muted">· {questions.length - answered.length} left</span>
          </p>
          {answered.length > 0 && (
            <button
              type="button"
              onClick={() => setPicked({})}
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-chalk"
            >
              <RotateCcw size={14} /> Start again
            </button>
          )}
        </div>
      </div>

      <ol className="space-y-6">
        {questions.map((q, n) => {
          const choice = picked[q.id];
          const done = choice !== undefined;
          const practical = getPractical(q.practical);
          return (
            <li key={q.id} className="rounded-3xl border border-edge bg-white p-6 shadow-sm md:p-8">
              <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-muted">
                {n + 1} · {q.subject.toUpperCase()}
              </p>
              <h2 className="mb-5 text-lg font-bold leading-snug text-chalk">{q.question}</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((o, i) => {
                  const isAnswer = i === q.answer;
                  const isChoice = i === choice;
                  let tone = 'border-edge bg-white text-chalk hover:border-uv/50';
                  if (done && isAnswer) tone = 'border-emerald-600 bg-emerald-50 text-chalk';
                  else if (done && isChoice) tone = 'border-red-500 bg-red-50 text-chalk';
                  else if (done) tone = 'border-edge bg-white text-muted';
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={done}
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: i }))}
                      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uv disabled:cursor-default ${tone}`}
                    >
                      <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center">
                        {done && isAnswer && <Check size={16} className="text-emerald-700" aria-label="Correct answer" />}
                        {done && isChoice && !isAnswer && <X size={16} className="text-red-600" aria-label="Your answer" />}
                      </span>
                      {o}
                    </button>
                  );
                })}
              </div>
              {done && (
                <div
                  className={`mt-5 rounded-2xl border p-4 text-sm leading-relaxed ${
                    choice === q.answer ? 'border-emerald-600/30 bg-emerald-50' : 'border-warm/20 bg-warm-bg'
                  }`}
                >
                  <p className="mb-1 font-semibold text-chalk">{choice === q.answer ? 'Right.' : 'Not quite.'}</p>
                  <p className="text-chalk-dim">{q.why}</p>
                  {practical && (
                    <Link
                      href={`/practicals/${practical.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 font-semibold text-uv hover:text-uv-bright"
                    >
                      {practical.short} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </ToolPage>
  );
}
