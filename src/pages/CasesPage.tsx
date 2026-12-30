import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { PageIntro, SectionHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { FIELD_PHOTOS } from '../data/site'
import { asset } from '../lib/paths'

const TONE_IMG =
  'saturate-[0.72] sepia-[0.12] contrast-[1.03] brightness-[0.98] transition-all duration-500 hover:saturate-100 hover:sepia-0'

function splitCaption(caption: string) {
  const parts = caption.split('·').map((s) => s.trim())
  if (parts.length >= 2) {
    return { client: parts[0], title: parts.slice(1).join(' · ') }
  }
  return { client: '언요가 현장 기록', title: caption }
}

export default function CasesPage() {
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const active = FIELD_PHOTOS[selectedIndex] ?? FIELD_PHOTOS[0]
  const activeMeta = splitCaption(active.caption)

  return (
    <>
      <PageIntro
        no="03"
        en="CASES"
        title="출강 사례 · 현장 기록"
        lead="실제 출강 현장의 순간들입니다. 참여자 얼굴은 블러 처리하거나 얼굴이 보이지 않는 컷만 담았습니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-10 sm:pb-32 sm:pt-14">
        {/* 상단 Grid / List 토글 */}
        <div className="mb-8 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView('grid')}
            className={`rounded-full px-5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
              view === 'grid'
                ? 'bg-sage text-cream'
                : 'border border-ink/15 bg-cream-soft text-ink/70 hover:border-sage/40 hover:text-ink'
            }`}
          >
            Grid
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            className={`rounded-full px-5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
              view === 'list'
                ? 'bg-sage text-cream'
                : 'border border-ink/15 bg-cream-soft text-ink/70 hover:border-sage/40 hover:text-ink'
            }`}
          >
            List
          </button>
        </div>

        {view === 'list' ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* 왼쪽: 라운드 카드 리스트 (썸네일 + 제목 + 짧은 설명) */}
            <aside
              aria-label="출강 사례 목록"
              className="order-2 flex flex-col gap-3 lg:order-1 lg:col-span-4 lg:max-h-[820px] lg:overflow-y-auto lg:pr-1"
            >
              {FIELD_PHOTOS.map((photo, index) => {
                const { client, title } = splitCaption(photo.caption)
                const isSelected = index === selectedIndex
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    style={{ animationDelay: `${Math.min(index, 10) * 55}ms` }}
                    className={`eon-drop group w-full rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-sage bg-sage/[0.06] shadow-sm'
                        : 'border-ink/10 bg-cream-soft/80 hover:border-sage/35 hover:bg-cream-soft'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between text-[11px] tracking-[0.08em] text-ink/45">
                      <span>Case {String(index + 1).padStart(2, '0')}</span>
                      <span
                        className={`inline-flex items-center gap-0.5 transition-colors ${
                          isSelected ? 'text-sage font-medium' : 'group-hover:text-sage'
                        }`}
                      >
                        see more
                        <ChevronRight className="h-3 w-3" aria-hidden />
                      </span>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <img
                        src={asset(photo.src)}
                        alt=""
                        width={64}
                        height={64}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-xl object-cover saturate-[0.72] sepia-[0.12]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-medium leading-snug text-ink">
                          {title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-ink/55">
                          {client} · {photo.alt}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </aside>

            {/* 오른쪽: 큰 라운드 메인 사진 + 하단 2컬럼 설명 */}
            <article className="order-1 lg:order-2 lg:col-span-8 lg:sticky lg:top-28">
              <div
                key={active.src}
                className="eon-drop relative overflow-hidden rounded-2xl bg-cream-soft"
              >
                <WatermarkedPhoto
                  src={active.src}
                  alt={active.alt}
                  tone={active.tone}
                  width={1200}
                  height={800}
                  imgClassName={`aspect-[4/3] w-full object-cover ${TONE_IMG}`}
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[#f6f1e7]/10 mix-blend-multiply"
                  aria-hidden
                />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-ink/10 pt-8 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[36px]">
                    {activeMeta.title}
                  </h2>
                  <dl className="mt-6 space-y-4 text-[13px]">
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                        Client
                      </dt>
                      <dd className="mt-1 text-ink/80">{activeMeta.client}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-soft">
                        Archive
                      </dt>
                      <dd className="mt-1 text-ink/80">
                        언요가 출강 현장 #{String(selectedIndex + 1).padStart(2, '0')}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="sm:col-span-7">
                  <h3 className="text-[16px] font-medium tracking-[-0.01em] text-ink">
                    {active.caption}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-7 text-ink/65">{active.alt}.</p>
                  <p className="mt-3 text-[13.5px] leading-7 text-ink/55">
                    기업·기관의 공간과 인원, 목적에 맞춰 매트 요가·체어 요가·싱잉볼 사운드 배스 등
                    가장 적합한 형태로 구성합니다.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 border-b border-sage/35 pb-0.5 text-[13px] tracking-[0.06em] text-sage transition-colors hover:border-sage"
                  >
                    비슷한 프로그램 문의하기
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        ) : (
          /* Grid 보기: 라운드 3열 갤러리 (클릭 시 List 상세로 이동) */
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
            {FIELD_PHOTOS.map((photo, index) => {
              const { client, title } = splitCaption(photo.caption)
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(index)
                    setView('list')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
                  className="eon-drop group text-left"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-cream-soft">
                    <WatermarkedPhoto
                      src={photo.src}
                      alt={photo.alt}
                      tone={photo.tone}
                      width={720}
                      height={960}
                      imgClassName={`aspect-[3/4] object-cover ${TONE_IMG}`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-[#f6f1e7]/10 mix-blend-multiply"
                      aria-hidden
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="truncate text-[13px] font-medium text-ink group-hover:text-sage">
                      {title}
                    </span>
                    <span className="shrink-0 text-[11px] tracking-[0.1em] text-sage-soft">
                      {client}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        )}

        <section className="mt-20 sm:mt-24" aria-labelledby="more-stories-heading">
          <SectionHead
            label="MORE STORIES"
            title={
              <span id="more-stories-heading">더 많은 출강 사례가 이곳에 이어집니다</span>
            }
            lead="기관별 출강 기록과 현장 이야기를 차례로 정리해 추가할 예정입니다. 우리 기관에 맞는 진행이 궁금하시다면 언제든 문의해 주세요."
          />
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 border-b border-sage/30 pb-1 text-[13px] tracking-[0.08em] text-sage transition-colors hover:border-sage"
          >
            우리 기관 일정 문의하기
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </section>
      </div>
    </>
  )
}
