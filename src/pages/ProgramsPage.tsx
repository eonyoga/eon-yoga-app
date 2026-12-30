import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageIntro, SectionHeading } from '../components/ui'
import {
  CUSTOM_PROGRAM,
  FORMATS,
  PROGRAM_GROUPS,
  PROGRAM_HEADER,
  PROGRAM_OUTRO,
  STEPS,
} from '../data/site'
import { mailtoHref } from '../config/contact'

export default function ProgramsPage() {
  return (
    <>
      <PageIntro eyebrow="PROGRAM" title={PROGRAM_HEADER.title} />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8 sm:pb-32 sm:pt-10">
        <p className="text-[11px] tracking-[0.16em] text-sage-soft">{PROGRAM_HEADER.english}</p>
        <div className="mt-7 max-w-2xl space-y-3">
          <p className="font-serif text-[18px] leading-8 text-sage sm:text-xl">{PROGRAM_HEADER.intro[0]}</p>
          <p className="text-[15px] leading-7 text-sage-ink/75">{PROGRAM_HEADER.intro[1]}</p>
          <p className="text-[15px] leading-7 text-sage-ink/75">{PROGRAM_HEADER.intro[2]}</p>
        </div>

        {/* OUR PROGRAMS — 4개 분야 */}
        <section className="mt-16" aria-label="프로그램 분야">
          <div className="grid grid-cols-1 border-l border-t border-sage/15 sm:grid-cols-2">
            {PROGRAM_GROUPS.map((group) => (
              <article
                key={group.no}
                className="border-b border-r border-sage/15 bg-cream-soft/50 p-6 sm:p-9"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-sm tracking-[0.16em] text-sage-soft">{group.no}</span>
                  <h2 className="font-serif text-xl leading-snug text-sage-ink sm:text-[22px]">
                    {group.title}
                  </h2>
                </div>
                <p className="mt-2 text-[10.5px] tracking-[0.2em] text-sage-soft">{group.en}</p>
                <p className="mt-5 text-[14.5px] leading-7 text-sage-ink/75">{group.description}</p>
                <ul className="mt-5 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13.5px] leading-6 text-sage-ink/80">
                      <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage-soft/70" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 맞춤형 프로그램 기획 및 운영 */}
        <section className="mt-20" aria-labelledby="custom-program">
          <SectionHeading
            label="CUSTOM PROGRAM"
            title={CUSTOM_PROGRAM.title}
            lead={CUSTOM_PROGRAM.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-[11px] tracking-[0.24em] text-sage-soft">
                {CUSTOM_PROGRAM.fields.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {CUSTOM_PROGRAM.fields.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14.5px] leading-6 text-sage-ink/80">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-sage-soft/70" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] tracking-[0.24em] text-sage-soft">
                {CUSTOM_PROGRAM.formats.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {CUSTOM_PROGRAM.formats.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14.5px] leading-6 text-sage-ink/80">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-sage-soft/70" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 진행 방식 · 공간 안내 */}
        <section className="mt-20" aria-labelledby="format-heading">
          <SectionHeading
            label="FORMAT"
            title="진행 방식 · 공간 안내"
            lead="매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작합니다."
          />
          <div className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {FORMATS.map((item) => (
              <div key={item.en} className="border-t border-sage/15 py-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-[10.5px] tracking-[0.24em] text-sage-soft">{item.en}</span>
                  <h3 className="font-serif text-lg text-sage-ink">{item.label}</h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-7 text-sage-ink/75">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 출강 진행 절차 */}
        <section className="mt-20" aria-labelledby="process-heading">
          <SectionHeading
            label="PROCESS"
            title="출강 진행 절차"
            lead="문의부터 결과 정리까지, 네 단계로 함께합니다."
          />
          <ol className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.no} className="border-t border-sage/20 py-7">
                <span className="font-serif text-sm tracking-[0.2em] text-sage-soft">{step.no}</span>
                <h3 className="mt-3 font-serif text-lg leading-snug text-sage-ink">{step.title}</h3>
                <p className="mt-2.5 text-[14px] leading-7 text-sage-ink/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 마무리 카피 */}
        <section className="mt-20 border-t border-sage/20 pt-12 text-center" aria-labelledby="outro-heading">
          <h2 id="outro-heading" className="font-serif text-[24px] leading-relaxed text-sage-ink sm:text-[32px]">
            {PROGRAM_OUTRO[0]}
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-sage-ink/70">{PROGRAM_OUTRO[1]}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-sage px-6 py-3.5 text-[13px] tracking-[0.14em] text-cream transition-colors hover:bg-sage-deep"
            >
              강의 및 협업 문의
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={mailtoHref('언요가 강의 및 협업 문의')}
              className="text-[12px] tracking-[0.18em] text-sage-soft underline decoration-sage/30 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage"
            >
              {PROGRAM_OUTRO[2]}
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
