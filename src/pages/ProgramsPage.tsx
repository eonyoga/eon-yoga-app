import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageIntro, SubHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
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
      <PageIntro
        no="02"
        en="PROGRAMS"
        title={PROGRAM_HEADER.title}
        lead={PROGRAM_HEADER.english}
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-10 sm:pb-32 sm:pt-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-[17px] leading-8 text-ink sm:text-[19px]">{PROGRAM_HEADER.intro[0]}</p>
          <p className="text-[14.5px] leading-7 text-ink/65">{PROGRAM_HEADER.intro[1]}</p>
          <p className="text-[14.5px] leading-7 text-ink/65">{PROGRAM_HEADER.intro[2]}</p>
        </div>

        {/* 4개 분야 — 큰 번호 01–04 + 현장 사진 + 헤어라인 */}
        <div className="mt-14">
          {PROGRAM_GROUPS.map((group) => (
            <article
              key={group.no}
              className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-ink/10 py-10 sm:grid-cols-12 sm:items-start"
            >
              <div className="sm:col-span-4">
                <WatermarkedPhoto
                  src={group.image}
                  alt={group.imageAlt}
                  tone={group.imageTone}
                  imgClassName="aspect-[4/3] w-full object-cover"
                  markClassName="h-7 sm:h-8"
                />
              </div>
              <div className="sm:col-span-8">
                <div className="flex items-baseline gap-4">
                  <span
                    className="text-[36px] font-light leading-[0.85] tracking-[-0.04em] text-sage/35 sm:text-[48px]"
                    aria-hidden
                  >
                    {group.no}
                  </span>
                  <div>
                    <h2 className="text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[24px]">
                      {group.title}
                    </h2>
                    <p className="mt-1 text-[10.5px] tracking-[0.2em] text-sage-soft">{group.en}</p>
                  </div>
                </div>
                <p className="mt-5 text-[14.5px] leading-7 text-ink/65">{group.description}</p>
                <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13.5px] leading-6 text-ink/75">
                      <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage/45" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* 맞춤형 프로그램 기획 및 운영 */}
        <section className="mt-6 border-t border-ink/10 pt-12" aria-labelledby="custom-program">
          <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">CUSTOM PROGRAM</p>
          <h2
            id="custom-program"
            className="mt-3 text-[24px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[32px]"
          >
            {CUSTOM_PROGRAM.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-7 text-ink/65">
            {CUSTOM_PROGRAM.description}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <SubHead>{CUSTOM_PROGRAM.fields.label}</SubHead>
              <ul className="mt-4 space-y-2.5">
                {CUSTOM_PROGRAM.fields.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-ink/75">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-sage/45" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SubHead>{CUSTOM_PROGRAM.formats.label}</SubHead>
              <ul className="mt-4 space-y-2.5">
                {CUSTOM_PROGRAM.formats.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-ink/75">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-sage/45" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 진행 방식 · 공간 안내 / 출강 진행 절차 */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-ink/10 pt-12 lg:grid-cols-2">
          <section aria-labelledby="format-heading">
            <SubHead>FORMAT</SubHead>
            <h2
              id="format-heading"
              className="mt-3 text-[22px] font-medium tracking-[-0.01em] text-ink sm:text-[26px]"
            >
              진행 방식 · 공간 안내
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-7 text-ink/60">
              매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작합니다.
            </p>
            <ul className="mt-6 space-y-5">
              {FORMATS.map((item) => (
                <li key={item.en} className="border-t border-ink/10 pt-5">
                  <p className="text-[13.5px] tracking-[0.04em] text-ink">
                    <span className="mr-2 text-[10.5px] tracking-[0.2em] text-sage-soft">
                      {item.en}
                    </span>
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-7 text-ink/60">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="process-heading">
            <SubHead>PROCESS</SubHead>
            <h2
              id="process-heading"
              className="mt-3 text-[22px] font-medium tracking-[-0.01em] text-ink sm:text-[26px]"
            >
              출강 진행 절차
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-7 text-ink/60">
              문의부터 결과 정리까지, 네 단계로 함께합니다.
            </p>
            <ol className="mt-6 space-y-5">
              {STEPS.map((step) => (
                <li key={step.no} className="flex gap-4 border-t border-ink/10 pt-5">
                  <span className="text-[12px] tracking-[0.16em] text-sage-soft">{step.no}</span>
                  <div>
                    <p className="text-[13.5px] font-medium text-ink">{step.title}</p>
                    <p className="mt-1.5 text-[13.5px] leading-7 text-ink/60">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 마무리 카피 */}
        <section className="mt-16 border-t border-ink/10 pt-12" aria-labelledby="outro-heading">
          <h2
            id="outro-heading"
            className="text-[26px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[38px]"
          >
            {PROGRAM_OUTRO[0]}
          </h2>
          <p className="mt-4 text-[14.5px] leading-7 text-ink/60">{PROGRAM_OUTRO[1]}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-sage px-6 py-3.5 text-[13px] tracking-[0.12em] text-cream transition-colors hover:bg-sage-deep"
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
