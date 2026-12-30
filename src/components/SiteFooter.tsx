import { Link } from 'react-router-dom'
import { CONTACT } from '../config/contact'

export default function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-10 sm:py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="border-l border-sage pl-3 text-[13px] font-medium tracking-[0.2em] text-ink">
              EON YOGA
            </p>
            <p className="mt-3 pl-3 text-[12.5px] tracking-[0.04em] text-ink/50">
              언요가 (EON YOGA) · Wellness Studio
            </p>
          </div>
          <nav
            className="flex flex-col gap-2.5 text-[13px] text-ink/65 sm:items-end"
            aria-label="바닥글 링크"
          >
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
        <div className="mt-10 flex flex-col gap-2 border-t border-ink/10 pt-6 text-[11px] tracking-[0.1em] text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EON YOGA. All rights reserved.</p>
          <p>EON YOGA — WELLNESS STUDIO</p>
        </div>
      </div>
    </footer>
  )
}
