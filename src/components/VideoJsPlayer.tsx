import { useEffect, useRef } from 'react'
import videojs from 'video.js'
import type Player from 'video.js/dist/types/player'
import 'video.js/dist/video-js.css'

type VideoJsPlayerProps = {
  src: string
  poster?: string
  className?: string
}

export function VideoJsPlayer({ src, poster, className }: VideoJsPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const playerRef = useRef<Player | null>(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const player = videojs(el, {
      controls: true,
      responsive: true,
      fluid: true,
      sources: [{ src, type: 'video/mp4' }],
      poster,
    })
    playerRef.current = player

    return () => {
      if (player && !player.isDisposed()) {
        player.dispose()
      }
      playerRef.current = null
    }
  }, [src, poster])

  return (
    <div data-vjs-player className={className}>
      <video
        ref={videoRef}
        className="video-js vjs-big-play-centered"
        playsInline
      />
    </div>
  )
}
