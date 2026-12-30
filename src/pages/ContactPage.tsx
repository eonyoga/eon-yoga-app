import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageIntro } from '../components/ui'
import InstagramIcon from '../components/InstagramIcon'
import { CONTACT, mailtoHref } from '../config/contact'

const ROW =
  'group flex items-center justify-between gap-6 border-b border-ink/10 py-6 transition-colors hover:bg-cream-soft/60'
const ROW_LABEL = 'block text-[11px] tracking-[0.24em] text-sage-soft'
const ROW_TITLE = 'mt-1.5 block text-[17px] font-medium text-ink sm:text-[19px]'
const ROW_SUB = 'mt-1 block text-[12.5px] leading-6 text-ink/50'
const ROW_ARROW =
  'h-5 w-5 shrink-0 text-sage-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage'

export default function ContactPage() {
  const kakaoReady = Boolean(CONTACT.kakao.url)

  return (
    <>
      <PageIntro
        no="05"
        en="CONTACT"
        title="강의 및 협업 문의"
        lead="전화, 메일, 카카오톡 중 편한 방법으로 연락 주세요. 일정과 인원, 원하시는 방향을 알려 주시면 대상과 목적에 맞춘 구성을 정리해 답장드립니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-16">
        <p className="text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[60px]">
          IT'S TIME TO <span className="text-sage">( TALK )</span>
        </p>

        {/* 바로 문의 — 전화 · 메일 · 카카오톡 · 인스타그램 */}
        <div className="mt-10 border-t border-ink/10 sm:mt-12">
          <a href={CONTACT.phone.href} className={ROW}>
            <span>
              <span className={ROW_LABEL}>CALL</span>
              <span className={ROW_TITLE}>바로 통화 · {CONTACT.phone.label}</span>
              <span className={ROW_SUB}>버튼을 누르면 바로 전화가 연결됩니다.</span>
            </span>
            <ArrowUpRight className={ROW_ARROW} aria-hidden />
          </a>

          <a href={mailtoHref('언요가 강의 및 협업 문의')} className={ROW}>
            <span>
              <span className={ROW_LABEL}>MAIL</span>
              <span className={`${ROW_TITLE} break-all`}>
                이메일 문의 · {CONTACT.email.label}
              </span>
              <span className={ROW_SUB}>제안서·계획서 등 자료 요청도 함께 보내 주세요.</span>
            </span>
            <ArrowUpRight className={ROW_ARROW} aria-hidden />
          </a>

          {kakaoReady ? (
            <a href={CONTACT.kakao.url} target="_blank" rel="noreferrer noopener" className={ROW}>
              <span>
                <span className={ROW_LABEL}>KAKAO</span>
                <span className={ROW_TITLE}>{CONTACT.kakao.label}</span>
                <span className={ROW_SUB}>
                  버튼을 누르면 카카오톡 채널·오픈채팅으로 이동합니다.
                </span>
              </span>
              <ArrowUpRight className={ROW_ARROW} aria-hidden />
            </a>
          ) : (
            <div className="flex items-center justify-between gap-6 border-b border-ink/10 py-6">
              <span>
                <span className={ROW_LABEL}>KAKAO</span>
                <span className={`${ROW_TITLE} text-ink/70`}>{CONTACT.kakao.pendingLabel}</span>
                <span className={ROW_SUB}>
                  링크가 준비되면 이 버튼으로 바로 연결됩니다. 지금은 전화나 메일로 문의해 주세요.
                </span>
              </span>
              <span className="shrink-0 border border-dashed border-sage/30 px-3 py-1.5 text-[11px] tracking-[0.14em] text-sage-soft">
                연결 예정
              </span>
            </div>
          )}

          <a
            href={CONTACT.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            className={ROW}
          >
            <span>
              <span className={ROW_LABEL}>INSTAGRAM</span>
              <span className={`${ROW_TITLE} inline-flex items-center gap-2.5`}>
                <InstagramIcon className="h-4 w-4 text-sage" />
                인스타그램 {CONTACT.instagram.label}
              </span>
            </span>
            <ArrowUpRight className={ROW_ARROW} aria-hidden />
          </a>
        </div>

        <p className="mt-8 text-[12.5px] leading-6 text-ink/50">
          온라인 예약·신청 페이지는 준비 중입니다. 그 전까지는 위 채널로 문의를 받고 있습니다.
        </p>

        {/* 문의 전에 미리 알려 주시면 좋은 것 */}
        <section className="mt-20 sm:mt-24" aria-labelledby="before-you-ask">
          <div className="border-t border-ink/10 pt-8">
            <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">BEFORE YOU ASK</p>
            <h2
              id="before-you-ask"
              className="mt-3 text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[36px]"
            >
              문의하실 때 이 내용을 함께 알려 주세요
            </h2>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {[
              ['일정', '희망 날짜와 시간대(60분 · 90분 등)'],
              ['인원', '대략적인 참여 인원과 참여 대상'],
              ['공간', '회의실·강의실 등 진행 장소와 매트·의자 여부'],
              ['방향', '원하시는 프로그램 분야와 분위기, 필요한 자료'],
            ].map(([label, body]) => (
              <li key={label} className="border-t border-ink/10 py-5">
                <p className="text-[17px] font-medium text-ink sm:text-[18px]">{label}</p>
                <p className="mt-1.5 text-[14px] leading-7 text-ink/65">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[13.5px] leading-7 text-ink/60">
            궁금한 점은{' '}
            <Link
              to="/faq"
              className="text-sage underline decoration-sage/35 underline-offset-4 hover:decoration-sage"
            >
              자주 묻는 질문
            </Link>
            에서도 먼저 확인하실 수 있습니다.
          </p>
        </section>
      </div>
    </>
  )
}
