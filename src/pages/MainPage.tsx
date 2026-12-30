import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SectionHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { asset } from '../lib/paths'
import { mailtoHref } from '../config/contact'

/** 히어로 배경: 참여자 전원 뒷모습 · 강사님과 THERAPY YOGA 슬라이드가 선명한 현장 컷 */
const HERO_PHOTO = {
  src: 'images/cases/case-therapy-slide.jpg',
  alt: '언요가 대표 박혜빈이 진행하는 테라피 요가 출강 현장',
}

const SUMMARY_LINKS = [
  {
    no: '01',
    to: '/programs',
    title: 'PROGRAMS · 프로그램',
    description:
      '신체 건강 · 스트레스 관리 및 명상 · 힐링 체험 · 친환경 라이프스타일, 네 가지 분야와 맞춤형 기획·운영',
  },
  {
    no: '02',
    to: '/about',
    title: 'ABOUT · 언요가 소개',
    description: '어디에서, 누가, 어떻게 운영하는가 — 세 가지 질문으로 보는 언요가',
  },
  {
    no: '03',
    to: '/cases',
    title: 'CASES · 출강 사례',
    description: '사운드 배스 · 테라피 싱잉볼 · 야외 단체 명상, 출강 현장의 기록',
  },
  {
    no: '04',
    to: '/process',
    title: 'PROCESS · 진행 방식 · 절차',
    description: '시간 · 공간 · 복장 안내와 문의부터 결과 정리까지의 네 단계 절차',
  },
  {
    no: '05',
    to: '/faq',
    title: 'FAQ · 자주 묻는 질문',
    description: '공간 · 복장 · 인원 · 예약 · 행정까지, 기업·기관 담당자가 가장 많이 묻는 15가지',
  },
] as const

export default function MainPage() {
  return (
    <>
      {/* ── 풀블리드 히어로 (B안 타이포 리듬 + A안의 밝고 따뜻한 톤) ── */}
      <section
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <WatermarkedPhoto
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          tone="ivory"
          loading="eager"
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover object-[65%_50%]"
          markClassName="h-11 sm:h-16"
          overlay={
            <>
              {/* 은은한 올리브·차콜 스크림 — 너무 어둡지 않게 */}
              <div className="absolute inset-0 bg-[#2B3027]/20" aria-hidden />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#1E2420]/60 via-[#1E2420]/28 to-transparent"
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#1E2420]/30 via-transparent to-[#1E2420]/50"
                aria-hidden
              />
            </>
          }
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.34em] text-cream/75">
            EON YOGA — WELLNESS STUDIO
          </p>
          <h1
            id="hero-heading"
            className="mt-7 text-[44px] font-medium leading-[1.05] tracking-[-0.03em] text-cream [text-shadow:0_2px_36px_rgba(18,22,18,0.28)] sm:mt-8 sm:text-[88px] lg:text-[112px]"
          >
            IT'S TIME TO
            <br />
            <span className="text-sage-light">( REST )</span>
          </h1>
          <div className="mt-9 max-w-xl space-y-2 border-l border-cream/40 pl-5 sm:mt-10">
            <p className="text-[16px] font-medium leading-8 text-cream sm:text-[19px]">
              기업의 일상에 건강한 쉼과 회복을 더합니다.
            </p>
            <p className="text-[14px] leading-7 text-cream/85 sm:text-[15px]">
              신체 건강부터 마음의 회복, 감각적인 체험과 지속가능한 라이프스타일까지.
            </p>
            <p className="pt-1 text-[13px] leading-6 text-cream/75">
              언요가는 기업과 기관의 목적에 맞춘 통합 웰니스 프로그램을 기획하고 운영합니다.
            </p>
            <div className="pt-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-cream/60 bg-cream px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-ink transition-colors hover:bg-sage-light hover:border-sage-light"
              >
                강의 문의하기
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
          <span className="text-[9.5px] tracking-[0.34em] text-cream/60">SCROLL</span>
          <span className="h-10 w-px bg-cream/40" aria-hidden />
        </div>
      </section>

      {/* ── 01 OUR CLIENTS ───────────────────────────────── */}
      <section aria-labelledby="clients-heading">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20">
          <SectionHead no="01" label="OUR CLIENTS" title={<span id="clients-heading">함께한 기업 · 기관</span>} />
          <div className="mt-10 sm:mt-12">
            <img
              src={asset('images/trusted-by.png')}
              alt="언요가와 함께한 다수 기업·기관의 로고 벽"
              width={1364}
              height={498}
              loading="eager"
              className="mx-auto w-full max-w-4xl mix-blend-multiply"
            />
          </div>
          <div className="mt-8 flex justify-end border-t border-ink/10 pt-6">
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-1.5 border-b border-sage/30 pb-0.5 text-[12.5px] tracking-[0.08em] text-sage transition-colors hover:border-sage"
            >
              언요가 소개 보기
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 02 EXPLORE ───────────────────────────────────── */}
      <section aria-labelledby="explore-heading" className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-16">
          <SectionHead
            no="02"
            label="EXPLORE"
            title={<span id="explore-heading">한눈에 보기</span>}
            lead="프로그램부터 출강 사례, 자주 묻는 질문까지 — 필요한 곳으로 바로 이동하세요."
          />

          <div className="mt-10 border-t border-ink/10">
            {SUMMARY_LINKS.map((item) => (
              <Link
                key={item.no}
                to={item.to}
                className="group grid grid-cols-1 gap-x-8 gap-y-3 border-b border-ink/10 py-7 transition-colors hover:bg-cream-soft/60 sm:grid-cols-12 sm:items-center sm:py-8 sm:pl-2"
              >
                <span className="text-[36px] font-light leading-none tracking-[-0.04em] text-sage/30 transition-colors group-hover:text-sage/60 sm:col-span-1 sm:text-[44px]">
                  {item.no}
                </span>
                <h3 className="text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-sage sm:col-span-4 sm:text-[24px]">
                  {item.title}
                </h3>
                <p className="max-w-xl text-[14px] leading-7 text-ink/60 sm:col-span-6">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.1em] text-sage sm:col-span-1 sm:justify-end">
                  <span className="sm:hidden">자세히 보기</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA (A안의 딥 세이지 밴드 + B안 타이포) ── */}
      <section className="bg-sage text-cream" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-10 sm:py-28">
          <p className="text-[11px] font-medium tracking-[0.3em] text-cream/60">CONTACT</p>
          <p className="mt-6 text-[36px] font-medium leading-[1.08] tracking-[-0.03em] text-cream sm:text-[68px]">
            IT'S TIME TO <span className="text-sage-light">( TALK )</span>
          </p>
          <div className="mt-10 flex flex-col gap-8 border-t border-cream/20 pt-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="cta-heading"
                className="text-[22px] font-medium leading-snug tracking-[-0.01em] text-cream sm:text-[30px]"
              >
                함께할 쉼을 이야기해 주세요.
              </h2>
              <p className="mt-3 max-w-xl text-[14.5px] leading-8 text-cream/75">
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
