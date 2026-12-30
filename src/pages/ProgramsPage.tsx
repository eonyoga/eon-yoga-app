import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
  CUSTOM_PROGRAM,
  PROGRAM_GROUPS,
  PROGRAM_HEADER,
  PROGRAM_OUTRO,
} from '../data/site'
import { CONTACT, mailtoHref } from '../config/contact'

export default function ProgramsPage() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-28 pt-28 sm:px-10 sm:pb-36 sm:pt-36">
      {/* 상단 에디토리얼 오프닝 */}
      <header className="border-b border-ink/15 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="text-[40px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[60px]">
              {PROGRAM_HEADER.title}
            </h1>
            <p className="mt-4 text-[11px] tracking-[0.22em] text-sage-soft uppercase">
              {PROGRAM_HEADER.english}
            </p>
          </div>
          <div className="space-y-3 lg:col-span-6 lg:pb-1">
            <p className="text-[17px] font-normal leading-8 text-ink sm:text-[19px]">
              {PROGRAM_HEADER.intro[0]}
            </p>
            <p className="text-[14px] leading-7 text-ink/65">{PROGRAM_HEADER.intro[1]}</p>
            <p className="text-[14px] leading-7 text-ink/65">{PROGRAM_HEADER.intro[2]}</p>
          </div>
        </div>

        {/* 4대 프로그램 퀵 네비게이션 */}
        <nav
          aria-label="프로그램 분야 바로가기"
          className="mt-12 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-4"
        >
          {PROGRAM_GROUPS.map((group) => (
            <button
              key={group.no}
              type="button"
              onClick={() => scrollTo(`program-${group.no}`)}
              className="group flex flex-col items-start justify-between bg-cream/90 px-4 py-4 text-left transition-colors hover:bg-cream-soft sm:px-5 sm:py-5"
            >
              <span className="text-[11px] tracking-[0.2em] text-sage-soft">{group.no}</span>
              <span className="mt-3 text-[13.5px] font-medium leading-snug text-ink group-hover:text-sage sm:text-[14.5px]">
                {group.title}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.14em] text-ink/40 uppercase">
                {group.en}
              </span>
            </button>
          ))}
        </nav>
      </header>

      {/* 01–04 대형 좌/우 교차 쇼케이스 */}
      <div className="divide-y divide-ink/15">
        {PROGRAM_GROUPS.map((group, index) => {
          const isReversed = index % 2 === 1
          return (
            <article
              key={group.no}
              id={`program-${group.no}`}
              className="scroll-mt-24 grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-24"
            >
              {/* 대형 직각 현장 사진 */}
              <div className={isReversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
                <WatermarkedPhoto
                  src={group.image}
                  alt={group.imageAlt}
                  tone={group.imageTone}
                  delayMs={index * 70}
                  imgClassName="aspect-[4/3] w-full object-cover"
                  markClassName="h-8 sm:h-10"
                />
              </div>

              {/* 메뉴판 스타일 프로그램 설명 */}
              <div
                className={
                  isReversed
                    ? 'flex flex-col justify-between lg:order-1 lg:col-span-5'
                    : 'flex flex-col justify-between lg:col-span-5'
                }
              >
                <div>
                  <div className="flex items-end justify-between border-b border-ink/15 pb-5">
                    <span
                      className="text-[48px] font-light leading-[0.8] tracking-[-0.04em] text-sage/60 sm:text-[64px]"
                      aria-hidden
                    >
                      {group.no}
                    </span>
                    <span className="text-[10.5px] tracking-[0.22em] text-sage-soft uppercase">
                      {group.en}
                    </span>
                  </div>

                  <h2 className="mt-6 text-[24px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[30px]">
                    {group.title}
                  </h2>

                  <p className="mt-4 text-[14.5px] leading-7 text-ink/70">{group.description}</p>

                  {/* 헤어라인 세부 프로그램 목록 */}
                  <ul className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-4 py-3 text-[13.5px] leading-snug text-ink/85 sm:text-[14px]"
                      >
                        <span>{item}</span>
                        <span className="h-px w-3 shrink-0 bg-sage/50" aria-hidden />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 text-[12.5px] font-medium tracking-[0.14em] text-sage transition-colors hover:text-ink"
                  >
                    이 프로그램 문의하기
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                  <Link
                    to="/cases"
                    className="text-[11.5px] tracking-[0.14em] text-ink/45 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink/80 hover:decoration-ink/50"
                  >
                    출강 사례 보기
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* 맞춤형 프로그램 기획 및 운영 — 아키텍처럴 2단 그리드 */}
      <section
        aria-labelledby="custom-program"
        className="mt-6 border-t border-ink/20 pt-16 sm:pt-24"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="custom-program"
              className="text-[28px] font-medium leading-[1.2] tracking-[-0.025em] text-ink sm:text-[40px]"
            >
              {CUSTOM_PROGRAM.title}
            </h2>
          </div>
          <p className="text-[14.5px] leading-7 text-ink/70 lg:col-span-6">
            {CUSTOM_PROGRAM.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 md:grid-cols-2">
          <div className="bg-cream/85 p-7 sm:p-10">
            <h3 className="text-[12px] font-medium tracking-[0.2em] text-sage uppercase">
              {CUSTOM_PROGRAM.fields.label}
            </h3>
            <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
              {CUSTOM_PROGRAM.fields.items.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-[14.5px] leading-relaxed text-ink/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-cream/85 p-7 sm:p-10">
            <h3 className="text-[12px] font-medium tracking-[0.2em] text-sage uppercase">
              {CUSTOM_PROGRAM.formats.label}
            </h3>
            <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
              {CUSTOM_PROGRAM.formats.items.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-[14.5px] leading-relaxed text-ink/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 마무리 CTA */}
      <section
        aria-labelledby="outro-heading"
        className="mt-20 border-t border-ink/20 pt-16 sm:mt-24 sm:pt-20"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="outro-heading"
              className="text-[28px] font-medium leading-[1.28] tracking-[-0.025em] text-ink sm:text-[42px]"
            >
              {PROGRAM_OUTRO[0]}
            </h2>
            <p className="mt-4 text-[14.5px] leading-7 text-ink/65">{PROGRAM_OUTRO[1]}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 bg-sage px-7 py-4 text-[13px] font-medium tracking-[0.14em] text-cream transition-colors hover:bg-sage-deep sm:w-auto"
            >
              강의 및 협업 문의
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={CONTACT.kakao.url}
                target="_blank"
                rel="noreferrer"
                className="text-[12px] tracking-[0.14em] text-ink/70 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage"
              >
                {CONTACT.kakao.label}
              </a>
              <a
                href={mailtoHref('언요가 강의 및 협업 문의')}
                className="text-[12px] tracking-[0.14em] text-sage-soft underline decoration-sage/30 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage"
              >
                {PROGRAM_OUTRO[2]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
