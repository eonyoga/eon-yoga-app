import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { CUSTOM_PROGRAM, PROGRAM_GROUPS, PROGRAM_OUTRO } from '../data/site'
import { CONTACT } from '../config/contact'

function DrawingLineList({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="mx-auto max-w-6xl border-t border-[#F3EFE6]/10 px-6 py-8 sm:px-12 sm:py-12"
    >
      <div className="relative pl-6 sm:pl-9">
        {/* 배경 트랙 세로선 */}
        <span
          aria-hidden
          className="absolute bottom-1 left-0 top-1 w-[1.5px] bg-[#F3EFE6]/16"
        />
        {/* 스크롤 시 위에서 아래로 일정하게 그려지는 세이지 세로선 */}
        <span
          aria-hidden
          className={`absolute bottom-1 left-0 top-1 w-[2px] origin-top bg-[#9BC0A4] transition-transform duration-[3200ms] ease-linear ${
            visible ? 'scale-y-100' : 'scale-y-0'
          }`}
        />

        <ul className="space-y-3.5 sm:space-y-5">
          {items.map((item, i) => {
            const delayMs = Math.round((i / Math.max(items.length, 1)) * 2700)
            return (
              <li
                key={item}
                style={{ transitionDelay: `${delayMs}ms` }}
                className={`text-[14px] font-medium leading-snug tracking-[-0.015em] transition-all duration-[750ms] ease-out sm:text-[17px] ${
                  visible
                    ? 'translate-y-0 text-[#F3EFE6] opacity-100'
                    : '-translate-y-1 text-[#F3EFE6] opacity-20'
                }`}
              >
                {item}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const CARD_META = [
  {
    subLabel: '60분 · 90분 / 맞춤형 구성',
    shortDesc: '요가와 필라테스, 스트레칭으로\n신체 긴장을 완화하고 건강한 움직임을 돕는 클래스',
    detailTitle: '몸의 긴장을 풀고\n건강한 움직임을 되찾는 시간.',
  },
  {
    subLabel: '60분 · 90분 / 맞춤형 구성',
    shortDesc: '호흡과 명상, 싱잉볼을 활용해\n긴장을 완화하고 심신의 휴식을 돕는 클래스',
    detailTitle: '바쁜 일상에서 잠시 벗어나\n몸과 마음을 쉬어가는 시간.',
  },
  {
    subLabel: '원데이 클래스 · 단체 워크숍 / 체험 키트 제공 가능',
    shortDesc: '향기, 차, 소리, 미술 등 다양한 활동을\n직접 체험하는 참여형 웰니스 클래스',
    detailTitle: '직접 만들고, 느끼고, 경험하며\n일상에 새로운 즐거움을 더하는 시간.',
  },
  {
    subLabel: '단체 워크숍 · 맞춤형 구성 / 협업 · 리트릿',
    shortDesc: '건강한 식생활과 친환경 만들기 활동으로\n지속가능한 생활습관을 경험하는 클래스',
    detailTitle: '건강한 선택이\n일상의 작은 습관으로 이어지는 시간.',
  },
] as const

export default function ProgramsPage() {
  return (
    <div className="bg-[#1D2D23] pb-28 pt-20 sm:pb-36 sm:pt-24">
      {/* 01–04 원톤 매거진 분할 레이아웃 */}
      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {PROGRAM_GROUPS.map((group, index) => {
          const meta = CARD_META[index] ?? CARD_META[0]
          return (
            <article
              key={group.no}
              id={`program-${group.no}`}
              className="scroll-mt-24 overflow-hidden bg-[#1D2D23] text-[#F3EFE6]"
            >
              {/* 상단: 직각 사진(5) + 원톤 텍스트 블록(5) */}
              <div className="grid grid-cols-2 items-stretch">
                <div className="relative col-span-1 aspect-square w-full overflow-hidden sm:aspect-[4/3]">
                  <WatermarkedPhoto
                    src={group.image}
                    alt={group.imageAlt}
                    tone={group.imageTone}
                    delayMs={index * 60}
                    rounded={false}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                    markClassName="h-6 sm:h-10"
                  />
                </div>

                <div className="col-span-1 flex flex-col justify-between bg-[#1D2D23] p-4 sm:p-10 lg:p-12 xl:p-14">
                  <div>
                    <p className="font-display text-[8.5px] font-bold tracking-[0.14em] text-[#CBE0D0]/85 uppercase sm:text-[11.5px] sm:tracking-[0.18em]">
                      {group.en}
                    </p>

                    <h2 className="mt-3 font-display text-[17px] font-black leading-[1.16] tracking-[-0.04em] text-[#F3EFE6] sm:mt-8 sm:text-[38px] lg:text-[44px]">
                      {group.title.replace(/\s*프로그램$/, '')}
                    </h2>

                    <p className="mt-2.5 whitespace-pre-line text-[10.5px] font-normal leading-[1.5] text-[#F3EFE6]/75 sm:mt-6 sm:text-[15px] sm:leading-7">
                      {meta.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#F3EFE6]/18 pt-3 sm:mt-10 sm:pt-6">
                    <p className="font-display text-[11px] font-extrabold tracking-[-0.02em] text-[#F3EFE6] sm:text-[19px]">
                      {meta.subLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-4">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center bg-[#F3EFE6] px-3 py-2 text-[10.5px] font-semibold tracking-[0.02em] text-[#1D2D23] transition-colors hover:bg-[#CBE0D0] sm:px-7 sm:py-3.5 sm:text-[13px] sm:tracking-[0.04em]"
                      >
                        문의하기
                      </Link>
                      <Link
                        to="/cases"
                        className="hidden text-[12.5px] font-medium text-[#F3EFE6]/70 underline decoration-[#F3EFE6]/30 underline-offset-4 transition-colors hover:text-[#F3EFE6] sm:inline"
                      >
                        출강 사례 보기
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* 하단 원톤 스트립: 06 스크롤 드로잉 라인 */}
              <DrawingLineList items={group.items} />
            </article>
          )
        })}
      </div>

      {/* 맞춤형 안내 한 줄 */}
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <p className="mt-10 text-center text-[13.5px] leading-7 text-ink/70 sm:text-[14.5px]">
          프로그램은 기업 및 기관의 운영 목적, 참여 인원, 공간과 일정에 따라 맞춤형으로 구성할 수 있습니다.
        </p>

        {/* 맞춤형 프로그램 기획 및 운영 */}
        <section
          aria-labelledby="custom-program"
          className="mt-16 border-t border-ink/20 pt-14 sm:mt-24 sm:pt-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2
                id="custom-program"
                className="font-display text-[28px] font-extrabold leading-[1.2] tracking-[-0.03em] text-ink sm:text-[40px]"
              >
                {CUSTOM_PROGRAM.title}
              </h2>
            </div>
            <p className="text-[14.5px] leading-7 text-ink/70 lg:col-span-6">
              {CUSTOM_PROGRAM.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 md:grid-cols-2">
            <div className="bg-cream/85 p-7 sm:p-10">
              <h3 className="font-display text-[12px] font-bold tracking-[0.2em] text-sage uppercase">
                {CUSTOM_PROGRAM.fields.label}
              </h3>
              <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
                {CUSTOM_PROGRAM.fields.items.map((item) => (
                  <li key={item} className="py-3.5 text-[14.5px] leading-relaxed text-ink/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cream/85 p-7 sm:p-10">
              <h3 className="font-display text-[12px] font-bold tracking-[0.2em] text-sage uppercase">
                {CUSTOM_PROGRAM.formats.label}
              </h3>
              <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
                {CUSTOM_PROGRAM.formats.items.map((item) => (
                  <li key={item} className="py-3.5 text-[14.5px] leading-relaxed text-ink/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 마무리 CTA */}
        <section
          aria-labelledby="outro-heading"
          className="mt-20 border-t border-ink/20 pt-16 sm:mt-24 sm:pt-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2
                id="outro-heading"
                className="font-display text-[28px] font-extrabold leading-[1.28] tracking-[-0.03em] text-ink sm:text-[42px]"
              >
                {PROGRAM_OUTRO[0]}
              </h2>
              <p className="mt-4 text-[14.5px] leading-7 text-ink/65">{PROGRAM_OUTRO[1]}</p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 bg-sage px-7 py-4 text-[13px] font-semibold tracking-[0.14em] text-cream transition-colors hover:bg-sage-deep sm:w-auto"
              >
                강의 및 협업 문의
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={CONTACT.kakao.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-sage/60 px-7 py-4 text-[13px] font-semibold tracking-[0.14em] text-ink transition-colors hover:border-sage hover:text-sage sm:w-auto"
              >
                {CONTACT.kakao.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
