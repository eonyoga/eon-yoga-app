import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { CONTACT_EMAIL, NAV } from '../data/site'

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  const handleNav = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-sage/15 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-start text-left leading-none"
          aria-label="언요가 홈페이지 맨 위로"
        >
          <span className="font-serif text-[19px] tracking-[0.22em] text-sage">EON YOGA</span>
          <span className="mt-1 text-[8.5px] tracking-[0.34em] text-sage-soft">WELLNESS STUDIO</span>
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="주요 섹션">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-[13px] tracking-wide text-sage-ink/80 transition-colors hover:text-sage"
            >
              {item.label}
            </button>
          ))}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 bg-sage px-4 py-2.5 text-[12px] tracking-[0.14em] text-cream transition-colors hover:bg-sage-deep"
          >
            문의하기
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-1 p-2 text-sage md:hidden"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-sage/15 bg-cream md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-3" aria-label="모바일 메뉴">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="border-b border-sage/10 py-3.5 text-left text-[14px] tracking-wide text-sage-ink/85"
              >
                {item.label}
              </button>
            ))}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-sage px-5 py-3.5 text-[13px] tracking-[0.14em] text-cream"
            >
              출강 문의하기
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
