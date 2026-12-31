import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { CUSTOM_PROGRAM, PROGRAM_GROUPS, PROGRAM_OUTRO } from '../data/site'
import { CONTACT, mailtoHref } from '../config/contact'

const CARD_META = [
  {
    panelBg: 'bg-[#283E30]',
    kickerColor: 'text-[#9BC0A4]',
    subLabel: '60분 · 90분 / 맞춤',
    shortDesc: '일상 속 긴장을 풀고\n편안한 움직임을 더하는 시간',
    detailTitle: '몸이 먼저 쉬어야\n마음도 가벼워지니까.',
  },
  {
    panelBg: 'bg-[#22342C]',
    kickerColor: 'text-[#A8C6B0]',
    subLabel: '60분 · 90분 / 사운드 배스',
    shortDesc: '호흡과 싱잉볼의 울림으로\n깊은 휴식을 만나는 시간',
    detailTitle: '소리와 호흡만으로\n깊이 이완되는 휴식.',
  },
  {
    panelBg: 'bg-[#353F30]',
    kickerColor: 'text-[#C2C8A5]',
    subLabel: '원데이 · 워크숍 / 키트',
    shortDesc: '향기·소리·차·손길로 채우는\n오감 참여형 힐링 클래스',
    detailTitle: '가볍게 참여하고\n오래 기억에 남는 경험.',
  },
  {
    panelBg: 'bg-[#2A3B31]',
    kickerColor: 'text-[#9CC0AA]',
    subLabel: '협업 · 리트릿 / 맞춤',
    shortDesc: '건강한 식생활과 지속가능한\n일상의 리추얼을 나누는 시간',
    detailTitle: '수업이 끝난 뒤에도\n일상에 남는 좋은 습관.',
  },
] as const

export default function ProgramsPage() {
  return (
    <div className="pb-28 pt-20 sm:pb-36 sm:pt-24">
      {/* 01–04 매거진 분할 히어로 + 하단 화이트 스트립 (모바일·PC 동일 좌우 분할) */}
      <div className="space-y-8 sm:space-y-14">
        {PROGRAM_GROUPS.map((group, index) => {
          const meta = CARD_META[index] ?? CARD_META[0]
          return (
            <article
              key={group.no}
              id={`program-${group.no}`}
              className="scroll-mt-24 overflow-hidden border-y border-ink/10 bg-[#17241C]/85 text-[#F3EFE6]"
            >
              {/* 상단: 직각 사진 + 솔리드 컬러 블록 (모바일에서도 좌우 나란히) */}
              <div className="grid grid-cols-12">
                <div className="col-span-7 xl:col-span-8">
                  <WatermarkedPhoto
                    src={group.image}
                    alt={group.imageAlt}
                    tone={group.imageTone}
                    delayMs={index * 60}
                    rounded={false}
                    className="h-full"
                    imgClassName="h-full min-h-[260px] w-full object-cover sm:min-h-[420px] lg:min-h-[500px]"
                    markClassName="h-6 sm:h-10"
                  />
                </div>

                <div
                  className={`${meta.panelBg} col-span-5 flex flex-col justify-between p-4 sm:p-10 lg:p-12 xl:col-span-4 xl:p-14`}
                >
                  <div>
                    <p className="font-display text-[8.5px] font-bold tracking-[0.14em] text-[#CBE0D0]/85 uppercase sm:text-[11.5px] sm:tracking-[0.18em]">
                      {group.en} / {group.no}
                    </p>

                    <h2 className="mt-3 font-display text-[17px] font-black leading-[1.16] tracking-[-0.04em] text-[#F3EFE6] sm:mt-8 sm:text-[38px] lg:text-[44px]">
                      {group.title}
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

              {/* 하단 다크 스트립: 좌측 핵심 문구 + 우측 불릿 리스트 (모바일·PC 동일 2단) */}
              <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-4 border-t border-[#F3EFE6]/10 px-4 py-8 sm:gap-8 sm:px-10 sm:py-16">
                <div className="col-span-5 sm:col-span-6">
                  <p
                    className={`font-display text-[8.5px] font-bold tracking-[0.16em] uppercase sm:text-[11px] sm:tracking-[0.2em] ${meta.kickerColor}`}
                  >
                    PROGRAM DETAIL
                  </p>
                  <h3 className="mt-2 whitespace-pre-line font-display text-[15px] font-extrabold leading-[1.3] tracking-[-0.03em] text-[#F3EFE6] sm:mt-3 sm:text-[32px]">
                    {meta.detailTitle}
                  </h3>
                  <p className="mt-3 hidden max-w-md text-[14px] font-normal leading-7 text-[#F3EFE6]/65 sm:block">
                    {group.description}
                  </p>
                </div>

                <ul className="col-span-7 space-y-2 sm:col-span-6 sm:space-y-4 sm:pl-12">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[11px] font-medium leading-snug text-[#F3EFE6]/88 sm:gap-3.5 sm:text-[16px] sm:leading-6"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9BC0A4] sm:h-2 sm:w-2"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>

      {/* 맞춤형 프로그램 기획 및 운영 */}
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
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
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={CONTACT.kakao.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12px] tracking-[0.14em] text-ink/70 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage"
                >
                  {CONTACT.kakao.label}
                </a>
                <a
                  href={mailtoHref('언요가 강의 및 협업 문의')}
                  className="text-[12px] tracking-[0.14em] text-sage-soft underline decoration-sage/30 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage"
                >
                  {PROGRAM_OUTRO[2]}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
