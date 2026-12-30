import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  ClipboardList,
  Database,
  Lock,
  Mail,
  Mountain,
  type LucideIcon,
} from 'lucide-react'
import { isSupabaseConfigured } from '../lib/supabase'

type Tile = {
  title: string
  description: string
  icon: LucideIcon
}

const TILES: Tile[] = [
  { title: '수업 일정', description: '정기 수업·출강 일정', icon: CalendarDays },
  { title: '예약 신청', description: '신청 내역과 확인 상태', icon: ClipboardList },
  { title: '리트릿', description: '워크숍·리트릿 신청 관리', icon: Mountain },
  { title: '출강 문의', description: '기관 문의·상담 내역', icon: Mail },
]

const ROADMAP = [
  { title: '수업 · 예약 관리', description: '주간 수업과 예약 신청을 한곳에서 확인하고 관리합니다.' },
  { title: 'Supabase 로그인 · DB 연동', description: '관리자 로그인과 실제 데이터 저장을 연결합니다.' },
  { title: '리트릿 신청 관리', description: '워크숍·리트릿 신청자와 입금 상태를 관리합니다.' },
  { title: '출강 견적 · 정산', description: '기관별 견적서와 정산 내역을 정리합니다.' },
]

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-sage/15 bg-cream/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-baseline gap-3">
            <Link to="/" className="font-serif text-[19px] tracking-[0.22em] text-sage">
              EON YOGA
            </Link>
            <span className="border border-sage/25 px-2 py-0.5 text-[10px] tracking-[0.2em] text-sage-soft">
              ADMIN
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] text-sage-ink/70 transition-colors hover:text-sage"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            사용자 페이지
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">ADMIN</p>
        <h1 className="mt-4 font-serif text-3xl leading-snug text-sage-ink sm:text-4xl">관리자 페이지</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-sage-ink/70">
          언요가 웹 서비스를 관리하는 공간입니다. 지금은 첫 버전으로, 실제 데이터는 아직 연결되지
          않았습니다.
        </p>

        {/* Supabase 연결 상태 */}
        <section
          aria-labelledby="supabase-status-heading"
          className="mt-10 flex flex-col gap-4 border border-sage/15 bg-cream-soft/70 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 id="supabase-status-heading" className="text-[11px] tracking-[0.26em] text-sage-soft">
              SUPABASE
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span
                className={
                  isSupabaseConfigured
                    ? 'inline-flex items-center gap-2 border border-sage/30 bg-sage/5 px-3 py-1.5 text-[12px] tracking-[0.06em] text-sage'
                    : 'inline-flex items-center gap-2 border border-[#B08A4F]/35 bg-[#B08A4F]/5 px-3 py-1.5 text-[12px] tracking-[0.06em] text-[#8A6A35]'
                }
              >
                <span
                  className={
                    isSupabaseConfigured
                      ? 'h-1.5 w-1.5 rounded-full bg-sage'
                      : 'h-1.5 w-1.5 rounded-full bg-[#B08A4F]'
                  }
                  aria-hidden
                />
                {isSupabaseConfigured ? '연결됨 · Supabase' : '미연결 · 로컬 예시 모드'}
              </span>
              <Database className="h-4 w-4 text-sage-soft" aria-hidden />
            </div>
          </div>
          <p className="max-w-md text-[13px] leading-6 text-sage-ink/65">
            {isSupabaseConfigured
              ? 'Supabase 환경 변수가 설정되어 있습니다. 로그인과 데이터 테이블은 다음 단계에서 연결합니다.'
              : '아직 Supabase가 연결되지 않아 지금은 예시 화면만 보여드립니다. 환경 변수 VITE_SUPABASE_URL · VITE_SUPABASE_ANON_KEY를 설정하면 바로 연결됩니다.'}
          </p>
        </section>

        {/* 요약 타일 */}
        <section aria-labelledby="summary-heading" className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="summary-heading" className="font-serif text-xl text-sage-ink">
              한눈에 보기
            </h2>
            <span className="border border-sage/25 px-2 py-0.5 text-[10.5px] tracking-[0.14em] text-sage-soft">
              예시 · 준비 중
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TILES.map((tile) => {
              const Icon = tile.icon
              return (
                <div key={tile.title} className="border border-sage/15 bg-white/40 p-5">
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-sage-soft" aria-hidden />
                    <span className="text-[10px] tracking-[0.14em] text-sage-soft">예시</span>
                  </div>
                  <p className="mt-5 font-serif text-3xl leading-none text-sage-ink/40">—</p>
                  <h3 className="mt-4 font-serif text-[17px] text-sage-ink">{tile.title}</h3>
                  <p className="mt-1 text-[12px] leading-5 text-sage-ink/55">{tile.description}</p>
                  <p className="mt-4 text-[11px] tracking-[0.1em] text-sage-soft">준비 중</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 다음 단계 로드맵 */}
        <section aria-labelledby="roadmap-heading" className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="roadmap-heading" className="font-serif text-xl text-sage-ink">
              다음에 붙일 기능
            </h2>
            <ol className="mt-5 divide-y divide-sage/15 border-y border-sage/15">
              {ROADMAP.map((item, index) => (
                <li key={item.title} className="flex gap-4 py-5">
                  <span className="pt-0.5 font-serif text-[13px] tracking-[0.16em] text-sage-soft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-[17px] text-sage-ink">{item.title}</h3>
                      <span className="shrink-0 text-[10.5px] tracking-[0.12em] text-sage-soft">예정</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-6 text-sage-ink/65">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-sage/20 bg-cream-soft/70 p-7">
              <Lock className="h-4 w-4 text-sage" aria-hidden />
              <h2 className="mt-4 font-serif text-xl text-sage-ink">실제 데이터를 받기 전에</h2>
              <p className="mt-3 text-[13.5px] leading-7 text-sage-ink/70">
                실제 고객 정보를 저장하기 전에 Supabase Auth(관리자 로그인)와 RLS(행 수준 보안) 정책을
                먼저 연결합니다. 지금 화면에는 실제 예약·고객 데이터가 없습니다.
              </p>
            </div>
          </aside>
        </section>

        <div className="mt-14 border-t border-sage/10 pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] text-sage-soft transition-colors hover:text-sage"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            사용자 페이지로 돌아가기
          </Link>
        </div>
      </main>
    </div>
  )
}
