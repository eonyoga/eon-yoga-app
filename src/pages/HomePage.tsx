import { ArrowDown, ArrowUpRight, Mail, Plus } from 'lucide-react'
import InstagramIcon from '../components/InstagramIcon'
import SiteHeader, { scrollToSection } from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import {
  CONTACT_EMAIL,
  CREDENTIALS,
  FAQS,
  FORMATS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PROGRAMS,
  STATS,
  STEPS,
  asset,
} from '../data/site'

function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium tracking-[0.3em] text-sage-soft ${className}`}>{children}</p>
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

        {/* ── Trusted by ───────────────────────────────────── */}
        <section aria-labelledby="trusted-heading" className="border-y border-sage/15 bg-cream-soft/70">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="trusted-heading" className="text-[11px] font-medium tracking-[0.3em] text-sage">
                TRUSTED BY
              </h2>
              <p className="text-[11px] tracking-[0.06em] text-sage-ink/55">함께한 기업 · 기관 20곳</p>
            </div>
            <img
              src={asset('images/trusted-by.png')}
              alt="언요가와 함께한 기업·기관 20곳의 로고 벽"
              width={1364}
              height={498}
              loading="lazy"
              className="mt-8 w-full"
            />
          </div>
        </section>

        {/* ── Programs ─────────────────────────────────────── */}
        <section id="programs" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>PROGRAM</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
              다섯 가지 웰니스 프로그램
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-sage-ink/70">
              기업·공공기관·복지관·브랜드 행사까지, 대상과 목적에 맞춰 구성합니다.
            </p>

            <ul className="mt-12 divide-y divide-sage/15 border-y border-sage/15">
              {PROGRAMS.map((program) => (
                <li
                  key={program.no}
                  className="grid grid-cols-1 gap-x-8 gap-y-3 py-8 sm:grid-cols-12 sm:py-10"
                >
                  <span className="font-serif text-sm tracking-[0.2em] text-sage-soft sm:col-span-1 sm:pt-1">
                    {program.no}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-xl leading-snug text-sage-ink sm:text-[22px]">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-5 tracking-[0.02em] text-sage-soft">
                      {program.subtitle}
                    </p>
                  </div>
                  <p className="text-[14.5px] leading-7 text-sage-ink/75 sm:col-span-6 sm:pt-1">
                    {program.description}
                  </p>
                  <div className="sm:col-span-1 sm:pt-1 sm:text-right">
                    <span className="inline-block border border-sage/25 px-2.5 py-1 text-[11px] tracking-[0.1em] text-sage">
                      {program.keyword}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Format & space ───────────────────────────────── */}
        <section id="format" className="scroll-mt-16 border-t border-sage/15 bg-cream-soft/70">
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
        <section id="process" className="scroll-mt-16 border-t border-sage/15">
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

        {/* ── About ────────────────────────────────────────── */}
        <section id="about" className="scroll-mt-16 border-t border-sage/15 bg-cream-soft/70">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Eyebrow>ABOUT</Eyebrow>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[320px] lg:max-w-[380px]">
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

              <div className="lg:col-span-7 lg:pt-2">
                <h2 className="font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">
                  언요가(EON YOGA)
                </h2>
                <p className="mt-3 text-[13px] tracking-[0.16em] text-sage-soft">대표 박혜빈</p>
                <p className="mt-7 text-[15px] leading-8 text-sage-ink/75">
                  요가와 명상, 싱잉볼의 소리로 일상에 작은 쉼을 만드는 웰니스 스튜디오입니다. 몸만
                  움직이는 요가가 아니라, 몸과 마음이 함께 숨을 고르는 시간을 지향합니다.
                </p>

                <div className="mt-10 grid grid-cols-3 gap-4 border-y border-sage/15 py-7">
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
                  <h3 className="text-[11px] tracking-[0.26em] text-sage-soft">CERTIFICATION</h3>
                  <ul className="mt-4 space-y-2.5">
                    {CREDENTIALS.map((credential) => (
                      <li key={credential} className="flex gap-3 text-[14px] leading-6 text-sage-ink/80">
                        <span className="mt-[9px] h-1 w-1 shrink-0 bg-sage-soft" aria-hidden />
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-16 border-t border-sage/15">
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
