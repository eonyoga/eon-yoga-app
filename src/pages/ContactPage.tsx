import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { PageIntro, SectionHeading } from '../components/ui'
import InstagramIcon from '../components/InstagramIcon'
import { CONTACT, mailtoHref } from '../config/contact'

export default function ContactPage() {
  const kakaoReady = Boolean(CONTACT.kakao.url)

  return (
    <>
      <PageIntro
        eyebrow="CONTACT"
        title="강의 및 협업 문의"
        lead="전화, 메일, 카카오톡 중 편한 방법으로 연락 주세요. 일정과 인원, 원하시는 방향을 알려 주시면 대상과 목적에 맞춘 구성을 정리해 답장드립니다."
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pb-32 sm:pt-20">
        {/* 바로 문의 3종 */}
        <div className="grid grid-cols-1 border-l border-t border-sage/15 sm:grid-cols-3">
          {/* 바로 전화 */}
          <a
            href={CONTACT.phone.href}
            className="group flex flex-col border-b border-r border-sage/15 bg-cream p-6 transition-colors hover:bg-cream-soft/70 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <Phone className="h-5 w-5 text-sage" aria-hidden />
              <span className="text-[10.5px] tracking-[0.2em] text-sage-soft">CALL</span>
            </div>
            <h2 className="mt-8 font-serif text-2xl text-sage-ink">바로 통화</h2>
            <p className="mt-2 text-[14.5px] tracking-[0.02em] text-sage">{CONTACT.phone.label}</p>
            <p className="mt-3 text-[13px] leading-6 text-sage-ink/60">
              버튼을 누르면 바로 전화가 연결됩니다.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 bg-sage px-5 py-3 text-[12.5px] tracking-[0.12em] text-cream transition-colors group-hover:bg-sage-deep">
              바로 전화하기
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </a>

          {/* 이메일 */}
          <a
            href={mailtoHref('언요가 강의 및 협업 문의')}
            className="group flex flex-col border-b border-r border-sage/15 bg-cream p-6 transition-colors hover:bg-cream-soft/70 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-5 w-5 text-sage" aria-hidden />
              <span className="text-[10.5px] tracking-[0.2em] text-sage-soft">MAIL</span>
            </div>
            <h2 className="mt-8 font-serif text-2xl text-sage-ink">이메일 문의</h2>
            <p className="mt-2 break-all text-[14.5px] tracking-[0.01em] text-sage">{CONTACT.email.label}</p>
            <p className="mt-3 text-[13px] leading-6 text-sage-ink/60">
              제안서·계획서 등 자료 요청도 함께 보내 주세요.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 border border-sage/35 px-5 py-3 text-[12.5px] tracking-[0.12em] text-sage transition-colors group-hover:border-sage">
              메일 보내기
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </a>

          {/* 카카오톡 */}
          {kakaoReady ? (
            <a
              href={CONTACT.kakao.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex flex-col border-b border-r border-sage/15 bg-cream p-6 transition-colors hover:bg-cream-soft/70 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <MessageCircle className="h-5 w-5 text-sage" aria-hidden />
                <span className="text-[10.5px] tracking-[0.2em] text-sage-soft">KAKAO</span>
              </div>
              <h2 className="mt-8 font-serif text-2xl text-sage-ink">카카오톡 문의</h2>
              <p className="mt-2 text-[14.5px] text-sage">{CONTACT.kakao.label}</p>
              <p className="mt-3 text-[13px] leading-6 text-sage-ink/60">
                버튼을 누르면 카카오톡 채널·오픈채팅으로 이동합니다.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 bg-[#3C1E1E] px-5 py-3 text-[12.5px] tracking-[0.12em] text-cream transition-colors group-hover:bg-[#2b1515]">
                카카오톡 열기
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          ) : (
            <div className="flex flex-col border-b border-r border-sage/15 bg-cream-soft/50 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <MessageCircle className="h-5 w-5 text-sage-soft" aria-hidden />
                <span className="text-[10.5px] tracking-[0.2em] text-sage-soft">KAKAO</span>
              </div>
              <h2 className="mt-8 font-serif text-2xl text-sage-ink/80">카카오톡 문의</h2>
              <p className="mt-2 text-[14.5px] text-sage-ink/70">{CONTACT.kakao.pendingLabel}</p>
              <p className="mt-3 text-[13px] leading-6 text-sage-ink/55">
                링크가 준비되면 이 버튼으로 바로 연결됩니다. 지금은 전화나 메일로 문의해 주세요.
              </p>
              <span className="mt-8 inline-flex w-fit items-center gap-2 border border-dashed border-sage/30 px-5 py-3 text-[12.5px] tracking-[0.12em] text-sage-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-soft" aria-hidden />
                연결 예정
              </span>
            </div>
          )}
        </div>

        {/* 보조 채널 */}
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={CONTACT.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-fit items-center gap-2.5 border border-sage/20 px-5 py-3 text-[13px] tracking-[0.04em] text-sage-ink/80 transition-colors hover:border-sage/45 hover:text-sage"
          >
            <InstagramIcon className="h-4 w-4" />
            인스타그램 {CONTACT.instagram.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <p className="text-[12.5px] leading-6 text-sage-ink/55">
            온라인 예약·신청 페이지는 준비 중입니다. 그 전까지는 위 채널로 문의를 받고 있습니다.
          </p>
        </div>

        {/* 문의 전에 미리 알려 주시면 좋은 것 */}
        <section className="mt-20" aria-labelledby="before-you-ask">
          <SectionHeading
            label="BEFORE YOU ASK"
            title="문의하실 때 이 내용을 함께 알려 주세요"
          />
          <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {[
              ['일정', '희망 날짜와 시간대(60분 · 90분 등)'],
              ['인원', '대략적인 참여 인원과 참여 대상'],
              ['공간', '회의실·강의실 등 진행 장소와 매트·의자 여부'],
              ['방향', '원하시는 프로그램 분야와 분위기, 필요한 자료'],
            ].map(([label, body]) => (
              <li key={label} className="border-t border-sage/15 py-5">
                <p className="font-serif text-lg text-sage-ink">{label}</p>
                <p className="mt-1.5 text-[14px] leading-7 text-sage-ink/70">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[13.5px] leading-7 text-sage-ink/65">
            궁금한 점은{' '}
            <Link to="/faq" className="text-sage underline decoration-sage/35 underline-offset-4 hover:decoration-sage">
              자주 묻는 질문
            </Link>
            에서도 먼저 확인하실 수 있습니다.
          </p>
        </section>
      </div>
    </>
  )
}
