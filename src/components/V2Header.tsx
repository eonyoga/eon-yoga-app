import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const SECTIONS = [
  { id: 'about', label: '언요가 소개' },
  { id: 'programs', label: '프로그램' },
  { id: 'cases', label: '출강 사례' },
  { id: 'faq', label: '자주 묻는 질문' },
  { id: 'contact', label: '문의' },
] as const

/** B안(Time To 무드) 상단 내비게이션 — 얇은 세로선(|)으로 구획된 미니멀 바 */
export default function V2Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'border-white/10 bg-[#141715]/95 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="border-l border-white/60 pl-3 text-left text-[13px] tracking-[0.18em] text-white"
          aria-label="언요가 B안 맨 위로"
        >
          EON YOGA
        </button>

        <nav className="hidden items-center md:flex" aria-label="B안 섹션">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => go(section.id)}
              className="border-l border-white/25 px-4 text-[12.5px] tracking-[0.04em] text-white/80 transition-colors hover:text-white last:pr-0"
            >
              {section.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-1 p-2 text-white md:hidden"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="v2-mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="v2-mobile-menu" className="border-t border-white/10 bg-[#141715] md:hidden">
          <nav className="flex flex-col px-5 py-3" aria-label="B안 모바일 섹션">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => go(section.id)}
                className="border-b border-white/10 border-l border-l-white/25 py-3.5 pl-4 text-left text-[14px] tracking-wide text-white/85 last:border-b-0"
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
