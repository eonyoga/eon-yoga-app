import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, SectionHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { FIELD_PHOTOS } from '../data/site'

type FieldPhotoItem = (typeof FIELD_PHOTOS)[number]

const TONE_IMG =
  'saturate-[0.76] sepia-[0.1] contrast-[1.03] brightness-[0.98] transition-all duration-500 group-hover:scale-[1.03] group-hover:saturate-100 group-hover:sepia-0'

const FILTER_OPTIONS = [
  { id: 'all', label: '전체' },
  { id: 'outdoor', label: '야외' },
  { id: 'chair', label: '체어 · 오피스' },
  { id: 'sound', label: '사운드 배스' },
  { id: 'singing', label: '싱잉볼' },
  { id: 'aroma', label: '아로마 · 캔들' },
  { id: 'corporate', label: '임직원 · 기업' },
  { id: 'public', label: '청년 · 공공' },
  { id: 'brand', label: '브랜드 · 키트' },
] as const

type FilterId = (typeof FILTER_OPTIONS)[number]['id']

function matchesFilter(photo: FieldPhotoItem, filter: FilterId): boolean {
  if (filter === 'all') return true
  const hay = `${photo.caption} ${photo.alt} ${photo.program ?? ''} ${(photo.keywords ?? []).join(' ')}`
  switch (filter) {
    case 'outdoor':
      return /야외|루프탑|어촌올래/.test(hay)
    case 'chair':
      return /체어|의자|오피스|강의실/.test(hay)
    case 'sound':
      return /사운드\s*배스|사운드\s*명상|사운드\s*테라피|사운드\s*힐|크리스탈/.test(hay)
    case 'singing':
      return /싱잉볼|워터|사바사나/.test(hay)
    case 'aroma':
      return /아로마|캔들|감정\s*테라피|향기/.test(hay)
    case 'corporate':
      return /임직원|기업|하나카드|NHN|우아한형제들|bsi|도드람|사내동아리/.test(hay)
    case 'public':
      return /청년|노원|서초|영등포|1인가구|군포|경찰병원|대한노인회|해양수산부|지역아동센터|키즈|시니어/.test(hay)
    case 'brand':
      return /브랜드|옥산백|롯데백화점|온블랙|키트|미니|협업/.test(hay)
    default:
      return true
  }
}

function splitCaption(caption: string) {
  const parts = caption.split('·').map((s) => s.trim())
  if (parts.length >= 2) {
    return { client: parts[0], title: parts.slice(1).join(' · ') }
  }
  return { client: '언요가 현장 기록', title: caption }
}

function extractKeywords(photo: FieldPhotoItem): string[] {
  if (photo.keywords && photo.keywords.length > 0) {
    return photo.keywords
  }
  const text = `${photo.caption} ${photo.alt} ${photo.program ?? ''}`
  const tags: string[] = []
  const candidates: Array<[RegExp, string]> = [
    [/사운드\s*배스|사운드배스/, '사운드 배스'],
    [/싱잉볼/, '싱잉볼'],
    [/크리스탈|알케미/, '크리스탈 볼'],
    [/체어\s*요가|체어요가|의자/, '체어 요가'],
    [/테라피/, '테라피 요가'],
    [/사바사나|휴식|이완/, '깊은 휴식'],
    [/명상/, '명상'],
    [/야외|루프탑|어촌/, '야외 클래스'],
    [/키트|미니/, '웰니스 키트'],
    [/친환경|크라프트/, '친환경'],
    [/차\s*명상|다도/, '차 명상'],
    [/캔들/, '캔들'],
    [/시니어|노인/, '시니어'],
    [/청년/, '청년'],
    [/오피스|기업|사우나/, '기업 웰니스'],
  ]
  for (const [re, label] of candidates) {
    if (re.test(text) && !tags.includes(label)) {
      tags.push(label)
    }
    if (tags.length >= 3) break
  }
  if (tags.length === 0) {
    tags.push('웰니스')
  }
  return tags
}

