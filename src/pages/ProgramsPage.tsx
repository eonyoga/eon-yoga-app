import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { CUSTOM_PROGRAM, PROGRAM_GROUPS, PROGRAM_OUTRO } from '../data/site'
import { CONTACT, mailtoHref } from '../config/contact'

const CARD_META = [
  {
    panelBg: 'bg-[#DCE4D8]',
    kickerColor: 'text-[#3F5E47]',
    subLabel: '60분 · 90분 / 맞춤 구성',
    shortDesc: '일상 속 긴장을 풀고\n편안한 움직임을 더하는 시간',
    detailTitle: '몸이 먼저 쉬어야\n마음도 가벼워지니까.',
  },
  {
    panelBg: 'bg-[#EDE6D8]',
    kickerColor: 'text-[#6A5A42]',
    subLabel: '60분 · 90분 / 사운드 배스',
    shortDesc: '호흡과 싱잉볼의 울림으로\n깊은 휴식을 만나는 시간',
    detailTitle: '소리와 호흡만으로\n깊이 이완되는 휴식.',
  },
  {
    panelBg: 'bg-[#E8CBB8]',
    kickerColor: 'text-[#8C5237]',
    subLabel: '원데이 · 워크숍 / 키트 포함 가능',
    shortDesc: '향기·소리·차·손길로 채우는\n오감 참여형 힐링 클래스',
    detailTitle: '가볍게 참여하고\n오래 기억에 남는 경험.',
  },
  {
    panelBg: 'bg-[#CFD8C9]',
    kickerColor: 'text-[#3E5840]',
    subLabel: '브랜드 협업 · 리트릿 / 맞춤 기획',
    shortDesc: '건강한 식생활과 지속가능한\n일상의 리추얼을 나누는 시간',
    detailTitle: '수업이 끝난 뒤에도\n일상에 남는 좋은 습관.',
  },
] as const

export default function ProgramsPage() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="pb-28 pt-24 sm:pb-36 sm:pt-28">
      {/* 4대 프로그램 퀵 네비게이션 */}
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-10 sm:pb-10">
        <nav
          aria-label="프로그램 분야 바로가기"
          className="grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-4"
        >
          {PROGRAM_GROUPS.map((group) => (
            <button
              key={group.no}
              type="button"
              onClick={() => scrollTo(`program-${group.no}`)}
              className="group flex flex-col items-start justify-between bg-cream/90 px-4 py-4 text-left transition-colors hover:bg-cream-soft sm:px-5 sm:py-5"
            >
              <span className="font-display text-[11px] font-bold tracking-[0.2em] text-sage-soft">
                {group.no}
              </span>
              <span className="mt-2.5 text-[13px] font-semibold leading-snug text-ink group-hover:text-sage sm:text-[14px]">
                {group.title}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* 01–04 매거진 분할 히어로 + 하단 화이트 스트립 */}
      <div className="space-y-12 sm:space-y-16">
        {PROGRAM_GROUPS.map((group, index) => {
          const meta = CARD_META[index] ?? CARD_META[0]
          return (
            <article
              key={group.no}
              id={`program-${group.no}`}
              className="scroll-mt-24 overflow-hidden bg-[#FBF9F5] text-[#1D2D23]"
            >
              {/* 상단: 직각 사진 + 솔리드 컬러 블록 (갭 없이 밀착) */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 xl:col-span-8">
                  <WatermarkedPhoto
                    src={group.image}
                    alt={group.imageAlt}
                    tone={group.imageTone}
                    delayMs={index * 60}
                    rounded={false}
                    className="h-full"
                    imgClassName="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[500px]"
                    markClassName="h-8 sm:h-10"
                  />
                </div>

                <div
                  className={`${meta.panelBg} flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 lg:p-12 xl:col-span-4 xl:p-14`}
                >
                  <div>
                    <p className="font-display text-[11.5px] font-bold tracking-[0.18em] text-[#1D2D23]/75 uppercase">
                      {group.en} / {group.no}
                    </p>

                    <h2 className="mt-8 font-display text-[36px] font-black leading-[1.12] tracking-[-0.04em] text-[#1D2D23] sm:text-[44px]">
                      {group.title}
                    </h2>

                    <p className="mt-6 whitespace-pre-line text-[15px] font-normal leading-7 text-[#1D2D23]/75">
                      {meta.shortDesc}
                    </p>
                  </div>

                  <div className="mt-10 border-t border-[#1D2D23]/20 pt-6">
                    <p className="font-display text-[18px] font-extrabold tracking-[-0.02em] text-[#1D2D23] sm:text-[20px]">
                      {meta.subLabel}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        to="/contact"
                        className="inline-flex items-center justify-center bg-[#141715] px-7 py-3.5 text-[13px] font-semibold tracking-[0.04em] text-[#FBF9F5] transition-colors hover:bg-[#1D2D23]/85"
                      >
                        프로그램 문의하기
                      </Link>
                      <Link
                        to="/cases"
                        className="text-[12.5px] font-medium text-[#1D2D23]/70 underline decoration-[#1D2D23]/30 underline-offset-4 transition-colors hover:text-[#1D2D23]"
                      >
                        출강 사례 보기
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* 하단 화이트 스트립: 좌측 핵심 문구 + 우측 불릿 리스트 */}
              <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p
                    className={`font-display text-[11px] font-bold tracking-[0.2em] uppercase ${meta.kickerColor}`}
                  >
                    PROGRAM DETAIL
                  </p>
                  <h3 className="mt-3 whitespace-pre-line font-display text-[26px] font-extrabold leading-[1.28] tracking-[-0.03em] text-[#141715] sm:text-[34px]">
                    {meta.detailTitle}
                  </h3>
                  <p className="mt-4 max-w-md text-[14px] font-normal leading-7 text-[#1D2D23]/65">
                    {group.description}
                  </p>
                </div>

                <ul className="space-y-4 lg:col-span-6 lg:pl-12">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3.5 text-[15px] font-medium leading-6 text-[#1D2D23] sm:text-[16px]"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#141715]"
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
          className="mt-20 border-t border-ink/20 pt-16 sm:mt-24 sm:pt-20"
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
