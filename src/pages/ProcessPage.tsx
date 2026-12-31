import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, SubHead } from '../components/ui'
import { FORMATS, STEPS } from '../data/site'

export default function ProcessPage() {
  return (
    <>
      <PageIntro
        no="04"
        en="PROCESS"
        title="진행 방식 · 절차"
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <section aria-labelledby="format-heading">
            <h2
              id="format-heading"
              className="text-[24px] font-medium tracking-[-0.02em] text-ink sm:text-[28px]"
            >
              진행 방식 · 공간 안내
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-7 text-ink/60">
              매트도, 요가복도 없이 지금 있는 공간에서 편하게 시작합니다.
            </p>
            <ul className="mt-8 space-y-6">
              {FORMATS.map((item) => (
                <li key={item.en} className="border-t border-ink/10 pt-6">
                  <p className="flex flex-wrap items-baseline gap-2.5 text-ink">
                    <span className="font-display text-[20px] font-black tracking-[-0.03em] text-ink sm:text-[24px]">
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

          <section aria-labelledby="process-heading">
            <SubHead>STEPS</SubHead>
            <h2
              id="process-heading"
              className="mt-3 text-[24px] font-medium tracking-[-0.02em] text-ink sm:text-[28px]"
            >
              출강 진행 절차
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-7 text-ink/60">
              문의부터 결과 정리까지, 네 단계로 함께합니다.
            </p>
            <ol className="mt-8 space-y-6">
              {STEPS.map((step) => (
                <li key={step.no} className="flex gap-5 border-t border-ink/10 pt-6">
                  <span
                    className="w-10 shrink-0 text-[28px] font-light leading-none tracking-[-0.04em] text-sage/40"
                    aria-hidden
                  >
                    {step.no}
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-medium text-ink">{step.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-7 text-ink/65">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
          <p className="text-[15px] leading-7 text-ink/70">
            일정과 인원, 원하시는 구성을 알려 주시면 맞춤 계획서와 견적을 안내드립니다.
          </p>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 border border-sage bg-sage px-6 py-3 text-[13px] tracking-[0.06em] text-cream transition-colors hover:bg-sage/90"
          >
            강의 및 협업 문의
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </>
  )
}
