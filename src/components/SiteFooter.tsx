import { Link } from 'react-router-dom'
import { CONTACT } from '../config/contact'

export default function SiteFooter() {
  return (
    <footer className="border-t border-sage/15 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg tracking-[0.22em] text-sage">EON YOGA</p>
            <p className="mt-2 text-[13px] text-sage-ink/60">언요가 (EON YOGA) · Wellness Studio</p>
          </div>
          <nav className="flex flex-col gap-2.5 text-[13px] text-sage-ink/70 sm:items-end" aria-label="바닥글 링크">
            <a href={CONTACT.email.href} className="transition-colors hover:text-sage">
              {CONTACT.email.label}
            </a>
            <a
              href={CONTACT.instagram.url}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-sage"
            >
              Instagram {CONTACT.instagram.label}
            </a>
            <Link to="/admin" className="text-sage-soft transition-colors hover:text-sage">
              관리자
            </Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-sage/10 pt-6 text-[11px] tracking-[0.08em] text-sage-ink/45">
          © 2026 EON YOGA. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
