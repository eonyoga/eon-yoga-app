import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/about', label: '언요가 소개' },
  { to: '/programs', label: '기업·기관 프로그램' },
  { to: '/process', label: '진행 방식 · 절차' },
  { to: '/cases', label: '출강 사례' },
  { to: '/faq', label: '자주 묻는 질문' },
  { to: '/contact', label: '강의 및 협업 문의' },
] as const

/**
 * 최종 하이브리드 헤더 — B안의 얇은 세로선(|)으로 구획된 미니멀 바를
 * A안의 밝은 크림 배경에 얹었습니다.
 * Main 탭에서는 히어로 위에 투명하게 떠 있다가, 스크롤하면 크림 반투명으로 바뀝니다.
 */
export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  const isMain = pathname === '/'
  const solid = !isMain || scrolled

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        solid
          ? 'border-ink/10 bg-cream/90 text-ink backdrop-blur-md'
          : 'border-transparent bg-transparent text-cream'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-10">
        <Link
          to="/"
          className={`shrink-0 border-l pl-3 text-[13px] font-medium tracking-[0.2em] transition-colors ${
            solid ? 'border-sage text-ink hover:text-sage' : 'border-cream/70 text-cream'
          }`}
          aria-label="언요가 홈으로 이동"
        >
          EON YOGA
        </Link>

        <nav className="hidden items-center md:flex" aria-label="주요 탭">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap border-l px-4 text-[12.5px] tracking-[0.04em] transition-colors last:pr-0 ${
                  solid ? 'border-ink/15' : 'border-cream/30'
                } ${
                  isActive
                    ? solid
                      ? 'font-medium text-sage'
                      : 'font-medium text-cream'
                    : solid
                      ? 'text-ink/65 hover:text-sage'
                      : 'text-cream/75 hover:text-cream'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`-mr-1 p-2 md:hidden ${solid ? 'text-ink' : 'text-cream'}`}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-cream md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2" aria-label="모바일 탭">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `border-b border-ink/10 border-l py-3.5 pl-4 text-[14px] tracking-wide last:border-b-0 ${
                    isActive
                      ? 'border-l-sage font-medium text-sage'
                      : 'border-l-ink/20 text-ink/75'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
