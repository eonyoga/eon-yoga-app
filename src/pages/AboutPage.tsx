import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SubHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
  CERTIFICATES,
  CUSTOM_PROGRAM,
  EDUCATION,
  PROFILE_PHOTO,
  STATS,
} from '../data/site'
import { asset } from '../lib/paths'

function BlockHead({ id, title }: { id: string; title: string }) {
  return (
    <div className="border-t border-ink/10 pt-8">
      <h2
        id={id}
        className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[36px]"
      >
        {title}
      </h2>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-10 sm:pb-32 sm:pt-36">
        <div className="mb-10 flex items-center">
          <img
            src={asset('images/eon-watermark-ivory.png')}
            alt="EON YOGA"
            className="h-12 w-auto object-contain sm:h-16"
          />
        </div>

        {/* 02. WHO LEADS */}
        <section aria-labelledby="about-instructor">
          <div className="border-t border-ink/10 pt-8" id="about-instructor" />
          <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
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
                8년 차 요가 · 명상 · 싱잉볼 안내자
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

              <div className="mt-8 space-y-3.5 text-[14.5px] leading-[1.9] text-ink/80">
                <p>
                  안녕하세요, 언요가 대표 박혜빈입니다.
                </p>
                <p>
                  수업을 열 때 가장 먼저 생각하는 건 화려한 동작이 아니라,
                  오늘 이 자리에 앉은 분들이 얼마나 지쳐 있는지입니다.
                  바쁜 일상 속에서 잠시라도 호흡을 고르고,
                  내 몸과 마음의 신호에 다시 귀를 기울일 수 있는 시간을 만들고 싶었습니다.
                </p>
                <p>
                  거창한 변화보다 수업이 끝난 뒤 어깨가 조금 가벼워지고,
                  집으로 돌아가는 길의 숨이 한결 편안해지는 것.
                  저는 그 작은 회복이 결국 오래 지속되는 힘이 된다고 믿습니다.
                  매트 위에서 만나는 한 사람 한 사람의 하루에,
                  진심을 다해 따뜻한 쉼을 건네겠습니다.
                </p>
              </div>

              <div className="mt-9 border-t border-ink/10 pt-8">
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
            </div>
          </div>
        </section>

        {/* 03. HOW WE OPERATE */}
        <section className="mt-20 sm:mt-24" aria-labelledby="about-how">
          <BlockHead id="about-how" title="HOW WE WORK" />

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
              <div className="h-full border border-ink/15 bg-cream-soft/45 p-6 sm:p-7">
                <h3 className="text-[18px] font-medium text-ink sm:text-[20px]">참여자 후기</h3>
                <ul className="mt-5 space-y-4">
                  {[
                    '90분 동안 온전히 나를 바라볼 수 있었던 시간이었습니다. 프로그램의 취지에 정말 잘 맞는 경험이었어요.',
                    '회사 일과 인간관계로 지쳐 있었는데, 몸과 마음이 모두 회복되는 시간이었습니다. 오래 기억에 남을 프로그램이었어요.',
                    '퇴근 후 이런 프로그램에 참여할 수 있어 정말 감사했습니다. 처음인데도 깊이 이완되었고, 다음에도 꼭 다시 참여하고 싶습니다.',
                    '싱잉볼의 울림 덕분에 몸이 편안해지고 머릿속까지 맑아지는 느낌이었습니다. 바쁜 일상 속에서 나를 돌볼 수 있었던 소중한 시간이었습니다.',
                  ].map((quote, idx) => (
                    <li
                      key={idx}
                      className="border-l border-sage/45 pl-3.5 text-[13.5px] leading-7 text-ink/80"
                    >
                      “{quote}”
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 01. WHERE WE TAUGHT */}
        <section className="mt-20 sm:mt-24" aria-labelledby="about-clients">
          <BlockHead id="about-clients" title="OUR CLIENTS" />
          <div className="mt-10 sm:mt-12">
            <img
              src={asset('images/trusted-by-color-cutout-perfect.png')}
              alt="언요가와 함께한 다수 기업·기관의 로고 벽"
              width={1502}
              height={704}
              loading="lazy"
              className="mx-auto w-full max-w-4xl"
            />
          </div>
        </section>
      </div>
    </>
  )
}
