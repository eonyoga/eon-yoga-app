import { asset } from '../lib/paths'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import PageNavLinks from './PageNavLinks'

const SUBPAGE_PATHS = new Set(['/about', '/programs', '/cases', '/process', '/faq', '/contact'])

export default function Layout() {
  const { pathname } = useLocation()
  const showPageNav = SUBPAGE_PATHS.has(pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-cream text-ink">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.20] mix-blend-luminosity"
        style={{
          backgroundImage: `url(${asset('images/about-bg.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
        }}
      />
      <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      {showPageNav && <PageNavLinks currentPath={pathname} />}
      <SiteFooter />
      </div>
    </div>
  )
}
