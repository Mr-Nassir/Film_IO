import { useEffect, useRef, useState } from 'react'

// Portrait phones get a lighter, pre-cropped file. Its crop matches the
// object-position used below, so both characters stay in frame.
const PORTRAIT_PHONE = '(max-width: 767px) and (orientation: portrait)'

// How long a phone may take to start the video before we assume it is blocked.
const BLOCKED_AFTER_MS = 3000

const MEDIA_CLASS = 'absolute inset-0 h-full w-full object-cover object-[75%_50%] md:object-center'

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [isPhone] = useState(() => window.matchMedia(PORTRAIT_PHONE).matches)
  const name = isPhone ? 'hero-bg-mobile' : 'hero-bg'

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // iOS only autoplays inline video that is muted before playback starts.
    video.muted = true
    video.defaultMuted = true

    // Some phones refuse to start any video until the visitor taps. Phones then
    // switch to the same clip as an animated image, which is never blocked.
    // Elsewhere we retry on the first tap or when the page comes back into view.
    const tryPlay = () => {
      if (!video.paused || document.hidden) return
      video.play().catch((error: unknown) => {
        if (isPhone && error instanceof DOMException && error.name === 'NotAllowedError') setBlocked(true)
      })
    }

    tryPlay()
    const timer = window.setTimeout(() => {
      if (isPhone && video.paused && !document.hidden) setBlocked(true)
    }, BLOCKED_AFTER_MS)
    document.addEventListener('touchend', tryPlay, { passive: true })
    document.addEventListener('click', tryPlay)
    document.addEventListener('visibilitychange', tryPlay)
    window.addEventListener('pageshow', tryPlay)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('touchend', tryPlay)
      document.removeEventListener('click', tryPlay)
      document.removeEventListener('visibilitychange', tryPlay)
      window.removeEventListener('pageshow', tryPlay)
    }
  }, [isPhone])

  return (
    <>
      {!blocked && (
        <video
          ref={videoRef}
          className={`${MEDIA_CLASS} pointer-events-none`}
          src={`/${name}.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}
      {/* Covers the video until it is really playing, so the browser's own play
          button is never visible. The video itself stays opaque underneath,
          because iOS may refuse to autoplay a video it considers hidden. */}
      {(blocked || !playing) && <img src={`/${name}.jpg`} alt="" className={MEDIA_CLASS} />}
      {blocked && <img src="/hero-bg-mobile.webp" alt="" className={MEDIA_CLASS} />}
    </>
  )
}
