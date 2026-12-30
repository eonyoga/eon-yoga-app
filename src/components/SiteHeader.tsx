import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', label: 'Main', end: true },
  { to: '/about', label: '언요가 소개' },
  { to: '/programs', label: '기업·기관 프로그램' },
  { to: '/cases', label: '출강 사례' },
  { to: '/faq', label: '자주 묻는 질문' },
  { to: '/contact', label: '강의 및 협업 문의' },
] as const

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Main 탭에서는 히어로 위에 투명하게 떠 있다가, 스크롤하면 크림/세이지 솔리드로 바뀝니다.
  const isMain = pathname === '/'
  const solid = !isMain || scrolled

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        solid
          ? 'border-sage/15 bg-cream/95 text-sage-ink backdrop-blur-md'
          : 'border-transparent bg-transparent text-cream'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          to="/"
          className="flex shrink-0 flex-col items-start text-left leading-none"
          aria-label="언요가 Main으로 이동"
        >
          <span className={`font-serif text-[19px] tracking-[0.22em] ${solid ? 'text-sage' : 'text-cream'}`}>
            EON YOGA
          </span>
          <span
            className={`mt-1 text-[8.5px] tracking-[0.34em] ${
              solid ? 'text-sage-soft' : 'text-cream/70'
            }`}
          >
            WELLNESS STUDIO
          </span>
        </Link>

        <nav className="hidden items-center gap-x-5 lg:flex" aria-label="주요 탭">
          {NAV_ITEMS.map((item) =>
            item.to === '/contact' ? (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap px-3.5 py-2.5 text-[12px] tracking-[0.04em] transition-colors ${
                    solid
                      ? isActive
                        ? 'bg-sage-deep text-cream'
                        : 'bg-sage text-cream hover:bg-sage-deep'
                      : isActive
                        ? 'bg-cream text-sage'
                        : 'bg-cream/95 text-sage hover:bg-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={'end' in item ? item.end : false}
                className={({ isActive }) =>
                  `whitespace-nowrap pb-0.5 text-[12.5px] tracking-[0.01em] transition-colors ${
                    solid
                      ? isActive
                        ? 'border-b border-sage text-sage'
                        : 'text-sage-ink/75 hover:text-sage'
                      : isActive
                        ? 'border-b border-sage-light text-sage-light'
                        : 'text-cream/85 hover:text-cream'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`-mr-1 p-2 lg:hidden ${solid ? 'text-sage' : 'text-cream'}`}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-sage/15 bg-cream lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2" aria-label="모바일 탭">
            {NAV_ITEMS.filter((item) => item.to !== '/contact').map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={'end' in item ? item.end : false}
                className={({ isActive }) =>
                  `border-b border-sage/10 py-3.5 text-[14px] tracking-wide ${
                    isActive ? 'text-sage' : 'text-sage-ink/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="my-4 inline-flex items-center justify-center bg-sage px-5 py-3.5 text-[13px] tracking-[0.1em] text-cream"
            >
              강의 및 협업 문의
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
