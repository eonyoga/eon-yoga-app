import { asset } from '../lib/paths'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

export default function Layout() {
  const { pathname } = useLocation()
  const isAbout = pathname === '/about'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-cream text-ink">
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-0 mix-blend-luminosity ${
          isAbout ? 'opacity-[0.20]' : 'opacity-[0.11]'
        }`}
        style={{
          backgroundImage: `url(${asset(isAbout ? 'images/about-bg.jpg' : 'images/cases/case-rose-waterbowl.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: isAbout ? 'center bottom' : 'center',
        }}
      />
      <div className="relative z-10 flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      </div>
    </div>
  )
}
