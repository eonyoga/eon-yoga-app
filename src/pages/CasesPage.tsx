import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, SectionHead } from '../components/ui'
import WatermarkedPhoto from '../components/WatermarkedPhoto'
import { FIELD_PHOTOS } from '../data/site'

export default function CasesPage() {
  return (
    <>
      <PageIntro
        no="03"
        en="CASES"
        title="출강 사례 · 현장 기록"
        lead="실제 출강 현장의 순간들입니다. 참여자 얼굴은 블러 처리하거나 얼굴이 보이지 않는 컷만 담았습니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-10 sm:pb-32 sm:pt-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-5">
          {FIELD_PHOTOS.map((photo, index) => (
            <figure key={photo.src}>
              <div className="relative overflow-hidden bg-cream-soft">
                <WatermarkedPhoto
                  src={photo.src}
                  alt={photo.alt}
                  tone={photo.tone}
                  width={720}
                  height={960}
                  imgClassName="aspect-[3/4] object-cover saturate-[0.72] sepia-[0.12] contrast-[1.03] brightness-[0.98] transition-all duration-500 hover:saturate-100 hover:sepia-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[#f6f1e7]/10 mix-blend-multiply"
                  aria-hidden
                />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-3 text-[11px] tracking-[0.14em] text-sage-soft">
                <span className="text-sage/50">{String(index + 1).padStart(2, '0')}</span>
                {photo.caption}
              </figcaption>
            </figure>
          ))}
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
