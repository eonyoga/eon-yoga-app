import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, SectionHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { FIELD_PHOTOS } from '../data/site'

type FieldPhotoItem = (typeof FIELD_PHOTOS)[number]

const TONE_IMG =
  'saturate-[0.76] sepia-[0.1] contrast-[1.03] brightness-[0.98] transition-all duration-500 group-hover:scale-[1.03] group-hover:saturate-100 group-hover:sepia-0'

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
  return (
    <>
      <PageIntro
        no="03"
        en="CASES"
        title="출강 사례 · 현장 기록"
        lead="실제 출강 현장의 순간들입니다. 참여자 얼굴은 블러 처리하거나 얼굴이 보이지 않는 컷만 담았습니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-10 sm:pb-32 sm:pt-14">
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FIELD_PHOTOS.map((photo, index) => {
            const { client, title } = splitCaption(photo.caption)
            const keywords = extractKeywords(photo)
            return (
              <article
                key={photo.src}
                style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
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
