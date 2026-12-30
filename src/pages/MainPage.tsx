import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { FIELD_PHOTOS, TRUSTED_BY_SUMMARY } from '../data/site'
import { asset } from '../lib/paths'
import { mailtoHref } from '../config/contact'

/** 히어로 배경: 참여자 얼굴이 모두 블러 처리된 안전한 현장 컷 */
const HERO_PHOTO = FIELD_PHOTOS[0]

const SUMMARY_LINKS = [
  {
    no: '01',
    to: '/programs',
    title: '기업·기관 웰니스 프로그램',
    description:
      '신체 건강 · 스트레스 관리 및 명상 · 힐링 체험 · 친환경 라이프스타일, 네 가지 분야와 맞춤형 기획·운영',
  },
  {
    no: '02',
    to: '/about',
    title: '언요가 소개',
    description: '어디에서, 누가, 어떻게 운영하는가 — 세 가지 질문으로 보는 언요가',
  },
  {
    no: '03',
    to: '/cases',
    title: '출강 사례',
    description: '사운드 배스 · 테라피 싱잉볼 · 야외 단체 명상, 출강 현장의 기록',
  },
  {
    no: '04',
    to: '/faq',
    title: '자주 묻는 질문',
    description: '공간 · 복장 · 인원 · 예약 · 행정까지, 기업·기관 담당자가 가장 많이 묻는 15가지',
  },
] as const

export default function MainPage() {
  return (
    <>
      {/* ── 풀블리드 히어로 ───────────────────────────────── */}
      <section
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <WatermarkedPhoto
          src={HERO_PHOTO.src}
          alt="스튜디오에서 진행한 싱잉볼 사운드 배스 출강 현장"
          tone="ivory"
          loading="eager"
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover object-[65%_50%]"
          markClassName="h-11 sm:h-16"
          overlay={
            <>
              <div className="absolute inset-0 bg-sage-ink/40" aria-hidden />
              <div
                className="absolute inset-0 bg-gradient-to-b from-sage-ink/65 via-sage-ink/25 to-sage-ink/80"
                aria-hidden
              />
            </>
          }
        />

        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-32 pt-28 text-center sm:px-8">
          <p className="text-[10.5px] font-medium tracking-[0.34em] text-cream/70">
            EON YOGA · WELLNESS STUDIO
          </p>
          <h1
            id="hero-heading"
            className="mt-7 font-serif text-[42px] font-bold leading-[1.28] tracking-[-0.02em] text-cream sm:text-6xl sm:leading-[1.25] lg:text-[76px]"
          >
            몸만 움직이는
            <br />
            요가가 <span className="text-sage-light">아닙니다.</span>
          </h1>
          <p className="mt-7 text-[14px] leading-7 tracking-[0.03em] text-cream/85 sm:text-base">
            말도, 요가복도, 어색함도 필요 없습니다. · EON YOGA
          </p>
          <p className="mt-2.5 text-[12.5px] leading-6 tracking-[0.02em] text-cream/70 sm:text-[13px]">
            싱잉볼 · 차 · 요가 · 감정 · 협업 — 기업·공공기관 웰니스 출강 &amp; 소규모 리트릿
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-5 hidden flex-col items-center gap-3 sm:left-8 sm:flex">
          <span className="text-[9.5px] tracking-[0.34em] text-cream/60 [writing-mode:vertical-rl]">
            SCROLL
          </span>
          <span className="h-10 w-px bg-cream/40" aria-hidden />
        </div>

        {/* 둥근 스티커형 플로팅 CTA */}
        <Link
          to="/contact"
          aria-label="강의 및 협업 문의로 이동"
          className="group absolute bottom-24 right-5 z-10 flex h-24 w-24 rotate-[8deg] flex-col items-center justify-center gap-0.5 rounded-full bg-sage-light text-sage-ink ring-1 ring-cream/40 transition-transform duration-300 hover:rotate-0 sm:bottom-28 sm:right-8 sm:h-28 sm:w-28"
        >
          <span className="text-[9.5px] font-semibold tracking-[0.22em] sm:text-[10.5px]">CONTACT</span>
          <span className="font-serif text-[15px] font-bold tracking-[0.16em] sm:text-[17px]">NOW</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </section>

      {/* ── OUR CLIENTS ──────────────────────────────────── */}
      <section aria-labelledby="clients-heading">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading label="OUR CLIENTS" title="함께한 기업 · 기관 20곳" />
          <div className="mt-10 border border-sage/15 bg-cream-soft/70 px-5 py-8 sm:px-10 sm:py-10">
            <img
              src={asset('images/trusted-by.png')}
              alt="언요가와 함께한 기업·기관 20곳의 로고 벽"
              width={1364}
              height={498}
              loading="eager"
              className="mx-auto w-full max-w-4xl"
            />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] leading-6 text-sage-ink/65">{TRUSTED_BY_SUMMARY}</p>
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-sage/30 pb-0.5 text-[12.5px] tracking-[0.06em] text-sage transition-colors hover:border-sage"
            >
              언요가 소개 보기
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── EXPLORE ──────────────────────────────────────── */}
      <section aria-labelledby="explore-heading" className="border-t border-sage/15 bg-cream-soft/50">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            label="EXPLORE"
            title="한눈에 보기"
            lead="프로그램부터 출강 사례, 자주 묻는 질문까지 — 필요한 곳으로 바로 이동하세요."
          />

          <div className="mt-12 grid grid-cols-1 border-t border-sage/15 sm:grid-cols-2">
            {SUMMARY_LINKS.map((item) => (
              <Link
                key={item.no}
                to={item.to}
                className="group border-b border-sage/15 py-8 transition-colors sm:odd:pr-10 sm:even:border-l sm:even:pl-10 sm:even:pr-0"
              >
                <span className="font-serif text-sm tracking-[0.18em] text-sage-soft">{item.no}</span>
                <h3 className="mt-3 font-serif text-xl leading-snug text-sage-ink transition-colors group-hover:text-sage sm:text-[24px]">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-md text-[14px] leading-7 text-sage-ink/70">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] tracking-[0.1em] text-sage">
                  자세히 보기
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <section className="border-t border-sage/15 bg-sage text-cream" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="text-[11px] font-medium tracking-[0.3em] text-cream/60">CONTACT</p>
          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="cta-heading" className="font-serif text-[28px] leading-snug sm:text-[40px]">
                함께할 쉼을 이야기해 주세요.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-8 text-cream/80">
                일정과 인원, 원하시는 방향을 알려 주시면 대상과 목적에 맞춘 구성을 정리해 답장드립니다.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-cream px-6 py-3.5 text-[13px] tracking-[0.14em] text-sage transition-colors hover:bg-white"
              >
                강의 및 협업 문의
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={mailtoHref('언요가 출강 문의')}
                className="inline-flex items-center gap-2 border border-cream/40 px-6 py-3.5 text-[13px] tracking-[0.08em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
              >
                메일로 바로 문의
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
