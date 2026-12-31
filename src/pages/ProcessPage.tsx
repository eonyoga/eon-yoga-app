import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SubHead } from '../components/ui'
import { FORMATS, STEPS } from '../data/site'

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-10 sm:pb-32 sm:pt-36">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
        {/* TIME · SPACE · DRESS · AUDIENCE */}
        <section aria-label="진행 안내">
          <ul className="space-y-6">
            {FORMATS.map((item, idx) => (
              <li
                key={item.en}
                className={idx === 0 ? 'pt-0' : 'border-t border-ink/10 pt-6'}
              >
                <p className="flex flex-wrap items-baseline gap-2.5 text-ink">
                  <span className="font-display text-[22px] font-black tracking-[-0.03em] text-ink sm:text-[26px]">
                    {item.en}
                  </span>
                  <span className="text-[13.5px] font-medium text-sage-soft">
                    {item.label}
                  </span>
                </p>
                <p className="mt-2 text-[14px] leading-7 text-ink/65">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* STEPS — 애니메이션 타임라인 */}
        <section aria-labelledby="process-heading">
          <SubHead>STEPS</SubHead>
          <h2
            id="process-heading"
            className="mt-3 text-[24px] font-extrabold tracking-[-0.025em] text-ink sm:text-[28px]"
          >
            출강 진행 절차
          </h2>
          <p className="mt-2.5 max-w-md text-[14px] leading-7 text-ink/60">
            문의부터 결과 정리까지, 네 단계로 함께합니다.
          </p>

          <div className="relative mt-10 pl-12 sm:pl-14">
            {/* 위에서 아래로 그려지는 타임라인 세로선 */}
            <div
              className="eon-timeline-line absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-sage via-sage/55 to-sage/15 sm:left-[17px]"
              aria-hidden
            />

            <ol className="space-y-10">
              {STEPS.map((step, idx) => (
                <li
                  key={step.no}
                  className="eon-timeline-step relative"
                  style={{ animationDelay: `${180 + idx * 180}ms` }}
                >
                  {/* 단계별 원형 노드 */}
                  <span
                    className="eon-timeline-node absolute -left-12 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-sage/80 bg-[#1D2D23] font-display text-[11px] font-extrabold tracking-[0.02em] text-sage sm:-left-14 sm:h-9 sm:w-9 sm:text-[12px]"
                    style={{ animationDelay: `${140 + idx * 180}ms` }}
                    aria-hidden
                  >
                    {step.no}
                  </span>

                  <div className="border-b border-ink/10 pb-8 last:border-b-0">
                    <h3 className="text-[17px] font-bold tracking-[-0.02em] text-ink sm:text-[18px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-7 text-ink/68">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
        <p className="text-[15px] leading-7 text-ink/70">
          일정과 인원, 원하시는 구성을 알려 주시면 맞춤 계획서와 견적을 안내드립니다.
        </p>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-2 border border-sage bg-sage px-6 py-3 text-[13px] font-semibold tracking-[0.06em] text-cream transition-colors hover:bg-sage/90"
        >
          강의 및 협업 문의
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </div>
  )
}
