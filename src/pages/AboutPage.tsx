import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, SubHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
  CAREER_BEFORE,
  CAREER_NOW,
  CERTIFICATES,
  CUSTOM_PROGRAM,
  EDUCATION,
  PROFILE_PHOTO,
  STATS,
  TRUSTED_BY_SUMMARY,
} from '../data/site'
import { asset } from '../lib/paths'

function BlockHead({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="border-t border-ink/10 pt-8">
      <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">{label}</p>
      <h2
        id={id}
        className="mt-3 text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[36px]"
      >
        {title}
      </h2>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        no="01"
        en="ABOUT"
        title="언요가 소개"
        lead="몸과 마음이 함께 숨을 고르는 시간을 만드는 웰니스 스튜디오입니다. 세 가지 질문으로 언요가를 소개합니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-10 sm:pb-32 sm:pt-20">
        {/* 01. 어디에서 강의했는가? */}
        <section aria-labelledby="about-clients">
          <BlockHead id="about-clients" label="OUR CLIENTS" title="어디에서 강의했는가?" />
          <div className="mt-10 sm:mt-12">
            <img
              src={asset('images/trusted-by.png')}
              alt="언요가와 함께한 기업·기관 20곳의 로고 벽"
              width={1364}
              height={498}
              loading="lazy"
              className="mx-auto w-full max-w-4xl mix-blend-multiply"
            />
          </div>
          <p className="mt-6 max-w-2xl text-[14px] leading-7 text-ink/60">{TRUSTED_BY_SUMMARY}</p>
        </section>

        {/* 02. 누가 진행하는가? */}
        <section className="mt-20 sm:mt-24" aria-labelledby="about-instructor">
          <BlockHead id="about-instructor" label="INSTRUCTOR" title="누가 진행하는가?" />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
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
              <h3 className="text-[24px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[28px]">
                언요가(EON YOGA) 대표 박혜빈
              </h3>
              <p className="mt-2 text-[12.5px] tracking-[0.1em] text-sage-soft">
                7년 차 요가 · 명상 · 싱잉볼 안내자
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-ink/10 py-6">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[26px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[34px]">
                      {stat.value}
                      <span className="ml-1 text-[13px] font-normal text-sage-soft sm:text-[15px]">
                        {stat.unit}
                      </span>
                    </p>
                    <p className="mt-2.5 text-[11.5px] leading-4 text-ink/50">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <SubHead>학력</SubHead>
                <ul className="mt-3 space-y-2">
                  {EDUCATION.map((item) => (
                    <li key={item} className="flex gap-3 text-[14px] leading-6 text-ink/80">
                      <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage/45" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <SubHead>전문 자격</SubHead>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {CERTIFICATES.map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-6 text-ink/80">
                      <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage/45" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <SubHead>강의 경력</SubHead>
                <div className="mt-3 space-y-4">
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.16em] text-sage">현</p>
                    <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {CAREER_NOW.map((career) => (
                        <li
                          key={career.name}
                          className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-6 text-ink/80"
                        >
                          <span>{career.name}</span>
                          <span className="text-[11.5px] text-sage-soft">{career.period}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.16em] text-ink/45">전</p>
                    <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {CAREER_BEFORE.map((career) => (
                        <li key={career} className="flex gap-3 text-[13.5px] leading-6 text-ink/80">
                          <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage/30" aria-hidden />
                          {career}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03. 어떻게 운영하는가? */}
        <section className="mt-20 sm:mt-24" aria-labelledby="about-how">
          <BlockHead id="about-how" label="HOW WE WORK" title="어떻게 운영하는가?" />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-[20px] font-medium tracking-[-0.01em] text-ink sm:text-[24px]">
                맞춤형 기획
              </h3>
              <p className="mt-3 text-[14.5px] leading-7 text-ink/65">
                기업 임직원 복지부터 조직문화·팀빌딩, 기업 행사·브랜드 협업, 공공기관·지역사회
                프로그램까지 — 운영 목적과 참여 대상, 공간과 인원에 따라 프로그램을 맞춤 구성합니다.
                원데이 클래스부터 정기 출강, 다회차 교육, 사내 웰니스 데이, 반일·종일 프로그램까지
                운영 형태도 자유롭게 조합할 수 있습니다.
              </p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-[11px] tracking-[0.24em] text-sage-soft">
                    {CUSTOM_PROGRAM.fields.label}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CUSTOM_PROGRAM.fields.items.map((item) => (
                      <span
                        key={item}
                        className="border border-ink/15 px-2.5 py-1 text-[12px] leading-5 text-ink/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.24em] text-sage-soft">
                    {CUSTOM_PROGRAM.formats.label}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CUSTOM_PROGRAM.formats.items.map((item) => (
                      <span
                        key={item}
                        className="border border-ink/15 px-2.5 py-1 text-[12px] leading-5 text-ink/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/cases"
                className="mt-8 inline-flex items-center gap-2 border-b border-sage/30 pb-1 text-[13px] tracking-[0.08em] text-sage transition-colors hover:border-sage"
              >
                출강 사례 · 현장 기록 보기
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full border border-dashed border-ink/20 p-6 sm:p-7">
                <p className="text-[11px] tracking-[0.24em] text-sage-soft">REVIEW</p>
                <h3 className="mt-3 text-[18px] font-medium text-ink sm:text-[20px]">참여자 후기</h3>
                <p className="mt-3 text-[13.5px] leading-7 text-ink/55">
                  참여자 후기 추가 예정입니다. 실제 수업 후기가 모이면 이곳에 바로 담아드립니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
