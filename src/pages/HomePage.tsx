import type { ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Mail, Plus } from 'lucide-react'
import InstagramIcon from '../components/InstagramIcon'
import SiteHeader, { scrollToSection } from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import {
  CAREER_BEFORE,
  CAREER_NOW,
  CERTIFICATES,
  CONTACT_EMAIL,
  CUSTOM_PROGRAM,
  EDUCATION,
  FAQS,
  FIELD_PHOTOS,
  FORMATS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PROGRAM_GROUPS,
  PROGRAM_HEADER,
  PROGRAM_OUTRO,
  STATS,
  STEPS,
  TRUSTED_BY_SUMMARY,
  asset,
} from '../data/site'

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium tracking-[0.3em] text-sage-soft ${className}`}>{children}</p>
  )
}

function StepHeading({ no, question, en }: { no: string; question: string; en: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-serif text-sm tracking-[0.18em] text-sage-soft">{no}</span>
      <div>
        <h3 className="font-serif text-2xl leading-snug text-sage-ink sm:text-[28px]">{question}</h3>
        <p className="mt-1.5 text-[10.5px] tracking-[0.24em] text-sage-soft">{en}</p>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden" aria-labelledby="hero-heading">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 hidden h-[460px] w-[460px] rounded-full border border-sage/10 lg:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 hidden h-[300px] w-[300px] rounded-full border border-sage/10 lg:block"
          />

          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:pt-36">
            <Eyebrow>EON YOGA · WELLNESS STUDIO</Eyebrow>
            <h1
              id="hero-heading"
              className="mt-6 font-serif text-[34px] leading-[1.38] tracking-[-0.02em] text-sage-ink sm:text-5xl sm:leading-[1.32] lg:text-6xl"
            >
              몸만 움직이는
              <br />
              요가가 아닙니다.
            </h1>
            <p className="mt-5 font-serif text-xl leading-relaxed text-sage sm:text-2xl">
              말도, 요가복도, 어색함도 필요 없습니다.
            </p>
            <p className="mt-7 max-w-xl text-[15px] leading-7 text-sage-ink/70 sm:text-base">
              싱잉볼 · 차 · 요가 · 감정 · 협업 — 기업·공공기관 웰니스 출강 &amp; 소규모 리트릿
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('언요가 출강 문의')}`}
                className="inline-flex items-center gap-2 bg-sage px-6 py-3.5 text-[13px] tracking-[0.16em] text-cream transition-colors hover:bg-sage-deep"
              >
                출강 문의하기
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('programs')}
                className="inline-flex items-center gap-2 border-b border-sage/35 pb-1 text-[13px] tracking-[0.1em] text-sage transition-colors hover:border-sage"
              >
                프로그램 살펴보기
                <ArrowDown className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </section>

        {/* ── Programs ─────────────────────────────────────── */}
        <section id="programs" className="scroll-mt-16 border-t border-sage/15 bg-cream-soft/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>PROGRAM</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              {PROGRAM_HEADER.title}
            </h2>
            <p className="mt-3 text-[11px] tracking-[0.16em] text-sage-soft">{PROGRAM_HEADER.english}</p>

            <div className="mt-8 max-w-2xl space-y-3">
              <p className="font-serif text-[17px] leading-8 text-sage sm:text-lg">
                {PROGRAM_HEADER.intro[0]}
              </p>
              <p className="text-[14.5px] leading-7 text-sage-ink/75">{PROGRAM_HEADER.intro[1]}</p>
              <p className="text-[14.5px] leading-7 text-sage-ink/75">{PROGRAM_HEADER.intro[2]}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 border-l border-t border-sage/15 sm:grid-cols-2">
              {PROGRAM_GROUPS.map((group) => (
                <article
                  key={group.no}
                  className="border-b border-r border-sage/15 bg-cream/40 p-6 sm:p-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-sm tracking-[0.16em] text-sage-soft">
                      {group.no}
                    </span>
                    <h3 className="font-serif text-xl leading-snug text-sage-ink">{group.title}</h3>
                  </div>
                  <p className="mt-2 text-[10.5px] tracking-[0.2em] text-sage-soft">{group.en}</p>
                  <p className="mt-5 text-[14.5px] leading-7 text-sage-ink/75">{group.description}</p>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[13.5px] leading-6 text-sage-ink/80"
                      >
                        <span
                          className="mt-[11px] h-px w-2.5 shrink-0 bg-sage-soft/70"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* 맞춤형 프로그램 기획 및 운영 */}
            <div className="mt-10 border border-sage/15 p-6 sm:p-8">
              <h3 className="font-serif text-2xl leading-snug text-sage-ink">{CUSTOM_PROGRAM.title}</h3>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-7 text-sage-ink/75">
                {CUSTOM_PROGRAM.description}
              </p>
              <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="text-[11px] tracking-[0.24em] text-sage-soft">
                    {CUSTOM_PROGRAM.fields.label}
                  </h4>
                  <ul className="mt-4 space-y-2">
                    {CUSTOM_PROGRAM.fields.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13.5px] leading-6 text-sage-ink/80">
                        <span
                          className="mt-[11px] h-px w-2.5 shrink-0 bg-sage-soft/70"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[11px] tracking-[0.24em] text-sage-soft">
                    {CUSTOM_PROGRAM.formats.label}
                  </h4>
                  <ul className="mt-4 space-y-2">
                    {CUSTOM_PROGRAM.formats.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13.5px] leading-6 text-sage-ink/80">
                        <span
                          className="mt-[11px] h-px w-2.5 shrink-0 bg-sage-soft/70"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-sage/15 pt-10 text-center">
              <p className="font-serif text-xl leading-relaxed text-sage-ink sm:text-2xl">
                {PROGRAM_OUTRO[0]}
              </p>
              <p className="mt-3 text-[14.5px] leading-7 text-sage-ink/70">{PROGRAM_OUTRO[1]}</p>
              <p className="mt-6 text-[11px] tracking-[0.22em] text-sage-soft">
                강의 및 협업 문의 |{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('언요가 강의 및 협업 문의')}`}
                  className="text-sage underline decoration-sage/40 underline-offset-4 transition-colors hover:decoration-sage"
                >
                  EON YOGA
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ── Format & space ───────────────────────────────── */}
        <section id="format" className="scroll-mt-16 border-t border-sage/15">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>FORMAT</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              어떻게 진행되나요?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-sage-ink/70">
              매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작합니다.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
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
          </div>
        </section>

        {/* ── Process ──────────────────────────────────────── */}
        <section id="process" className="scroll-mt-16 border-t border-sage/15 bg-cream-soft/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>PROCESS</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              출강 진행 절차
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-sage-ink/70">
              문의부터 결과 정리까지, 네 단계로 함께합니다.
            </p>

            <ol className="mt-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step) => (
                <li key={step.no} className="border-t border-sage/20 py-7">
                  <span className="font-serif text-sm tracking-[0.2em] text-sage-soft">{step.no}</span>
                  <h3 className="mt-3 font-serif text-lg leading-snug text-sage-ink">{step.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-7 text-sage-ink/70">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── About : 세 가지 질문 ──────────────────────────── */}
        <section id="about" className="scroll-mt-16 border-t border-sage/15">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>ABOUT</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              언요가(EON YOGA)
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-sage-ink/70">
              몸과 마음이 함께 숨을 고르는 시간을 만드는 웰니스 스튜디오입니다. 세 가지 질문으로
              언요가를 소개합니다.
            </p>

            {/* 01. 어디에서 강의했는가? */}
            <div className="mt-16">
              <StepHeading no="01" question="어디에서 강의했는가?" en="WITH EON YOGA" />
              <div className="mt-8 border border-sage/15 bg-cream-soft/70 px-5 py-8 sm:px-10 sm:py-10">
                <img
                  src={asset('images/trusted-by.png')}
                  alt="언요가와 함께한 기업·기관 20곳의 로고 벽"
                  width={1364}
                  height={498}
                  loading="lazy"
                  className="mx-auto w-full max-w-4xl"
                />
              </div>
              <p className="mt-5 text-[14px] leading-7 text-sage-ink/70">{TRUSTED_BY_SUMMARY}</p>
            </div>

            {/* 02. 누가 진행하는가? */}
            <div className="mt-16 border-t border-sage/15 pt-14">
              <StepHeading no="02" question="누가 진행하는가?" en="INSTRUCTOR" />
              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <div className="relative mx-auto max-w-[280px] lg:max-w-[320px]">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full border border-sage/25"
                    />
                    <img
                      src={asset('images/profile.jpg')}
                      alt="언요가 대표 박혜빈 프로필"
                      width={720}
                      height={969}
                      loading="lazy"
                      className="relative block w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-serif text-2xl leading-snug text-sage-ink">
                    언요가(EON YOGA) 대표 박혜빈
                  </h3>
                  <p className="mt-2 text-[13px] tracking-[0.06em] text-sage-soft">
                    7년 차 요가 · 명상 · 싱잉볼 안내자
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-4 border-y border-sage/15 py-6">
                    {STATS.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-serif text-[26px] leading-none text-sage sm:text-3xl">
                          {stat.value}
                          <span className="ml-0.5 text-[14px] sm:text-base">{stat.unit}</span>
                        </p>
                        <p className="mt-2.5 text-[12px] leading-4 tracking-[0.02em] text-sage-ink/60">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h4 className="text-[11px] tracking-[0.24em] text-sage-soft">학력</h4>
                    <ul className="mt-3 space-y-2">
                      {EDUCATION.map((item) => (
                        <li key={item} className="flex gap-3 text-[14px] leading-6 text-sage-ink/80">
                          <span className="mt-[9px] h-1 w-1 shrink-0 bg-sage-soft" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <h4 className="text-[11px] tracking-[0.24em] text-sage-soft">전문 자격</h4>
                    <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {CERTIFICATES.map((item) => (
                        <li key={item} className="flex gap-3 text-[13.5px] leading-6 text-sage-ink/80">
                          <span className="mt-[9px] h-1 w-1 shrink-0 bg-sage-soft" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <h4 className="text-[11px] tracking-[0.24em] text-sage-soft">강의 경력</h4>
                    <div className="mt-3 space-y-4">
                      <div>
                        <p className="text-[12.5px] font-medium tracking-[0.04em] text-sage">현</p>
                        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {CAREER_NOW.map((career) => (
                            <li
                              key={career.name}
                              className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-6 text-sage-ink/80"
                            >
                              <span>{career.name}</span>
                              <span className="text-[11.5px] tracking-[0.02em] text-sage-soft">
                                {career.period}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[12.5px] font-medium tracking-[0.04em] text-sage-soft">전</p>
                        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {CAREER_BEFORE.map((career) => (
                            <li
                              key={career}
                              className="flex gap-3 text-[13.5px] leading-6 text-sage-ink/80"
                            >
                              <span className="mt-[9px] h-1 w-1 shrink-0 bg-sage-soft/70" aria-hidden />
                              {career}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 03. 어떻게 운영하는가? */}
            <div id="cases" className="mt-16 scroll-mt-20 border-t border-sage/15 pt-14">
              <StepHeading no="03" question="어떻게 운영하는가?" en="HOW WE WORK" />

              <div className="mt-9 flex items-baseline justify-between gap-4">
                <h4 className="font-serif text-xl text-sage-ink">
                  출강 사례 <span className="text-sage-soft">·</span> 현장 기록
                </h4>
                <p className="text-[11px] tracking-[0.1em] text-sage-soft">SITE NOTES</p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
                {FIELD_PHOTOS.map((photo, index) => (
                  <figure key={photo.src}>
                    <img
                      src={asset(photo.src)}
                      alt={photo.alt}
                      width={720}
                      height={960}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                    <figcaption className="mt-2.5 text-[10.5px] tracking-[0.12em] text-sage-soft sm:text-[11px]">
                      {['사운드 배스', '테라피 싱잉볼', '야외 단체 명상'][index]}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-serif text-xl leading-snug text-sage-ink">맞춤형 기획</h4>
                  <p className="mt-3 text-[14.5px] leading-7 text-sage-ink/75">
                    기업 임직원 복지부터 조직문화·팀빌딩, 기업 행사·브랜드 협업, 공공기관·지역사회
                    프로그램까지 — 운영 목적과 참여 대상, 공간과 인원에 따라 프로그램을 맞춤
                    구성합니다. 원데이 클래스부터 정기 출강, 다회차 교육, 사내 웰니스 데이, 반일·종일
                    프로그램까지 운영 형태도 자유롭게 조합할 수 있습니다.
                  </p>
                  <div className="mt-6 space-y-4">
                    <div>
                      <p className="text-[11px] tracking-[0.22em] text-sage-soft">
                        {CUSTOM_PROGRAM.fields.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CUSTOM_PROGRAM.fields.items.map((item) => (
                          <span
                            key={item}
                            className="border border-sage/20 px-2.5 py-1 text-[12px] leading-5 text-sage-ink/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] tracking-[0.22em] text-sage-soft">
                        {CUSTOM_PROGRAM.formats.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CUSTOM_PROGRAM.formats.items.map((item) => (
                          <span
                            key={item}
                            className="border border-sage/20 px-2.5 py-1 text-[12px] leading-5 text-sage-ink/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full border border-dashed border-sage/30 p-6 sm:p-7">
                    <p className="text-[11px] tracking-[0.24em] text-sage-soft">REVIEW</p>
                    <h4 className="mt-3 font-serif text-xl text-sage-ink">참여자 후기</h4>
                    <p className="mt-3 text-[14px] leading-7 text-sage-ink/65">
                      참여자 후기 추가 예정입니다. 실제 수업 후기가 모이면 이곳에 바로 담아드립니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-16 border-t border-sage/15 bg-cream-soft/70">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              자주 묻는 질문
            </h2>

            <div className="mt-12 border-t border-sage/15">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group border-b border-sage/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                    <span className="flex gap-4">
                      <span className="pt-0.5 font-serif text-sm text-sage-soft" aria-hidden>
                        Q
                      </span>
                      <span className="font-serif text-[17px] leading-relaxed text-sage-ink sm:text-lg">
                        {faq.q}
                      </span>
                    </span>
                    <Plus
                      className="mt-1.5 h-4 w-4 shrink-0 text-sage-soft transition-transform duration-200 group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <p className="pb-7 pl-8 text-[14.5px] leading-8 text-sage-ink/75 sm:pl-9">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────── */}
        <section id="contact" className="scroll-mt-16 border-t border-sage/15 bg-sage text-cream">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <p className="text-[11px] font-medium tracking-[0.3em] text-cream/60">CONTACT</p>
            <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h2 className="font-serif text-3xl leading-snug sm:text-4xl">함께할 쉼을 이야기해 주세요.</h2>
                <p className="mt-5 max-w-lg text-[15px] leading-8 text-cream/80">
                  일정과 인원, 원하시는 방향을 알려 주시면 대상과 목적에 맞춘 구성을 정리해
                  답장드립니다.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('언요가 출강 문의')}`}
                    className="inline-flex items-center justify-center gap-2.5 bg-cream px-7 py-4 text-[13px] tracking-[0.08em] text-sage transition-colors hover:bg-white"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden />
                    {CONTACT_EMAIL}
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2.5 border border-cream/40 px-7 py-4 text-[13px] tracking-[0.08em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border border-cream/20 p-7">
                  <p className="text-[11px] tracking-[0.26em] text-cream/60">RESERVATION</p>
                  <h3 className="mt-3 font-serif text-xl">온라인 예약 · 신청</h3>
                  <p className="mt-3 text-[14px] leading-7 text-cream/75">
                    온라인 일정·예약 페이지는 준비 중입니다. 지금은 출강 일정과 리트릿에 맞춰 메일과
                    인스타그램으로 문의를 받고 있습니다.
                  </p>
                  <p className="mt-6 inline-flex items-center gap-2 border border-cream/25 px-2.5 py-1 text-[11px] tracking-[0.12em] text-cream/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-cream/60" aria-hidden />
                    준비 중
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
