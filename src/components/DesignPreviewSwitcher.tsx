import { Link, useLocation } from 'react-router-dom'

/**
 * A안(#/) · B안(#/v2) 디자인 비교용 미니 토글 바.
 * 디자인이 선택되면 이 컴포넌트 사용과 /v2 라우트를 지우면 됩니다.
 */
export default function DesignPreviewSwitcher() {
  const { pathname } = useLocation()
  const isV2 = pathname.startsWith('/v2')

  const base = 'whitespace-nowrap px-2.5 py-1.5 text-[11px] tracking-[0.03em] transition-colors sm:px-3 sm:text-[11.5px]'
  const active = 'bg-white text-[#161a17]'
  const idle = 'text-white/75 hover:text-white'

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 print:hidden">
      <div className="flex items-center gap-0.5 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-md">
        <span className="hidden px-2 text-[10px] tracking-[0.12em] text-white/45 sm:inline" aria-hidden>
          DESIGN
        </span>
        <Link
          to="/"
          className={`${base} rounded-full ${isV2 ? idle : active}`}
          aria-current={isV2 ? undefined : 'page'}
        >
          A안 · 에이전시
        </Link>
        <Link
          to="/v2"
          className={`${base} rounded-full ${isV2 ? active : idle}`}
          aria-current={isV2 ? 'page' : undefined}
        >
          B안 · 미니멀
        </Link>
      </div>
    </div>
  )
}
