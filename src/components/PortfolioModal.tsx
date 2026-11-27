import { useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import type { PortfolioCategory } from '../data/portfolioPlaylists'
import { PLAYLISTS, driveEmbedUrl, driveStreamUrl, driveThumbnailUrl } from '../data/portfolioPlaylists'

function formatTime(secs: number) {
  if (Number.isNaN(secs) || secs === Infinity) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

export function PortfolioModal({
  category,
  onClose,
}: {
  category: PortfolioCategory | null
  onClose: () => void
}) {
  const [videoIndex, setVideoIndex] = useState(0)
  const [useIframeFallback, setUseIframeFallback] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const videoRef = useRef<HTMLVideoElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const playlist = category ? PLAYLISTS[category] : null
  const activeVideo = playlist?.videos[videoIndex]

  // Reset to the first video whenever a new category is opened.
  useEffect(() => {
    setVideoIndex(0)
    setUseIframeFallback(false)
  }, [category])

  // Reset playback state whenever the active video changes. Actually loading the
  // video is declarative (src + autoPlay on the <video> tag below) so there is no
  // race between this effect and the DOM swapping from <iframe> back to <video>.
  useEffect(() => {
    setUseIframeFallback(false)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
  }, [videoIndex])

  // Body scroll lock + Escape-to-close, active whenever the modal is open.
  useEffect(() => {
    if (!category) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [category, onClose])

  if (!category || !playlist || !activeVideo) return null

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setUseIframeFallback(true))
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const seek = (e: ReactMouseEvent<HTMLDivElement>) => {
    const video = videoRef.current
    const bar = progressRef.current
    if (!video || !bar || !duration) return
    const rect = bar.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    video.currentTime = pct * duration
  }

  const progressPct = duration ? (currentTime / duration) * 100 : 0

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md animate-fade-in sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-5xl animate-scale-in flex-col overflow-hidden rounded-2xl border border-white/15 bg-black/80 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:h-[82vh] lg:flex-row"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 transition hover:rotate-90 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Player area */}
        <div className="flex min-w-0 flex-col border-white/10 bg-black lg:flex-[7] lg:border-r">
          {/* Below lg the video is pinned at the top of the modal: shrink-0 stops flex from
              squeezing it when the description or playlist is long. */}
          <div className="relative flex flex-1 items-center justify-center bg-black p-3 max-lg:shrink-0 sm:p-6">
            {!useIframeFallback ? (
              <video
                ref={videoRef}
                key={activeVideo.id}
                src={driveStreamUrl(activeVideo.id)}
                autoPlay
                playsInline
                className="max-h-[42vh] w-full rounded-lg object-contain max-lg:aspect-video lg:max-h-[58vh]"
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onError={() => setUseIframeFallback(true)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            ) : (
              <iframe
                key={activeVideo.id}
                src={driveEmbedUrl(activeVideo.id)}
                allow="autoplay"
                className="aspect-video max-h-[42vh] w-full rounded-lg border-0 lg:max-h-[58vh]"
                title={activeVideo.title}
              />
            )}

            {!useIframeFallback && (
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-xl bg-gradient-to-t from-black/90 to-black/40 px-4 py-3 sm:inset-x-6 sm:bottom-6">
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  onClick={togglePlay}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/15"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>

                <div
                  ref={progressRef}
                  onClick={seek}
                  className="h-1.5 flex-1 cursor-pointer rounded-full bg-white/20"
                >
                  <div
                    className="h-full rounded-full bg-white transition-[width]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <span className="shrink-0 font-inter text-[11px] text-white/70">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                <button
                  type="button"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  onClick={toggleMute}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/15"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            )}
          </div>

          <div className="px-5 pb-5 max-lg:min-h-0 max-lg:max-h-[20vh] max-lg:overflow-y-auto sm:px-8 sm:pb-8">
            <h3 className="font-podium text-xl uppercase text-white sm:text-2xl">{activeVideo.title}</h3>
            <p className="mt-1.5 font-inter text-sm leading-relaxed text-white/60">{activeVideo.desc}</p>
          </div>
        </div>

        {/* Playlist sidebar */}
        {/* min-h floor stops the playlist collapsing under its own heading on short
            (landscape phone) viewports, where it used to be squeezed to zero height. */}
        <div className="flex min-h-0 flex-col p-5 max-lg:min-h-36 max-lg:grow sm:p-6 lg:flex-[3]">
          <h3 className="shrink-0 border-b border-white/10 pb-3 font-inter text-sm font-semibold uppercase tracking-wide text-white">
            {playlist.name}
          </h3>

          <div className="mt-4 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
            {playlist.videos.map((video, i) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setVideoIndex(i)}
                className={`flex shrink-0 gap-3 rounded-xl border p-2.5 text-left transition ${
                  i === videoIndex
                    ? 'border-white/40 bg-white/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-md bg-black">
                  <img
                    src={driveThumbnailUrl(video.id)}
                    alt={video.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-3.5 w-3.5 fill-white text-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="line-clamp-2 font-inter text-xs font-semibold text-white">{video.title}</h4>
                  <span className="mt-1 block font-inter text-[11px] text-white/50">
                    {video.duration} / {playlist.typeLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
