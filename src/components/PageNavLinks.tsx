import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const PAGE_LINKS = [
  { to: '/about', en: 'ABOUT', ko: '언요가 소개' },
  { to: '/programs', en: 'PROGRAMS', ko: '프로그램' },
  { to: '/cases', en: 'CASES', ko: '출강 사례' },
  { to: '/process', en: 'PROCESS', ko: '진행 방식 · 절차' },
  { to: '/faq', en: 'FAQ', ko: '자주 묻는 질문' },
] as const

export default function PageNavLinks({ currentPath }: { currentPath: string }) {
  const links = PAGE_LINKS.filter((item) => item.to !== currentPath)

  return (
    <section aria-label="다른 페이지 둘러보기" className="border-t border-ink/10">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-16">
        <div className="border-t border-ink/10">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-center justify-between gap-6 border-b border-ink/10 py-6 transition-colors hover:bg-cream-soft/60 sm:py-7 sm:pl-2 sm:pr-2"
            >
              <span className="flex flex-wrap items-baseline gap-x-2.5 text-[20px] leading-snug text-ink transition-colors group-hover:text-sage sm:text-[26px]">
                <span className="font-display font-black tracking-[-0.04em]">{item.en}</span>
                <span className="font-normal text-sage/70" aria-hidden>
                  ·
                </span>
                <span className="text-[18px] font-bold tracking-[-0.02em] sm:text-[23px]">
                  {item.ko}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] tracking-[0.1em] text-sage">
                <span className="hidden sm:inline">자세히 보기</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
