import { SubHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import {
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

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-10 sm:pb-32 sm:pt-24">
        {/* 02. WHO LEADS */}
        <section aria-labelledby="about-instructor">
          <div id="about-instructor" />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="-mx-5 lg:col-span-4 lg:mx-0">
              <WatermarkedPhoto
                src={PROFILE_PHOTO.src}
                alt={PROFILE_PHOTO.alt}
                tone={PROFILE_PHOTO.tone}
                watermark={false}
                width={720}
                height={969}
                className="w-full"
                imgClassName="w-full object-cover object-top"
                overlay={
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end bg-gradient-to-t from-[#1D2D23]/55 via-[#1D2D23]/12 to-transparent pb-3.5 pr-4 pt-10 sm:pb-4 sm:pr-5">
                    <img
                      src={asset('images/eon-wellness-logo-green-grad.png')}
                      alt="EON YOGA WELLNESS STUDIO"
                      className="h-auto w-20 select-none drop-shadow-[0_1px_6px_rgba(0,0,0,0.28)] sm:w-24"
                    />
                  </div>
                }
              />
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-6 border-y border-ink/10 py-6">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[28px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[36px]">
                      {stat.value}
                      <span className="ml-1 text-[13px] font-normal text-sage-soft sm:text-[15px]">
                        {stat.unit}
                      </span>
                    </p>
                    <p className="mt-2.5 text-[11.5px] leading-4 text-ink/50">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9 space-y-4 font-serif text-[13.5px] leading-[2] tracking-[0.005em] text-ink/88 sm:text-[14.5px]">
                <p>
                  안녕하세요.
                  <br />
                  언요가(EON YOGA) 대표 박혜빈입니다.
                </p>
                <p>
                  화려한 동작보다, 오늘 이 자리에 함께할 분들의 몸과 마음에 먼저 귀 기울입니다.
                  바쁜 일상 속에서 잠시 멈춰 숨을 고르는 작은 회복의 경험이 건강한 내일을 만든다고
                  믿습니다.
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

        {/* 01. WHERE WE TAUGHT */}
        <section className="mt-20 sm:mt-24" aria-labelledby="about-clients">
          <div className="border-t border-ink/10 pt-8 text-center">
            <h2
              id="about-clients"
              className="font-display text-[12px] font-semibold tracking-[0.28em] text-sage-light sm:text-[13px]"
            >
              WITH EON YOGA
            </h2>
          </div>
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
