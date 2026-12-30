import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import V2Header from '../components/V2Header'
import DesignPreviewSwitcher from '../components/DesignPreviewSwitcher'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
  CAREER_BEFORE,
  CAREER_NOW,
  CERTIFICATES,
  CUSTOM_PROGRAM,
  EDUCATION,
  FIELD_PHOTOS,
  FORMATS,
  PROFILE_PHOTO,
  PROGRAM_GROUPS,
  PROGRAM_HEADER,
  PROGRAM_OUTRO,
  STATS,
  STEPS,
  TRUSTED_BY_SUMMARY,
} from '../data/site'
import { FAQS, FAQ_CATEGORIES, type FaqCategory } from '../data/faq'
import { CONTACT, mailtoHref } from '../config/contact'
import { asset } from '../lib/paths'

type FaqFilter = '전체' | FaqCategory
const FAQ_FILTERS: FaqFilter[] = ['전체', ...FAQ_CATEGORIES]

function V2Head({
  no,
  en,
  title,
  lead,
}: {
  no: string
  en: string
  title: string
  lead?: string
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] tracking-[0.3em] text-white/40">
          {no} — {en}
        </p>
        <h2 className="mt-4 text-[30px] font-medium leading-tight tracking-[-0.02em] text-white sm:text-[46px]">
          {title}
        </h2>
      </div>
      {lead && <p className="max-w-md text-[14px] leading-7 text-white/55">{lead}</p>}
    </div>
  )
}

function V2SubHead({ children }: { children: string }) {
  return (
    <h3 className="text-[12px] tracking-[0.24em] text-white/45">{children}</h3>
  )
}

/**
 * B안 — Time To 무드 (딥차콜 시네마틱, 얇은 세로선 내비게이션, 괄호 포인트 타이포)
 * 한 페이지 스크롤 구조.
 */
