import { useEffect, useRef, useState } from 'react'

const TRACKS = [
  {
    title: 'Kahel Na Langit',
    artist: 'Maki',
    src: 'kahel-na-langit.mp3',
    cover: 'kahel-na-langit.jpg',
  },
  {
    title: 'Anything 4 U',
    artist: 'Lany',
    src: 'anything4u.mp3',
    cover: 'mamasboy.jpg',
  },
  {
    title: 'Daisies',
    artist: 'Justin Bieber',
    src: 'daisies.mp3',
    cover: 'daisies.png',
  },
  {
    title: 'You!',
    artist: 'Lany',
    src: 'you!.mp3',
    cover: 'mamasboy.jpg',
  },
  {
    title: 'Forever',
    artist: 'Chris Brown',
    src: 'forever.mp3',
    cover: 'forever.jpg',
  },
  {
    title: 'Ilysb',
    artist: 'Lany',
    src: 'ilysb.mp3',
    cover: 'ilysb.jpg',
  },
  {
    title: 'Open Arms',
    artist: 'SZA ft. Travis Scott',
    src: 'openarms.mp3',
    cover: 'openarms.jpg',
  },
  {
    title: 'Stuck',
    artist: 'Lany',
    src: 'stuck.mp3',
    cover: 'stuck.jpg',
  },
  {
    title: 'Still Into You',
    artist: 'Paramore',
    src: 'stillintoyou.mp3',
    cover: 'stillintoyou.jpg',
  },
  {
    title: 'Prettiest Thing I`ve Ever Seen',
    artist: 'Lany',
    src: 'pties.mp3',
    cover: 'pties.jpg',
  },
  {
    title: 'Para Bang',
    artist: 'Mariah Deborah',
    src: 'parabang.mp3',
    cover: 'parabang.jpg',
  },
]

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [isMinimized, setIsMinimized] = useState(false)
  const [showPlaylist, setShowPlaylist] = useState(false)

  const currentTrack = TRACKS[trackIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = isMuted || volume === 0
  }, [volume, isMuted])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [isPlaying, trackIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const tryAutoplay = () => {
      if (!isPlaying) return
      audio.play().catch(() => {})
    }

    tryAutoplay()

    const handleFirstInteraction = () => {
      if (isPlaying && audio.paused) {
        audio.play().catch(() => {})
      }
    }

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true })
    window.addEventListener('keydown', handleFirstInteraction, { once: true })

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }
  }, [isPlaying])

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev)
  }

  const handlePrev = () => {
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length)
  }

  const handleNext = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length)
  }

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false)
      if (volume === 0) setVolume(0.8)
    } else {
      setIsMuted(true)
    }
  }

  const handleVolumeChange = (e) => {
    const nextVolume = parseFloat(e.target.value)
    setVolume(nextVolume)
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false)
    }
  }

  const handleSelectTrack = (index) => {
    setTrackIndex(index)
    setIsPlaying(true)
  }

  const handleMinimize = () => {
    setShowPlaylist(false)
    setIsMinimized(true)
  }

  return (
    <div className="fixed right-3 top-3 sm:right-5 sm:top-5 z-50 select-none flex flex-col items-end gap-2">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        autoPlay
        onEnded={handleNext}
        preload="auto"
      />

      {isMinimized ? (
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          aria-label="Open music player menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-300/30 bg-transparent text-sky-100 hover:border-sky-300/60 hover:text-white transition cursor-pointer"
        >
          ☰
        </button>
      ) : (
        <>
          <div className="flex items-center gap-2 rounded-full border border-sky-300/30 bg-transparent px-3 py-1.5 text-white">
            <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-sky-200/35 bg-transparent">
              <img
                src={currentTrack.cover}
                alt={`${currentTrack.title} cover art`}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0 max-w-[6.5rem] sm:max-w-[8.5rem] text-left leading-tight">
              <div className="truncate text-[11px] sm:text-xs font-semibold text-sky-100">
                {currentTrack.title}
              </div>
              <div className="truncate text-[10px] text-sky-300/80">
                {currentTrack.artist}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-sky-200 hover:bg-sky-400/15 hover:text-white transition cursor-pointer"
              >
                ⏮
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/45 bg-transparent text-[11px] font-bold text-sky-100 hover:bg-sky-400/15 transition cursor-pointer"
              >
                {isPlaying ? '⏸' : '▶'}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-sky-200 hover:bg-sky-400/15 hover:text-white transition cursor-pointer"
              >
                ⏭
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-sky-200 hover:bg-sky-400/15 hover:text-white transition cursor-pointer"
              >
                {isMuted || volume === 0 ? '🔇' : '🔊'}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume control"
                className="h-1 w-12 sm:w-14 accent-sky-300 cursor-pointer"
              />

              <button
                type="button"
                onClick={() => setShowPlaylist((prev) => !prev)}
                aria-label="Toggle playlist"
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs transition cursor-pointer ${
                  showPlaylist
                    ? 'bg-sky-400/20 text-white'
                    : 'text-sky-200 hover:bg-sky-400/15 hover:text-white'
                }`}
              >
                ♫
              </button>

              <button
                type="button"
                onClick={handleMinimize}
                aria-label="Minimize music player"
                className="flex h-6 w-6 items-center justify-center rounded-full text-xs text-sky-200 hover:bg-sky-400/15 hover:text-white transition cursor-pointer"
              >
                ☰
              </button>
            </div>
          </div>

          {showPlaylist && (
            <div className="w-64 sm:w-72 rounded-2xl bg-transparent p-2 text-white">
              <div className="mb-1.5 flex items-center justify-between px-2 pt-0.5 text-[11px] font-semibold text-sky-200">
                <span>Playlist</span>
                <span className="text-[10px] font-normal text-sky-300/70">
                  {TRACKS.length} songs
                </span>
              </div>
              <div
                className="flex max-h-[12.25rem] flex-col gap-1 overflow-y-auto pr-0.5"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {TRACKS.map((track, index) => {
                  const isActive = index === trackIndex
                  return (
                    <button
                      key={`${track.src}-${index}`}
                      type="button"
                      onClick={() => handleSelectTrack(index)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition cursor-pointer ${
                        isActive
                          ? 'bg-sky-400/15'
                          : 'hover:bg-sky-400/10'
                      }`}
                    >
                      <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-sky-200/30">
                        <img
                          src={track.cover}
                          alt={`${track.title} cover art`}
                          draggable={false}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 leading-tight">
                        <div
                          className={`truncate text-[11px] font-semibold ${
                            isActive ? 'text-white' : 'text-sky-100'
                          }`}
                        >
                          {track.title}
                        </div>
                        <div className="truncate text-[10px] text-sky-300/80">
                          {track.artist}
                        </div>
                      </div>
                      {isActive && (
                        <span className="text-[10px] text-sky-200">
                          {isPlaying ? '▶' : '⏸'}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
