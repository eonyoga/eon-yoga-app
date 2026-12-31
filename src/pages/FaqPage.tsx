import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus } from 'lucide-react'
import { PageIntro } from '../components/ui'
import { FAQS, FAQ_CATEGORIES, type FaqCategory } from '../data/faq'

type Filter = '전체' | FaqCategory

const FILTERS: Filter[] = ['전체', ...FAQ_CATEGORIES]

export default function FaqPage() {
  const [filter, setFilter] = useState<Filter>('전체')
  const items = filter === '전체' ? FAQS : FAQS.filter((faq) => faq.category === filter)

  const countOf = (f: Filter) =>
    f === '전체' ? FAQS.length : FAQS.filter((faq) => faq.category === f).length

  return (
    <>
      <PageIntro
        no="04"
        en="FAQ"
        title={
          <span className="font-display font-black tracking-[-0.05em]">FAQ</span>
        }
      >
        <p className="mt-3 text-[12.5px] leading-6 text-ink/55">
          추가 문의 사항은 편하게 연락해 주세요.
        </p>
      </PageIntro>

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16">
        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="질문 카테고리">
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`border px-3.5 py-2 text-[12.5px] tracking-[0.04em] transition-colors ${
                  active
                    ? 'border-sage bg-sage text-cream'
                    : 'border-ink/15 text-ink/65 hover:border-sage/50 hover:text-sage'
                }`}
              >
                {f}
                <span className={`ml-1.5 text-[11px] ${active ? 'text-cream/70' : 'text-sage-soft'}`}>
                  {countOf(f)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 border-t border-ink/10">
          {items.map((faq) => (
            <details key={faq.id} className="group border-b border-ink/10">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
                <span className="flex gap-4">
                  <span
                    className="pt-0.5 text-[12px] tracking-[0.16em] text-sage-soft"
                    aria-hidden
                  >
                    Q
                  </span>
                  <span>
                    <span className="block text-[10.5px] tracking-[0.16em] text-sage-soft">
                      {faq.category}
                    </span>
                    <span className="mt-1.5 block text-[16.5px] font-medium leading-relaxed text-ink sm:text-[18px]">
                      {faq.q}
                    </span>
                  </span>
                </span>
                <Plus
                  className="mt-1.5 h-4 w-4 shrink-0 text-sage-soft transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="pb-7 pl-8 pr-2 text-[14px] leading-8 text-ink/65 sm:pl-9">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 border border-ink/10 bg-cream-soft/60 p-6 sm:p-7">
          <p className="text-[14px] leading-7 text-ink/70">
            찾으시는 답이 없다면 편하게 문의해 주세요. 일정과 인원, 원하시는 방향을 알려 주시면 맞춤
            구성을 정리해 안내드립니다.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 border-b border-sage/30 pb-1 text-[13px] tracking-[0.08em] text-sage transition-colors hover:border-sage"
          >
            강의 및 협업 문의하기
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </>
  )
}
