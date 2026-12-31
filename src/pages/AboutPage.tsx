import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SubHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
  CUSTOM_PROGRAM,
  PROFILE_PHOTO,
  STATS,
} from '../data/site'

const SHORT_CREDENTIALS = [
  {
    title: '원광디지털대학교 요가명상학과 졸업',
    detail: '학사 학위 취득 · 요가·명상 전공 및 시니어요가 과정 이수',
  },
  {
    title: '국제공인요가지도자 (Yoga Alliance RYT 200)',
    detail: '국제 요가 얼라이언스 공식 등록 · 하타·아쉬탕가·빈야사·회복 요가 지도 자격 보유',
  },
  {
    title: '네팔 사운드 힐링 어드밴스드 과정 수료',
    detail: 'LOTUS mindful Sound Healing Advanced (Nepal) · 싱잉볼 사운드 테라피 전문 과정',
  },
] as const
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

              <div className="mt-8 space-y-4 text-[14.5px] leading-[1.9] text-ink/80">
                <p>
                  안녕하세요.
                  <br />
                  언요가(EON YOGA) 대표 박혜빈입니다.
                </p>
                <p>
                  강의를 준비할 때 제가 가장 먼저 생각하는 것은 화려한 동작이나 특별한 프로그램이
                  아니라, 오늘 이 자리에 함께할 분들의 몸과 마음입니다.
                </p>
                <p>
                  바쁜 업무와 반복되는 일상 속에서 잠시 멈춰 호흡을 고르고, 자신의 몸과 마음이
                  보내는 신호에 다시 귀 기울일 수 있는 시간을 전하고 싶었습니다.
                </p>
                <p>
                  거창한 변화보다 강의가 끝난 뒤 어깨가 조금 가벼워지고, 일상으로 돌아가는 발걸음과
                  마음이 한결 편안해지는 것. 저는 이러한 작은 회복의 경험이 건강한 일상과 지속 가능한
                  삶의 에너지를 만든다고 믿습니다.
                </p>
                <p>
                  기업과 기관, 그리고 그 안에서 하루를 살아가는 한 사람 한 사람에게 진심을 다해
                  따뜻한 쉼과 회복의 시간을 전하겠습니다.
                </p>
                <p>몸과 마음이 함께 쉬어가는 시간, 언요가가 함께하겠습니다.</p>
              </div>

              <div className="mt-9 border-t border-ink/10 pt-8">
                <SubHead>대표 학력 · 자격</SubHead>
                <ul className="mt-4 space-y-4">
                  {SHORT_CREDENTIALS.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-[11px] h-px w-2.5 shrink-0 bg-sage/55" aria-hidden />
                      <div>
                        <p className="text-[14.5px] font-medium leading-6 text-ink/90">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-5 text-ink/55">{item.detail}</p>
                      </div>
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
