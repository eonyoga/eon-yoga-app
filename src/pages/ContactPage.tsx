import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Mail, X } from 'lucide-react'
import InstagramIcon from '../components/InstagramIcon'
import { CONTACT, mailtoHref } from '../config/contact'

const ROW =
  'group flex w-full items-center justify-between gap-6 border-b border-ink/10 py-6 text-left transition-colors hover:bg-cream-soft/60'
const ROW_LABEL = 'block text-[11px] tracking-[0.24em] text-sage-soft'
const ROW_TITLE = 'mt-1.5 block text-[17px] font-medium text-ink sm:text-[19px]'
const ROW_SUB = 'mt-1 block text-[12.5px] leading-6 text-ink/50'
const ROW_ARROW =
  'h-5 w-5 shrink-0 text-sage-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage'

export default function ContactPage() {
  const kakaoReady = Boolean(CONTACT.kakao.url)
  const [modalOpen, setModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [memo, setMemo] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const sentTimerRef = useRef<number | null>(null)

  const openModal = () => {
    setStatus('idle')
    setModalOpen(true)
  }

  const closeModal = () => {
    if (sentTimerRef.current) {
      window.clearTimeout(sentTimerRef.current)
      sentTimerRef.current = null
    }
    setModalOpen(false)
    if (status === 'sent') {
      setEmail('')
      setOrg('')
      setMemo('')
      setStatus('idle')
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (!email.trim()) {
      e.preventDefault()
      return
    }
    setStatus('submitting')
    // 표준 HTML POST를 숨겨진 iframe으로 전송해 CORS·인앱 브라우저 차단을 회피합니다.
    // iframe load 이벤트 또는 짧은 타임아웃 뒤에 완료 화면을 보여 줍니다.
    sentTimerRef.current = window.setTimeout(() => {
      setStatus('sent')
    }, 1800)
  }

  const handleIframeLoad = () => {
    if (status === 'submitting') {
      if (sentTimerRef.current) {
        window.clearTimeout(sentTimerRef.current)
        sentTimerRef.current = null
      }
      setStatus('sent')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-10 sm:pb-32 sm:pt-36">
      <h1 className="font-display text-[38px] font-black leading-[1.04] tracking-[-0.05em] text-ink sm:text-[68px]">
        IT'S TIME TO <span className="text-sage">(TALK)</span>
      </h1>

      {/* 견적서 이메일 요청 + 바로 문의 */}
      <div className="mt-10 border-t border-ink/10 sm:mt-12">
        <button type="button" onClick={openModal} className={ROW}>
          <span>
            <span className={ROW_LABEL}>QUOTE</span>
            <span className={`${ROW_TITLE} inline-flex items-center gap-2.5 text-sage`}>
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              견적서 이메일 요청
            </span>
            <span className={ROW_SUB}>
              이메일 주소만 남겨 주시면 프로그램 안내서와 견적서를 보내드립니다.
            </span>
          </span>
          <ArrowUpRight className={ROW_ARROW} aria-hidden />
        </button>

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

      {/* 견적서 이메일 요청 모달 팝업 */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md border border-ink/20 bg-[#1D2D23] p-6 text-ink shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="닫기"
              className="absolute right-4 top-4 p-1.5 text-ink/55 transition-colors hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <p className="font-display text-[11px] font-bold tracking-[0.22em] text-sage">
              QUOTE REQUEST
            </p>
            <h2
              id="quote-modal-title"
              className="mt-2 font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink"
            >
              견적서 이메일 요청
            </h2>
            <p className="mt-2 text-[13.5px] leading-6 text-ink/68">
              받으실 이메일 주소를 입력해 주시면 언요가 제안서와 견적서를 보내드립니다.
            </p>

            {status === 'sent' ? (
              <div className="mt-6 border border-sage/35 bg-cream-soft/50 p-5 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-sage text-[#1D2D23]">
                  <Check className="h-5 w-5" aria-hidden />
                </div>
                <p className="mt-3 text-[15px] font-semibold text-ink">
                  요청이 접수되었습니다!
                </p>
                <p className="mt-1.5 text-[13px] leading-6 text-ink/68">
                  {email} 주소로 확인 후 빠르게 견적서를 보내드릴게요.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-5 w-full bg-[#F3EFE6] px-5 py-3 text-[13px] font-semibold tracking-[0.06em] text-[#1D2D23] transition-colors hover:bg-sage-light"
                >
                  닫기
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                action={`https://formsubmit.co/${CONTACT.email.label}`}
                method="POST"
                target="eon-quote-iframe"
                onSubmit={handleSubmit}
                className="mt-6 space-y-4"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value={`[언요가 홈페이지] 견적서 이메일 요청 (${email.trim() || '신규'})`}
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_url"
                  value="https://eonyoga.github.io/eon-yoga-app/#/contact"
                />
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-[12px] font-medium text-ink/80"
                  >
                    이메일 주소 <span className="text-sage">*</span>
                  </label>
                  <input
                    id="quote-email"
                    name="요청_이메일"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.co.kr"
                    className="mt-1.5 w-full border border-ink/25 bg-[#15221A] px-3.5 py-3 text-[14px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-org"
                    className="block text-[12px] font-medium text-ink/80"
                  >
                    소속 기관 / 담당자명 <span className="text-ink/45">(선택)</span>
                  </label>
                  <input
                    id="quote-org"
                    name="소속_기관_담당자"
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="예: ○○기업 인사팀 김○○"
                    className="mt-1.5 w-full border border-ink/25 bg-[#15221A] px-3.5 py-3 text-[14px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-memo"
                    className="block text-[12px] font-medium text-ink/80"
                  >
                    간단한 메모 <span className="text-ink/45">(선택)</span>
                  </label>
                  <textarea
                    id="quote-memo"
                    name="메모"
                    rows={2}
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    placeholder="예: 희망 일정, 대략 인원, 관심 프로그램"
                    className="mt-1.5 w-full resize-none border border-ink/25 bg-[#15221A] px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-2 w-full bg-[#F3EFE6] px-5 py-3.5 text-[13.5px] font-semibold tracking-[0.06em] text-[#1D2D23] transition-colors hover:bg-sage-light disabled:opacity-60"
                >
                  {status === 'submitting' ? '요청 보내는 중…' : '견적서 요청 보내기'}
                </button>

                <p className="pt-1 text-center text-[11.5px] text-ink/45">
                  직접 메일을 보내시려면{' '}
                  <a
                    href={mailtoHref(
                      `견적서 이메일 요청 (${email.trim() || '신규'})`,
                      `견적서 받으실 이메일: ${email.trim()}\n소속/담당자: ${org.trim()}\n메모: ${memo.trim()}`
                    )}
                    className="underline underline-offset-2 hover:text-ink/75"
                  >
                    여기
                  </a>
                  를 눌러 주세요.
                </p>
              </form>
            )}
            <iframe
              name="eon-quote-iframe"
              title="견적서 요청 전송"
              onLoad={handleIframeLoad}
              className="hidden"
            />
          </div>
        </div>
      )}
    </div>
  )
}
