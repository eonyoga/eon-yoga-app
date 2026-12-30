import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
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
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-10 sm:pb-36 sm:pt-36">
      {/* ── Section 1: 텍스트(좌) + 세로 라운드 사진(우) — Budhi Mudra 리듬 ── */}
      <section
        className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
        aria-labelledby="about-hero"
      >
        <div className="lg:col-span-5 lg:pr-6">
          <h1
            id="about-hero"
            className="text-[28px] font-normal leading-[1.3] tracking-[-0.02em] text-ink sm:text-[36px]"
          >
            Eon Yoga is a Ritual
          </h1>
          <p className="mt-6 text-[14.5px] leading-[1.95] text-ink/65">
            언요가는 몸과 마음이 함께 숨을 고르는 시간을 제안합니다.
            <br />
            신체 건강부터 마음의 회복, 감각적인 체험까지 —
            <br />
            일상 속에서도 이어지는 건강한 쉼을 만듭니다.
          </p>
        </div>
        <div className="lg:col-span-7">
          <WatermarkedPhoto
            src={PROFILE_PHOTO.src}
            alt={PROFILE_PHOTO.alt}
            tone={PROFILE_PHOTO.tone}
            width={720}
            height={969}
            loading="eager"
            className="mx-auto max-w-lg lg:ml-auto lg:mr-0"
            imgClassName="aspect-[3/4] object-cover object-top"
          />
        </div>
      </section>

      {/* ── Section 2: 세로 라운드 사진(좌) + 철학/맞춤형 기획(우) ── */}
      <section
        className="mt-24 grid grid-cols-1 items-center gap-12 sm:mt-36 lg:grid-cols-12 lg:gap-16"
        aria-labelledby="about-beginning"
      >
        <div className="order-2 lg:order-1 lg:col-span-6">
          <WatermarkedPhoto
            src="images/field-03-rooftop.jpg"
            alt="야외 루프탑에서 진행한 단체 명상 현장"
            tone="ivory"
            width={1000}
            height={750}
            className="mx-auto max-w-lg lg:mx-0"
            imgClassName="aspect-[4/5] object-cover saturate-[0.8] sepia-[0.08]"
          />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-8">
          <h2
            id="about-beginning"
            className="text-[24px] font-normal leading-[1.3] tracking-[-0.02em] text-ink sm:text-[30px]"
          >
            Our Approach
          </h2>
          <p className="mt-6 text-[14.5px] leading-[1.95] text-ink/65">
            기업 임직원 복지부터 조직문화·팀빌딩, 브랜드 협업, 공공기관·지역사회
            프로그램까지 — 운영 목적과 참여 대상, 공간과 인원에 맞춰 프로그램을 구성합니다.
            <br />
            <br />
            매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작할 수 있는
            원데이 클래스·정기 출강·사내 웰니스 데이를 함께 설계합니다.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-sage-soft">
                OPERATING FIELDS
              </p>
              <ul className="mt-3 space-y-1.5 text-[13px] leading-6 text-ink/65">
                {CUSTOM_PROGRAM.fields.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-sage-soft">
                FORMATS
              </p>
              <ul className="mt-3 space-y-1.5 text-[13px] leading-6 text-ink/65">
                {CUSTOM_PROGRAM.formats.items.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3: 대표 박혜빈 — 지표·서술형 경력·학력·전문 자격 ── */}
      <section
        className="mt-24 border-t border-ink/10 pt-16 sm:mt-36 sm:pt-24"
        aria-labelledby="about-instructor"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.28em] text-sage-soft">
              INSTRUCTOR
            </p>
            <h2
              id="about-instructor"
              className="mt-3 text-[24px] font-normal leading-snug tracking-[-0.02em] text-ink sm:text-[28px]"
            >
              언요가 대표 박혜빈
            </h2>
            <p className="mt-2 text-[13px] text-ink/55">8년 차 요가 · 명상 · 싱잉볼 안내자</p>

            <div className="mt-8 space-y-5 border-t border-ink/10 pt-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between">
                  <span className="text-[12.5px] text-ink/55">{stat.label}</span>
                  <span className="text-[22px] font-medium tracking-[-0.02em] text-ink">
                    {stat.value}
                    <span className="ml-1 text-[12px] font-normal text-sage-soft">
                      {stat.unit}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p className="text-[11px] font-medium tracking-[0.24em] text-sage-soft">
              EXPERIENCE
            </p>
            <div className="mt-4 space-y-4 text-[14.5px] leading-[1.9] text-ink/70">
              {CAREER_NARRATIVE.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-ink/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium tracking-[0.24em] text-sage-soft">
                  EDUCATION
                </p>
                <ul className="mt-3 space-y-2 text-[13.5px] leading-6 text-ink/75">
                  {EDUCATION.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.24em] text-sage-soft">
                  CERTIFICATIONS
                </p>
                <ul className="mt-3 space-y-1.5 text-[13px] leading-6 text-ink/70">
                  {CERTIFICATES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 4: 함께한 기업 · 기관 ── */}
      <section
        className="mt-24 border-t border-ink/10 pt-16 sm:mt-32 sm:pt-20"
        aria-labelledby="about-clients"
      >
        <p className="text-center text-[11px] font-medium tracking-[0.28em] text-sage-soft">
          OUR CLIENTS
        </p>
        <h2
          id="about-clients"
          className="mt-3 text-center text-[22px] font-normal tracking-[-0.02em] text-ink sm:text-[26px]"
        >
          함께한 기업 · 기관
        </h2>
        <div className="mt-10">
          <div className="bg-[#FAF7F2] px-6 py-8 sm:px-12 sm:py-10">
          <img
            src={asset('images/trusted-by-color.png')}
            alt="언요가와 함께한 다수 기업·기관의 로고 벽"
            width={1364}
            height={498}
            loading="lazy"
            className="mx-auto w-full max-w-4xl"
          />
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 border-b border-sage/35 pb-1 text-[13px] tracking-[0.08em] text-sage transition-colors hover:border-sage"
          >
            출강 사례 보기
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  )
}