export default function CasesPage() {
  const [active, setActive] = useState<FilterId>('all')
  const filtered = FIELD_PHOTOS.filter((p) => matchesFilter(p, active))

  return (
    <>
      <PageIntro
        no="03"
        en="CASES"
        title={
          <span className="font-display font-black tracking-[-0.05em]">
            CASES
          </span>
        }
      >
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="출강 사례 키워드 필터"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = active === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(opt.id)}
                className={`border px-3.5 py-2 text-[12px] font-medium tracking-[0.02em] transition-colors ${
                  isActive
                    ? 'border-[#F3EFE6] bg-[#F3EFE6] text-[#1D2D23]'
                    : 'border-ink/25 bg-transparent text-ink/75 hover:border-ink/60 hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-10 sm:pb-32 sm:pt-12">
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((photo, index) => {
            const { client, title } = splitCaption(photo.caption)
            const keywords = extractKeywords(photo)
            return (
              <article
                key={`${active}-${photo.src}`}
                style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
                className="eon-drop group"
              >
                <div className="relative overflow-hidden bg-cream-soft">
                  <WatermarkedPhoto
                    src={photo.src}
                    alt={photo.alt}
                    tone={photo.tone}
                    width={720}
                    height={960}
                    imgClassName={`aspect-square w-full object-cover ${TONE_IMG}`}
                  />
                  {/* 우측 상단 직각 네모 키워드 태그 */}
                  <div
                    className="pointer-events-none absolute right-2.5 top-2.5 z-10 flex max-w-[78%] flex-wrap justify-end gap-1.5"
                    aria-label="프로그램 키워드"
                  >
                    {keywords.map((kw) => (
                      <span
                        key={kw}
                        className="border border-ink/70 bg-[#1D2D23]/75 px-2.5 py-1 text-[11px] font-medium leading-none tracking-[0.02em] text-ink backdrop-blur-[2px]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 border-t border-ink/15 pt-2.5">
                  <p className="text-[11px] tracking-[0.12em] text-sage-soft">{client}</p>
                  <h2 className="mt-1 text-[14.5px] font-medium leading-snug text-ink">
                    {photo.program ?? title}
                  </h2>
                  <p className="mt-1 truncate text-[12.5px] text-ink/55">{title}</p>
                </div>
              </article>
            )
          })}
        </div>

        {/* 참여자 후기 */}
        <section className="mt-20 sm:mt-24" aria-labelledby="cases-reviews">
          <div className="border border-ink/15 bg-cream-soft/45 p-6 sm:p-8">
            <h2 id="cases-reviews" className="text-[18px] font-medium text-ink sm:text-[20px]">
              참여자 후기
            </h2>
            <ul className="mt-5 space-y-4">
              {[
                '90분 동안 온전히 나를 바라볼 수 있었던 시간이었습니다. 프로그램의 취지에 정말 잘 맞는 경험이었어요.',
                '회사 일과 인간관계로 지쳐 있었는데, 몸과 마음이 모두 회복되는 시간이었습니다. 오래 기억에 남을 프로그램이었어요.',
                '퇴근 후 이런 프로그램에 참여할 수 있어 정말 감사했습니다. 처음인데도 깊이 이완되었고, 다음에도 꼭 다시 참여하고 싶습니다.',
                '싱잉볼의 울림 덕분에 몸이 편안해지고 머릿속까지 맑아지는 느낌이었습니다. 바쁜 일상 속에서 나를 돌볼 수 있었던 소중한 시간이었습니다.',
              ].map((quote, idx) => (
                <li
                  key={idx}
                  className="border-l border-sage/45 pl-3.5 text-[13.5px] leading-7 text-ink/80"
                >
                  “{quote}”
                </li>
              ))}
            </ul>
          </div>
        </section>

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
