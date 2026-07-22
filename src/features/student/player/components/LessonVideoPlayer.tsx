import * as React from 'react'
import ReactPlayer from 'react-player'
import { Maximize, Minimize } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

const SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const

type LessonVideoPlayerProps = {
  youtubeId: string
  startAtSeconds?: number
  onProgress: (currentSeconds: number, durationSeconds: number) => void
  onEnded?: () => void
}

export function LessonVideoPlayer({ youtubeId, startAtSeconds = 0, onProgress, onEnded }: LessonVideoPlayerProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const wrapperRef = React.useRef<HTMLDivElement>(null)
  const [speed, setSpeed] = React.useState(1)
  const [playing, setPlaying] = React.useState(true)
  const [isFullscreen, setIsFullscreen] = React.useState(false)
  const hasResumed = React.useRef(false)

  React.useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  // Reset the one-time resume flag and autoplay whenever we're handed a different lesson.
  React.useEffect(() => {
    hasResumed.current = false
    // eslint-disable-next-line react-hooks/set-state-in-effect -- new lesson should always start playing
    setPlaying(true)
  }, [youtubeId])

  function handleTimeUpdate(event: React.SyntheticEvent<HTMLVideoElement>) {
    const video = event.currentTarget
    if (!hasResumed.current) {
      hasResumed.current = true
      if (startAtSeconds > 1 && video.duration && startAtSeconds < video.duration - 5) {
        video.currentTime = startAtSeconds
        return
      }
    }
    if (video.duration) onProgress(video.currentTime, video.duration)
  }

  function changeSpeed(rate: number) {
    setSpeed(rate)
    if (videoRef.current) videoRef.current.playbackRate = rate
  }

  async function toggleFullscreen() {
    if (!wrapperRef.current) return
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    } else {
      await wrapperRef.current.requestFullscreen()
    }
  }

  return (
    <div ref={wrapperRef} className="overflow-hidden rounded-2xl bg-black">
      <div className="aspect-video w-full">
        <ReactPlayer
          ref={videoRef}
          src={`https://www.youtube.com/watch?v=${youtubeId}`}
          controls
          playing={playing}
          width="100%"
          height="100%"
          playbackRate={speed}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={onEnded}
        />
      </div>
      <div className="flex items-center justify-between gap-2 bg-black/90 px-4 py-2.5">
        <div className="flex items-center gap-1">
          {SPEEDS.map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => changeSpeed(rate)}
              className={cn(
                'rounded-md px-2 py-1 text-xs font-medium text-white/70 transition-colors hover:text-white',
                speed === rate && 'bg-white/15 text-white',
              )}
            >
              {rate}x
            </button>
          ))}
        </div>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={toggleFullscreen}>
          {isFullscreen ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
        </Button>
      </div>
    </div>
  )
}
