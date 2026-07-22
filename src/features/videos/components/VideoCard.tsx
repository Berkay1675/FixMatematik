import * as React from 'react'
import { Play } from 'lucide-react'
import ReactPlayer from 'react-player'
import type { VideoRow } from '@/types/database'
import { Card, CardContent } from '@/components/ui/card'

export function VideoCard({ video }: { video: VideoRow }) {
  const [started, setStarted] = React.useState(false)
  const [playing, setPlaying] = React.useState(false)
  const thumbnail = video.thumbnail_url ?? `https://i.ytimg.com/vi/${video.youtube_id}/hqdefault.jpg`

  return (
    <Card className="overflow-hidden py-0">
      <div className="bg-secondary relative aspect-video">
        {started ? (
          <ReactPlayer
            src={`https://www.youtube.com/watch?v=${video.youtube_id}`}
            playing={playing}
            controls
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            width="100%"
            height="100%"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setStarted(true)
              setPlaying(true)
            }}
            className="group relative block size-full"
            aria-label={`${video.title} videosunu oynat`}
          >
            <img src={thumbnail} alt={video.title} className="size-full object-cover" loading="lazy" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
              <span className="bg-primary text-primary-foreground flex size-14 items-center justify-center rounded-full shadow-glow transition-transform group-hover:scale-110">
                <Play className="ml-0.5 size-6 fill-current" />
              </span>
            </span>
          </button>
        )}
      </div>
      <CardContent className="pb-6">
        <h3 className="font-semibold">{video.title}</h3>
        {video.description ? <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{video.description}</p> : null}
      </CardContent>
    </Card>
  )
}
