import { useEffect, useRef, useState, type ReactNode } from 'react'
import { asset } from '../lib/paths'
import type { PhotoTone, SitePhoto } from '../data/site'

type WatermarkedPhotoProps = Omit<SitePhoto, 'caption'> & {
  /** 워터마크 제외 (기업 로고월 등 사진이 아닌 이미지) */
  watermark?: boolean
  /** 사진 밝기에 맞춰 워터마크 색을 고릅니다. 기본값은 데이터의 tone 을 따릅니다. */
  tone?: PhotoTone
  width?: number
  height?: number
  /** 바깥 래퍼 클래스 (absolute inset-0 등으로 배치할 수 있습니다) */
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
  /** 워터마크 크기 (기본: 사진 높이의 약 11%) */
  markClassName?: string
  /** 사진 위에 덮는 스크림·그라데이션 (워터마크 아래에 그려집니다) */
  overlay?: ReactNode
  /** 모서리 라운드 처리 여부 (기본: false — 직각 에디토리얼 톤) */
  rounded?: boolean
  /** 위에서 아래로 떨어지는 모션 지연(ms) */
  delayMs?: number
}

/**
 * 사이트의 모든 사진은 이 컴포넌트로 감싸면
 * 오른쪽 아래에 투명 EON 심볼 워터마크와 부드러운 drop-in 모션이 자동으로 적용됩니다.
 */
export default function WatermarkedPhoto({
  src,
  alt,
  tone = 'green',
  watermark = true,
  width,
  height,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  markClassName = 'h-[11%]',
  overlay,
  rounded = false,
  delayMs = 0,
}: WatermarkedPhotoProps) {
  const markSrc = asset(tone === 'ivory' ? 'images/eon-watermark-ivory.png' : 'images/eon-watermark-green.png')
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(false)
    if (imgRef.current?.complete) setLoaded(true)
  }, [src])

  return (
    <span
      key={src}
      className={`${loaded ? 'eon-drop' : 'opacity-0'} block ${className}`}
      style={delayMs ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      <span className={`relative block h-full w-full overflow-hidden ${rounded ? 'rounded-2xl' : ''}`}>
        <img
          ref={imgRef}
          src={asset(src)}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`block w-full ${imgClassName}`}
        />
        {overlay}
        {watermark && (
          <img
            src={markSrc}
            alt=""
            aria-hidden
            className={`pointer-events-none absolute bottom-[3.5%] right-[3.5%] w-auto select-none opacity-80 ${markClassName}`}
          />
        )}
      </span>
    </span>
  )
}
