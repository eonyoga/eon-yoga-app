import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  CAREER_NARRATIVE,
  CERTIFICATES,
  CUSTOM_PROGRAM,
  EDUCATION,
  PROFILE_PHOTO,
  STATS,
} from '../data/site'
import { asset } from '../lib/paths'

export default function AboutPage() {
  return (
    <div className="bg-cream text-ink">
      {/* ── Hero Banner: movewarm 스타일 풀와이드 배너 + 좌하단 대형 타이포 ── */}
      <section
        className="relative flex min-h-[68svh] items-end overflow-hidden bg-[#D5D3CD] pt-20 sm:min-h-[78svh]"
        aria-labelledby="about-hero"
      >
        <img
          src={asset(PROFILE_PHOTO.src)}
          alt={PROFILE_PHOTO.alt}
          loading="eager"
          className="eon-drop absolute inset-0 h-full w-full object-cover object-[50%_22%] saturate-[0.78] contrast-[0.98]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E2420]/55 via-[#1E2420]/10 to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-12 sm:px-10 sm:pb-16">
          <p className="text-[11px] font-medium tracking-[0.3em] text-cream/80">
            EON YOGA — WELLNESS STUDIO
          </p>
          <h1
            id="about-hero"
            className="mt-3 text-[44px] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-cream sm:text-[78px] lg:text-[96px]"
          >
            Find what
            <br />
            restores you
          </h1>
        </div>
      </section>

      {/* ── 3컬럼 에디토리얼 스토리 블록들 (좌 라벨 / 중 타이틀 / 우 본문) ── */}
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-10 sm:pb-32">
        {/* STORY · EON YOGA */}
        <section
          className="grid grid-cols-1 gap-y-4 border-b border-ink/12 py-12 sm:grid-cols-12 sm:gap-x-8 sm:py-16"
          aria-labelledby="story-brand"
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55 sm:col-span-5">
            STORY
          </p>
          <h2
            id="story-brand"
            className="text-[14px] font-semibold uppercase tracking-[0.06em] text-ink sm:col-span-2"
          >
            EON YOGA
          </h2>
          <p className="text-[14.5px] leading-[1.85] text-ink/75 sm:col-span-5">
            언요가는 몸과 마음이 함께 숨을 고르는 시간을 만드는 웰니스 스튜디오입니다.
            신체 건강부터 스트레스 관리, 감각적인 힐링 체험과 지속가능한 라이프스타일까지 —
            일상 속에서도 이어지는 건강한 쉼의 경험을 기업과 기관에 제안합니다.
          </p>
        </section>

        {/* APPROACH · 맞춤형 기획 */}
        <section
          className="grid grid-cols-1 gap-y-4 border-b border-ink/12 py-12 sm:grid-cols-12 sm:gap-x-8 sm:py-16"
          aria-labelledby="story-approach"
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55 sm:col-span-5">
            APPROACH
          </p>
          <h2
            id="story-approach"
            className="text-[14px] font-semibold tracking-[0.02em] text-ink sm:col-span-2"
          >
            맞춤형 기획
          </h2>
          <div className="space-y-6 text-[14.5px] leading-[1.85] text-ink/75 sm:col-span-5">
            <p>
              기업 임직원 복지부터 조직문화·팀빌딩, 브랜드 협업, 공공기관·지역사회
              프로그램까지 — 목적과 참여 대상, 공간과 인원에 맞춰 프로그램을 구성합니다.
              매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작할 수 있습니다.
            </p>
            <div className="grid grid-cols-1 gap-5 border-t border-ink/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                  운영 분야
                </p>
                <ul className="mt-2.5 space-y-1 text-[13px] leading-6 text-ink/65">
                  {CUSTOM_PROGRAM.fields.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                  운영 형태
                </p>
                <ul className="mt-2.5 space-y-1 text-[13px] leading-6 text-ink/65">
                  {CUSTOM_PROGRAM.formats.items.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* INSTRUCTOR · 대표 박혜빈 */}
        <section
          className="grid grid-cols-1 gap-y-6 border-b border-ink/12 py-12 sm:grid-cols-12 sm:gap-x-8 sm:py-16"
          aria-labelledby="story-instructor"
        >
          <div className="sm:col-span-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55">
              INSTRUCTOR
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[24px] font-medium leading-none tracking-[-0.02em] text-ink">
                    {stat.value}
                    <span className="ml-0.5 text-[12px] font-normal text-sage-soft">
                      {stat.unit}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[11.5px] text-ink/50">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <h2
            id="story-instructor"
            className="text-[14px] font-semibold tracking-[0.02em] text-ink sm:col-span-2"
          >
            박혜빈 대표
          </h2>
          <div className="space-y-4 text-[14.5px] leading-[1.85] text-ink/75 sm:col-span-5">
            {CAREER_NARRATIVE.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* CREDENTIALS · 학력 & 전문 자격 */}
        <section
          className="grid grid-cols-1 gap-y-4 border-b border-ink/12 py-12 sm:grid-cols-12 sm:gap-x-8 sm:py-16"
          aria-labelledby="story-credentials"
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55 sm:col-span-5">
            CREDENTIALS
          </p>
          <h2
            id="story-credentials"
            className="text-[14px] font-semibold tracking-[0.02em] text-ink sm:col-span-2"
          >
            학력 · 자격
          </h2>
          <div className="space-y-6 sm:col-span-5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                학력
              </p>
              <ul className="mt-2 space-y-1 text-[13.5px] leading-6 text-ink/75">
                {EDUCATION.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                전문 자격
              </p>
              <ul className="mt-2 space-y-1 text-[13px] leading-6 text-ink/70">
                {CERTIFICATES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CLIENTS · 함께한 기업 · 기관 */}
        <section
          className="grid grid-cols-1 gap-y-6 py-12 sm:grid-cols-12 sm:gap-x-8 sm:py-16"
          aria-labelledby="story-clients"
        >
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55 sm:col-span-5">
            CLIENTS
          </p>
          <h2
            id="story-clients"
            className="text-[14px] font-semibold tracking-[0.02em] text-ink sm:col-span-2"
          >
            함께한 곳
          </h2>
          <div className="sm:col-span-5">
            <img
              src={asset('images/trusted-by.png')}
              alt="언요가와 함께한 다수 기업·기관의 로고 벽"
              width={1364}
              height={498}
              loading="lazy"
              className="w-full mix-blend-multiply"
            />
            <div className="mt-8 flex items-center gap-6">
              <Link
                to="/cases"
                className="inline-flex items-center gap-1.5 border-b border-sage/35 pb-0.5 text-[13px] tracking-[0.06em] text-sage transition-colors hover:border-sage"
              >
                출강 사례 보기
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 border-b border-ink/20 pb-0.5 text-[13px] tracking-[0.06em] text-ink/65 transition-colors hover:border-ink hover:text-ink"
              >
                강의 문의
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