export default function V2Page() {
  const [faqFilter, setFaqFilter] = useState<FaqFilter>('전체')
  const faqItems = faqFilter === '전체' ? FAQS : FAQS.filter((faq) => faq.category === faqFilter)
  const kakaoReady = Boolean(CONTACT.kakao.url)

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="min-h-screen bg-[#141715] font-sans text-[#F2F0EA]">
      <V2Header />

      <main>
        {/* ── 풀블리드 히어로 ───────────────────────────────── */}
        <section
          className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
          aria-labelledby="v2-hero-heading"
        >
          <WatermarkedPhoto
            src={FIELD_PHOTOS[0].src}
            alt="스튜디오에서 진행한 싱잉볼 사운드 배스 출강 현장"
            tone="ivory"
            loading="eager"
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover object-[65%_50%]"
            markClassName="h-11 sm:h-16"
            overlay={
              <>
                <div className="absolute inset-0 bg-[#0E110F]/65" aria-hidden />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#0E110F]/60 via-[#0E110F]/45 to-[#0E110F]/90"
                  aria-hidden
                />
              </>
            }
          />

          <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-10">
            <p className="text-[11px] font-medium tracking-[0.34em] text-white/50">
              EON YOGA — WELLNESS STUDIO
            </p>
            <h1
              id="v2-hero-heading"
              className="mt-8 font-sans text-[46px] font-medium leading-[1.06] tracking-[-0.03em] text-white sm:text-[88px] lg:text-[116px]"
            >
              IT'S TIME TO
              <br />
              ( REST )
            </h1>
            <div className="mt-10 max-w-xl space-y-2 border-l border-white/25 pl-5">
              <p className="text-[16px] leading-8 text-white/90 sm:text-[18px]">
                몸만 움직이는 요가가 아닙니다.
              </p>
              <p className="text-[14px] leading-7 text-white/60">
                말도, 요가복도, 어색함도 필요 없습니다.
              </p>
              <p className="pt-2 text-[12.5px] leading-6 tracking-[0.03em] text-white/50">
                싱잉볼 · 차 · 요가 · 감정 · 협업 — 기업·공공기관 웰니스 출강 &amp; 소규모 리트릿
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
            <span className="text-[9.5px] tracking-[0.34em] text-white/45">SCROLL</span>
            <span className="h-10 w-px bg-white/30" aria-hidden />
          </div>
        </section>

        {/* ── 01 ABOUT ─────────────────────────────────────── */}
        <section id="about" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28">
            <V2Head
              no="01"
              en="ABOUT"
              title="언요가 소개"
              lead="몸과 마음이 함께 숨을 고르는 시간을 만드는 웰니스 스튜디오. 세 가지 질문으로 소개합니다."
            />

            {/* 어디에서 강의했는가? */}
            <div className="mt-14">
              <V2SubHead>어디에서 강의했는가?</V2SubHead>
              <div className="mt-6 border border-white/10 bg-white/[0.03] px-5 py-8 sm:px-10 sm:py-12">
                <img
                  src={asset('images/trusted-by.png')}
                  alt="언요가와 함께한 기업·기관 20곳의 로고 벽"
                  width={1364}
                  height={498}
                  loading="lazy"
                  className="mx-auto w-full max-w-4xl opacity-85 [filter:brightness(0)_invert(1)]"
                />
              </div>
              <p className="mt-5 text-[13.5px] leading-7 text-white/55">{TRUSTED_BY_SUMMARY}</p>
            </div>

            {/* 누가 진행하는가? */}
            <div className="mt-16 border-t border-white/10 pt-14">
              <V2SubHead>누가 진행하는가?</V2SubHead>
              <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <WatermarkedPhoto
                    src={PROFILE_PHOTO.src}
                    alt={PROFILE_PHOTO.alt}
                    tone={PROFILE_PHOTO.tone}
                    width={720}
                    height={969}
                    className="mx-auto max-w-[280px] lg:max-w-full"
                  />
                </div>

                <div className="lg:col-span-8">
                  <h3 className="text-[24px] font-medium leading-snug tracking-[-0.01em] text-white">
                    언요가(EON YOGA) 대표 박혜빈
                  </h3>
                  <p className="mt-2 text-[12.5px] tracking-[0.1em] text-white/45">
                    7년 차 요가 · 명상 · 싱잉볼 안내자
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
                    {STATS.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-[26px] font-medium leading-none tracking-[-0.02em] text-white sm:text-[34px]">
                          {stat.value}
                          <span className="ml-1 text-[13px] text-white/55 sm:text-[15px]">{stat.unit}</span>
                        </p>
                        <p className="mt-2.5 text-[11.5px] leading-4 text-white/45">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <V2SubHead>학력</V2SubHead>
                    <ul className="mt-3 space-y-2">
                      {EDUCATION.map((item) => (
                        <li key={item} className="text-[14px] leading-6 text-white/80">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <V2SubHead>전문 자격</V2SubHead>
                    <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {CERTIFICATES.map((item) => (
                        <li key={item} className="flex gap-3 text-[13.5px] leading-6 text-white/75">
                          <span className="mt-[11px] h-px w-2.5 shrink-0 bg-white/30" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <V2SubHead>강의 경력</V2SubHead>
                    <div className="mt-3 space-y-4">
                      <div>
                        <p className="text-[12px] tracking-[0.16em] text-white/45">현</p>
                        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {CAREER_NOW.map((career) => (
                            <li
                              key={career.name}
                              className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-6 text-white/80"
                            >
                              <span>{career.name}</span>
                              <span className="text-[11.5px] text-white/40">{career.period}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[12px] tracking-[0.16em] text-white/45">전</p>
                        <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {CAREER_BEFORE.map((career) => (
                            <li key={career} className="text-[13.5px] leading-6 text-white/80">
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

            {/* 어떻게 운영하는가? */}
            <div className="mt-16 border-t border-white/10 pt-14">
              <V2SubHead>어떻게 운영하는가?</V2SubHead>
              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="text-[20px] font-medium tracking-[-0.01em] text-white">맞춤형 기획</h3>
                  <p className="mt-3 text-[14.5px] leading-7 text-white/65">
                    기업 임직원 복지부터 조직문화·팀빌딩, 기업 행사·브랜드 협업, 공공기관·지역사회
                    프로그램까지 — 운영 목적과 참여 대상, 공간과 인원에 따라 프로그램을 맞춤
                    구성합니다. 원데이 클래스부터 정기 출강, 다회차 교육, 사내 웰니스 데이, 반일·종일
                    프로그램까지 운영 형태도 자유롭게 조합할 수 있습니다.
                  </p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="text-[11px] tracking-[0.24em] text-white/40">
                        {CUSTOM_PROGRAM.fields.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CUSTOM_PROGRAM.fields.items.map((item) => (
                          <span
                            key={item}
                            className="border border-white/15 px-2.5 py-1 text-[12px] leading-5 text-white/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] tracking-[0.24em] text-white/40">
                        {CUSTOM_PROGRAM.formats.label}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {CUSTOM_PROGRAM.formats.items.map((item) => (
                          <span
                            key={item}
                            className="border border-white/15 px-2.5 py-1 text-[12px] leading-5 text-white/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTo('cases')}
                    className="mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[13px] tracking-[0.08em] text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    출강 사례 · 현장 기록 보기
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full border border-dashed border-white/20 p-6 sm:p-7">
                    <p className="text-[11px] tracking-[0.24em] text-white/40">REVIEW</p>
                    <h3 className="mt-3 text-[18px] font-medium text-white">참여자 후기</h3>
                    <p className="mt-3 text-[13.5px] leading-7 text-white/55">
                      참여자 후기 추가 예정입니다. 실제 수업 후기가 모이면 이곳에 바로 담아드립니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 PROGRAMS ──────────────────────────────────── */}
        <section id="programs" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28">
            <V2Head
              no="02"
              en="PROGRAMS"
              title={PROGRAM_HEADER.title}
              lead={PROGRAM_HEADER.english}
            />

            <div className="mt-10 max-w-2xl space-y-3">
              <p className="text-[17px] leading-8 text-white/90">{PROGRAM_HEADER.intro[0]}</p>
              <p className="text-[14.5px] leading-7 text-white/60">{PROGRAM_HEADER.intro[1]}</p>
              <p className="text-[14.5px] leading-7 text-white/60">{PROGRAM_HEADER.intro[2]}</p>
            </div>

            {/* 4개 분야 */}
            <div className="mt-14">
              {PROGRAM_GROUPS.map((group) => (
                <article
                  key={group.no}
                  className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/10 py-10 sm:grid-cols-12"
                >
                  <span className="text-[40px] font-light leading-none tracking-[-0.03em] text-white/25 sm:col-span-2 sm:text-[52px]">
                    {group.no}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="text-[20px] font-medium leading-snug text-white sm:text-[22px]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-[10.5px] tracking-[0.2em] text-white/40">{group.en}</p>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-[14.5px] leading-7 text-white/65">{group.description}</p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[13.5px] leading-6 text-white/75">
                          <span className="mt-[11px] h-px w-2.5 shrink-0 bg-white/35" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            {/* 맞춤형 프로그램 기획 및 운영 */}
            <div className="mt-6 border-t border-white/10 pt-12">
              <h3 className="text-[24px] font-medium leading-snug tracking-[-0.01em] text-white sm:text-[30px]">
                {CUSTOM_PROGRAM.title}
              </h3>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-7 text-white/60">
                {CUSTOM_PROGRAM.description}
              </p>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <V2SubHead>{CUSTOM_PROGRAM.fields.label}</V2SubHead>
                  <ul className="mt-4 space-y-2.5">
                    {CUSTOM_PROGRAM.fields.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-white/75">
                        <span className="mt-[11px] h-px w-3 shrink-0 bg-white/35" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <V2SubHead>{CUSTOM_PROGRAM.formats.label}</V2SubHead>
                  <ul className="mt-4 space-y-2.5">
                    {CUSTOM_PROGRAM.formats.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-white/75">
                        <span className="mt-[11px] h-px w-3 shrink-0 bg-white/35" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 진행 방식 · 절차 */}
            <div className="mt-14 grid grid-cols-1 gap-12 border-t border-white/10 pt-12 lg:grid-cols-2">
              <div>
                <V2SubHead>진행 방식 · 공간 안내</V2SubHead>
                <ul className="mt-5 space-y-5">
                  {FORMATS.map((item) => (
                    <li key={item.en}>
                      <p className="text-[13.5px] tracking-[0.04em] text-white">
                        <span className="mr-2 text-[10.5px] tracking-[0.2em] text-white/40">{item.en}</span>
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-7 text-white/60">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <V2SubHead>출강 진행 절차</V2SubHead>
                <ol className="mt-5 space-y-5">
                  {STEPS.map((step) => (
                    <li key={step.no} className="flex gap-4">
                      <span className="text-[12px] tracking-[0.16em] text-white/40">{step.no}</span>
                      <div>
                        <p className="text-[13.5px] text-white">{step.title}</p>
                        <p className="mt-1.5 text-[13.5px] leading-7 text-white/60">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* 마무리 카피 */}
            <div className="mt-16 border-t border-white/10 pt-12">
              <p className="text-[26px] font-medium leading-snug tracking-[-0.02em] text-white sm:text-[38px]">
                {PROGRAM_OUTRO[0]}
              </p>
              <p className="mt-4 text-[14.5px] leading-7 text-white/60">{PROGRAM_OUTRO[1]}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-[13px] tracking-[0.12em] text-[#141715] transition-colors hover:bg-white/85"
                >
                  강의 및 협업 문의
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </button>
                <a
                  href={mailtoHref('언요가 강의 및 협업 문의')}
                  className="text-[12px] tracking-[0.18em] text-white/55 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  {PROGRAM_OUTRO[2]}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 CASES ─────────────────────────────────────── */}
        <section id="cases" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28">
            <V2Head
              no="03"
              en="CASES"
              title="출강 사례 · 현장 기록"
              lead="실제 출강 현장의 순간들입니다. 참여자 얼굴은 블러 처리하거나 얼굴이 보이지 않는 컷만 담았습니다."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4">
              {FIELD_PHOTOS.map((photo) => (
                <figure key={photo.src}>
                  <WatermarkedPhoto
                    src={photo.src}
                    alt={photo.alt}
                    tone={photo.tone}
                    width={720}
                    height={960}
                    imgClassName="aspect-[3/4] object-cover"
                  />
                  <figcaption className="mt-3 text-[11px] tracking-[0.14em] text-white/45">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-14 border-t border-white/10 pt-10">
              <h3 className="text-[20px] font-medium tracking-[-0.01em] text-white sm:text-[24px]">
                더 많은 출강 사례가 이곳에 이어집니다
              </h3>
              <p className="mt-3 max-w-2xl text-[14px] leading-7 text-white/55">
                기관별 출강 기록과 현장 이야기를 차례로 정리해 추가할 예정입니다. 우리 기관에 맞는
                진행이 궁금하시다면 언제든 문의해 주세요.
              </p>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="mt-6 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[13px] tracking-[0.08em] text-white/80 transition-colors hover:border-white hover:text-white"
              >
                우리 기관 일정 문의하기
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>
        </section>

        {/* ── 04 FAQ ───────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-5xl px-5 py-20 sm:px-10 sm:py-28">
            <V2Head
              no="04"
              en="FAQ"
              title="자주 묻는 질문"
              lead="기업·기관 웰니스·HR 담당자분들이 가장 많이 묻는 질문을 언요가의 클래스 성향에 맞춰 정리한 15가지입니다."
            />

            <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="질문 카테고리">
              {FAQ_FILTERS.map((f) => {
                const active = faqFilter === f
                const count = f === '전체' ? FAQS.length : FAQS.filter((faq) => faq.category === f).length
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFaqFilter(f)}
                    className={`border px-3.5 py-2 text-[12.5px] tracking-[0.04em] transition-colors ${
                      active
                        ? 'border-white bg-white text-[#141715]'
                        : 'border-white/20 text-white/65 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {f}
                    <span className={`ml-1.5 text-[11px] ${active ? 'text-[#141715]/55' : 'text-white/35'}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-8 border-t border-white/10">
              {faqItems.map((faq) => (
                <details key={faq.id} className="group border-b border-white/10">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                    <span className="flex gap-4">
                      <span className="pt-0.5 text-[12px] tracking-[0.16em] text-white/35" aria-hidden>
                        Q
                      </span>
                      <span>
                        <span className="block text-[10.5px] tracking-[0.16em] text-white/35">
                          {faq.category}
                        </span>
                        <span className="mt-1.5 block text-[16.5px] font-medium leading-relaxed text-white/90 sm:text-[18px]">
                          {faq.q}
                        </span>
                      </span>
                    </span>
                    <Plus
                      className="mt-1.5 h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <p className="pb-7 pl-8 pr-2 text-[14px] leading-8 text-white/60 sm:pl-9">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 05 CONTACT ───────────────────────────────────── */}
        <section id="contact" className="scroll-mt-16 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28">
            <V2Head
              no="05"
              en="CONTACT"
              title="강의 및 협업 문의"
              lead="전화, 메일, 카카오톡 중 편한 방법으로 연락 주세요. 일정과 인원, 원하시는 방향을 알려 주시면 맞춤 구성을 정리해 답장드립니다."
            />

            <p className="mt-14 text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-[64px]">
              IT'S TIME TO ( TALK )
            </p>

            <div className="mt-12 border-t border-white/10">
              <a
                href={CONTACT.phone.href}
                className="group flex items-center justify-between gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03]"
              >
                <span>
                  <span className="block text-[11px] tracking-[0.24em] text-white/40">CALL</span>
                  <span className="mt-1.5 block text-[18px] text-white">바로 통화 · {CONTACT.phone.label}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
              </a>

              <a
                href={mailtoHref('언요가 강의 및 협업 문의')}
                className="group flex items-center justify-between gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03]"
              >
                <span>
                  <span className="block text-[11px] tracking-[0.24em] text-white/40">MAIL</span>
                  <span className="mt-1.5 block break-all text-[18px] text-white">{CONTACT.email.label}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
              </a>

              {kakaoReady ? (
                <a
                  href={CONTACT.kakao.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03]"
                >
                  <span>
                    <span className="block text-[11px] tracking-[0.24em] text-white/40">KAKAO</span>
                    <span className="mt-1.5 block text-[18px] text-white">카카오톡 문의</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-6 border-b border-white/10 py-6">
                  <span>
                    <span className="block text-[11px] tracking-[0.24em] text-white/40">KAKAO</span>
                    <span className="mt-1.5 block text-[18px] text-white/45">{CONTACT.kakao.pendingLabel}</span>
                    <span className="mt-1 block text-[12px] text-white/35">
                      링크가 준비되면 이곳이 바로 연결됩니다. 지금은 전화나 메일로 문의해 주세요.
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] tracking-[0.14em] text-white/35">연결 예정</span>
                </div>
              )}

              <a
                href={CONTACT.instagram.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-6 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03]"
              >
                <span>
                  <span className="block text-[11px] tracking-[0.24em] text-white/40">INSTAGRAM</span>
                  <span className="mt-1.5 block text-[18px] text-white">{CONTACT.instagram.label}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
              </a>
            </div>

            <p className="mt-8 text-[12.5px] leading-6 text-white/40">
              온라인 예약·신청 페이지는 준비 중입니다. 그 전까지는 위 채널로 문의를 받고 있습니다.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-24 pt-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:pb-10">
          <p className="text-[12px] tracking-[0.16em] text-white/55">
            EON YOGA — 언요가 (EON YOGA) · Wellness Studio
          </p>
          <div className="flex items-center gap-6 text-[12px] text-white/45">
            <Link to="/admin" className="transition-colors hover:text-white">
              관리자
            </Link>
            <span>© 2026 EON YOGA</span>
          </div>
        </div>
      </footer>

      <DesignPreviewSwitcher />
    </div>
  )
}
