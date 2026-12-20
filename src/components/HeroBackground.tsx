import { useEffect, useRef, useState } from 'react'

// Portrait phones get a lighter, pre-cropped file. Its crop matches the
// object-position used below, so both characters stay in frame.
const PORTRAIT_PHONE = '(max-width: 767px) and (orientation: portrait)'

const MEDIA_CLASS = 'absolute inset-0 h-full w-full object-cover object-[75%_50%] md:object-center'

export function HeroBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [name] = useState(() => (window.matchMedia(PORTRAIT_PHONE).matches ? 'hero-bg-mobile' : 'hero-bg'))

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // iOS only autoplays inline video that is muted before playback starts.
    video.muted = true
    video.defaultMuted = true

    // Low Power Mode blocks autoplay until the visitor interacts, so retry on
    // the first touch and whenever the page comes back into view.
    const tryPlay = () => {
      if (video.paused && !document.hidden) video.play().catch(() => {})
    }

    tryPlay()
    document.addEventListener('touchend', tryPlay, { passive: true })
    document.addEventListener('click', tryPlay)
    document.addEventListener('visibilitychange', tryPlay)
    window.addEventListener('pageshow', tryPlay)
    return () => {
      document.removeEventListener('touchend', tryPlay)
      document.removeEventListener('click', tryPlay)
      document.removeEventListener('visibilitychange', tryPlay)
      window.removeEventListener('pageshow', tryPlay)
    }
  }, [])

  return (
    <>
      {/* The still shows until the video is really playing, which also keeps
          the browser's own play button from ever being visible. */}
      <img src={`/${name}.jpg`} alt="" className={MEDIA_CLASS} />
      <video
        ref={videoRef}
        className={`${MEDIA_CLASS} pointer-events-none ${playing ? 'opacity-100' : 'opacity-0'}`}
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
    </>
  )
}
