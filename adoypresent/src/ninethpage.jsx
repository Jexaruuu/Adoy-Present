import { useEffect, useRef, useState } from 'react'

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const LETTER_LABEL = 'Another letter for you Adoy,'
const LETTER_BODY =
  'Maligayang bagong taon Adoyyy, alam ko nasabi ko na sayo lahat kaya ngayon gagamitin ko ulet yung time na ito to wish a better life para sa next year mo. Hindi ko na masyadong lalaliman Adoyyy, gusto ko lang sabihin sayo na sana wag ikaw mag bago even tho hindi pa kita nakakasama in person pero ramdam ko kung anong klaseng human being ikaw hehe. Deserve mo yung mga magagandang bagay na ikakasaya mo at sana hindi mawala yung pagiging pursigido mo para matupad lahat ng wish mo sa life. Sana lahat ng mga bagay na nakakapag bigay sayo ng lungkot at mga negative na energy is maiwan lahat sa 2026 para lagi na ikaw happy sa 2027. Para kay baby Aqui, sana lumaki syang mabait kahit na medyo makulit pa sya ngayon. Sana wag syang magkasakit and sana lumaki syang full of respect and masaya din. For your family/relatives mo naman Adoyyy sana ganun din walang mag kasakit and sana maging okay lang sila palagi. Thank you again Adoyyy kasi nakilala kita. Wag mo din kalimutan mag pray kapag may gumugulo sayo or may mga bagay na hindi mo maintindihan ah. Wishing you all the best Adoyyy and have peaceful life ngayong new year. Mag-iingat kayo palagi Adoyyy ha. Again kahit anong mangyare tandaan mo na mahalaga ka palagi.'

const LETTER_BG_IMAGE = 'bluepaper.png'
const CORNER_IMAGE = 'scubacat.gif'
const SIDE_GIF_IMAGE = 'casplayer.gif'
const SIDE_AUDIO_FILE = 'ny.mp3'

function FireworksBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let animationFrameId
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      if (!canvas) return
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const palette = ['#67e8f9', '#38bdf8', '#60a5fa', '#818cf8', '#a5f3fc', '#e0f2fe']
    const patterns = ['halo', 'spiral', 'crown', 'willow']
    const rockets = []
    const particles = []
    const rings = []
    const maxParticles = 360

    const createRocket = () => {
      if (rockets.length >= 4) return
      const color = palette[Math.floor(Math.random() * palette.length)]
      const pattern = patterns[Math.floor(Math.random() * patterns.length)]
      rockets.push({
        x: width * (0.1 + Math.random() * 0.8),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.35,
        vy: -(7 + Math.random() * 2.8),
        targetY: height * (0.12 + Math.random() * 0.34),
        color,
        pattern,
        spin: Math.random() * Math.PI * 2,
      })
    }

    const pushParticle = (p) => {
      if (particles.length >= maxParticles) return
      particles.push(p)
    }

    const explode = (x, y, baseColor, pattern, spin) => {
      rings.push({
        x,
        y,
        radius: 4,
        maxRadius: pattern === 'halo' ? 115 : 85,
        alpha: 0.75,
        color: baseColor,
      })

      if (pattern === 'halo') {
        const outerCount = 26
        for (let i = 0; i < outerCount; i++) {
          const angle = (Math.PI * 2 * i) / outerCount
          const speed = 3.8
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.017,
            size: 2.2,
            color: baseColor,
            drag: 0.975,
            gravity: 0.035,
            kind: 'dot',
          })
        }
        const innerCount = 14
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount + 0.2
          const speed = 1.9
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.022,
            size: 1.7,
            color: '#e0f2fe',
            drag: 0.97,
            gravity: 0.03,
            kind: 'dot',
          })
        }
      } else if (pattern === 'spiral') {
        const arms = 4
        const perArm = 9
        for (let a = 0; a < arms; a++) {
          const baseAngle = spin + (Math.PI * 2 * a) / arms
          for (let i = 0; i < perArm; i++) {
            const angle = baseAngle + i * 0.24
            const speed = 1.2 + i * 0.42
            pushParticle({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              alpha: 1,
              decay: 0.018,
              size: 1.9,
              color: i % 2 === 0 ? baseColor : '#a5f3fc',
              drag: 0.985,
              gravity: 0.04,
              kind: 'streak',
            })
          }
        }
      } else if (pattern === 'crown') {
        for (let i = 0; i < SPARK_ANGLES.length; i++) {
          const rad = (SPARK_ANGLES[i] * Math.PI) / 180
          const speed = 4.6
          pushParticle({
            x,
            y,
            vx: Math.cos(rad) * speed,
            vy: Math.sin(rad) * speed,
            alpha: 1,
            decay: 0.015,
            size: 2.3,
            color: '#e0f2fe',
            drag: 0.98,
            gravity: 0.06,
            kind: 'streak',
            subBurst: true,
          })
        }
        for (let i = 0; i < 16; i++) {
          const rad = (Math.PI * 2 * i) / 16
          const speed = 2.2
          pushParticle({
            x,
            y,
            vx: Math.cos(rad) * speed,
            vy: Math.sin(rad) * speed,
            alpha: 1,
            decay: 0.022,
            size: 1.6,
            color: '#818cf8',
            drag: 0.98,
            gravity: 0.04,
            kind: 'dot',
          })
        }
      } else {
        const count = 30
        for (let i = 0; i < count; i++) {
          const angle = -Math.PI * 0.92 + (Math.PI * 0.84 * i) / (count - 1)
          const speed = 2.4 + (i % 3) * 1.15
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012,
            size: 1.8,
            color: i % 2 === 0 ? '#67e8f9' : '#60a5fa',
            drag: 0.988,
            gravity: 0.095,
            kind: 'streak',
          })
        }
      }
    }

    let lastTime = performance.now()
    let launchAccumulator = 0

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2)
      lastTime = now

      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)'
      ctx.fillRect(0, 0, width, height)

      ctx.globalCompositeOperation = 'lighter'

      launchAccumulator += dt
      if (launchAccumulator >= 36) {
        launchAccumulator = 0
        createRocket()
      }

      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i]
        ring.radius += 2.6 * dt
        ring.alpha -= 0.022 * dt
        if (ring.alpha <= 0 || ring.radius >= ring.maxRadius) {
          rings.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2)
        ctx.strokeStyle = ring.color
        ctx.lineWidth = 1.4
        ctx.globalAlpha = Math.max(0, ring.alpha)
        ctx.stroke()
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.x += r.vx * dt
        r.y += r.vy * dt
        r.vy += 0.09 * dt

        ctx.beginPath()
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2)
        ctx.fillStyle = r.color
        ctx.globalAlpha = 0.92
        ctx.fill()

        ctx.beginPath()
        ctx.moveTo(r.x, r.y)
        ctx.lineTo(r.x - r.vx * 3.2, r.y - r.vy * 3.2)
        ctx.strokeStyle = '#a5f3fc'
        ctx.lineWidth = 1.6
        ctx.globalAlpha = 0.6
        ctx.stroke()

        if (r.y <= r.targetY || r.vy >= -0.5) {
          explode(r.x, r.y, r.color, r.pattern, r.spin)
          rockets.splice(i, 1)
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        const prevX = p.x
        const prevY = p.y

        p.vx *= Math.pow(p.drag, dt)
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.alpha -= p.decay * dt

        if (p.subBurst && p.alpha < 0.45) {
          p.subBurst = false
          for (let s = 0; s < 4; s++) {
            const sa = (Math.PI * 2 * s) / 4 + i
            pushParticle({
              x: p.x,
              y: p.y,
              vx: Math.cos(sa) * 1.4,
              vy: Math.sin(sa) * 1.4,
              alpha: 0.9,
              decay: 0.035,
              size: 1.4,
              color: '#67e8f9',
              drag: 0.96,
              gravity: 0.04,
              kind: 'dot',
            })
          }
        }

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.globalAlpha = Math.max(0, p.alpha)
        if (p.kind === 'streak') {
          ctx.beginPath()
          ctx.moveTo(prevX, prevY)
          ctx.lineTo(p.x, p.y)
          ctx.strokeStyle = p.color
          ctx.lineWidth = p.size
          ctx.lineCap = 'round'
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.fill()
        }
      }

      ctx.globalAlpha = 1
      animationFrameId = requestAnimationFrame(loop)
    }

    createRocket()
    createRocket()
    animationFrameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}

export default function NinethPage({ onBack }) {
  const [typedLabel, setTypedLabel] = useState('')
  const [typedBody, setTypedBody] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const letterScrollRef = useRef(null)
  const letterDragStartYRef = useRef(null)
  const letterDragStartScrollTopRef = useRef(0)
  const isLetterDraggingRef = useRef(false)

  useEffect(() => {
    let index = 0
    const intervalId = setInterval(() => {
      index += 1
      setTypedLabel(LETTER_LABEL.slice(0, index))
      if (index >= LETTER_LABEL.length) {
        clearInterval(intervalId)
      }
    }, 75)

    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (typedLabel.length < LETTER_LABEL.length) return
    let index = 0
    const intervalId = setInterval(() => {
      index += 1
      setTypedBody(LETTER_BODY.slice(0, index))
      if (index >= LETTER_BODY.length) {
        clearInterval(intervalId)
      }
    }, 28)

    return () => clearInterval(intervalId)
  }, [typedLabel])

  useEffect(() => {
    const audio = new Audio(SIDE_AUDIO_FILE)
    audio.loop = false
    audioRef.current = audio

    const handleEnded = () => setIsPlaying(false)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('ended', handleEnded)
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const handleTogglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  const handleLetterPointerDown = (e) => {
    if (!letterScrollRef.current) return
    isLetterDraggingRef.current = true
    letterDragStartYRef.current = e.clientY
    letterDragStartScrollTopRef.current = letterScrollRef.current.scrollTop
  }

  const handleLetterPointerMove = (e) => {
    if (!isLetterDraggingRef.current || letterDragStartYRef.current === null || !letterScrollRef.current) return
    const deltaY = e.clientY - letterDragStartYRef.current
    letterScrollRef.current.scrollTop = letterDragStartScrollTopRef.current - deltaY
  }

  const handleLetterPointerUp = () => {
    isLetterDraggingRef.current = false
    letterDragStartYRef.current = null
  }

  return (
    <div className="relative h-dvh min-h-dvh w-full overflow-hidden flex flex-col items-center justify-center gap-4 sm:gap-6 bg-gradient-to-b from-indigo-950 via-blue-950 to-slate-950 text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center">
      <style>{`
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes pointerFloatUp {
          0%, 100% {
            transform: translateY(2px);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-5px);
            opacity: 1;
          }
        }
        .pointer-float-up {
          animation: pointerFloatUp 1.35s ease-in-out infinite;
        }
        @keyframes audioWave {
          0%, 100% {
            transform: scaleY(0.45);
          }
          50% {
            transform: scaleY(1);
          }
        }
        .audio-bar {
          transform-origin: bottom;
          animation: audioWave 0.9s ease-in-out infinite;
        }
      `}</style>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <FireworksBackground />
      </div>

      <img
        src={CORNER_IMAGE}
        alt="Lower right decoration"
        className="pointer-events-none fixed bottom-2 right-3 sm:bottom-3 sm:right-5 z-20 h-28 w-28 sm:h-40 sm:w-40 md:h-48 md:w-48 object-contain drop-shadow-[0_8px_16px_rgba(2,6,23,0.75)] select-none"
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-3 sm:gap-4 px-2 sm:px-4 -translate-y-4 sm:-translate-y-6">
        <div className="flex flex-col items-center gap-1.5 sm:gap-2 translate-y-4 sm:translate-y-6 mb-10 sm:mb-14">
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight text-white drop-shadow-[0_0_20px_rgba(125,211,252,0.35)]">
            Have A Happy Happy Happy New Year Adoy
          </h1>
          <p className="max-w-xs sm:max-w-lg text-xs sm:text-sm md:text-base leading-snug text-sky-100/85">
            You're the best always, Adoy.
          </p>
        </div>

        <div className="relative my-1 flex w-full max-w-4xl flex-col md:flex-row items-center justify-center gap-4 md:gap-8 p-1 sm:p-2">
          <div className="flex shrink-0 flex-col items-center gap-2.5 z-20">
            <img
              src={SIDE_GIF_IMAGE}
              alt="Music decoration"
              className="h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 object-contain drop-shadow-[0_8px_18px_rgba(2,6,23,0.75)] select-none"
            />
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              aria-pressed={isPlaying}
              className={`group relative inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md active:scale-95 transition-all duration-200 cursor-pointer ${
                isPlaying
                  ? 'border-cyan-200/90 bg-gradient-to-r from-cyan-400/35 via-sky-500/40 to-blue-600/40 text-white shadow-[0_0_26px_rgba(103,232,249,0.5),inset_0_1px_0_rgba(255,255,255,0.35)]'
                  : 'border-sky-300/45 bg-slate-950/65 text-sky-100 shadow-[0_6px_20px_rgba(2,6,23,0.6),inset_0_1px_0_rgba(125,211,252,0.2)] hover:border-cyan-200/80 hover:bg-sky-950/75 hover:text-white'
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  isPlaying
                    ? 'bg-cyan-300/25 text-cyan-100'
                    : 'bg-sky-400/20 text-cyan-200 group-hover:bg-sky-400/30'
                }`}
              >
                {isPlaying ? (
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    <span className="h-3 w-0.5 rounded-full bg-current" />
                    <span className="h-3 w-0.5 rounded-full bg-current" />
                  </span>
                ) : (
                  <span className="ml-0.5 text-[11px] leading-none" aria-hidden="true">
                    ▶
                  </span>
                )}
              </span>
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
              {isPlaying && (
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  <span className="audio-bar h-full w-[2px] rounded-full bg-cyan-200" style={{ animationDelay: '0ms' }} />
                  <span className="audio-bar h-full w-[2px] rounded-full bg-sky-200" style={{ animationDelay: '180ms' }} />
                  <span className="audio-bar h-full w-[2px] rounded-full bg-cyan-100" style={{ animationDelay: '360ms' }} />
                </span>
              )}
            </button>
            <div className="flex flex-col items-center leading-tight text-sky-200 drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
              <span className="pointer-float-up text-sm sm:text-base font-bold text-cyan-200">↑</span>
              <span className="text-[10px] sm:text-xs font-medium text-sky-100/90">
                Play this while reading <br />(listen until the end)
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col items-center justify-center translate-y-4 sm:translate-y-6">
            <div className="relative flex h-[17rem] sm:h-[23.5rem] md:h-[25rem] w-full max-w-5xl shrink-0 items-start justify-center px-16 pt-4 sm:px-36 sm:pt-6 md:px-44 md:pt-8">
              <img
                src={LETTER_BG_IMAGE}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-x-[1.7] scale-y-[1.48] sm:scale-x-[2.0] sm:scale-y-[1.58] object-contain opacity-100 select-none"
              />
              <div
                ref={letterScrollRef}
                onPointerDown={handleLetterPointerDown}
                onPointerMove={handleLetterPointerMove}
                onPointerUp={handleLetterPointerUp}
                onPointerCancel={handleLetterPointerUp}
                className="no-scrollbar relative z-10 flex h-[16rem] sm:h-[18.625rem] md:h-[21rem] w-full max-w-[16rem] sm:max-w-xs flex-col items-center justify-start gap-2 overflow-y-auto touch-pan-y cursor-grab active:cursor-grabbing select-none"
              >
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {typedLabel}
                </span>
                <p className="text-justify text-xs sm:text-sm md:text-base leading-relaxed text-sky-100/95">
                  {typedBody}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 flex items-center justify-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="group relative inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-slate-950/55 px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-sky-200/85 shadow-[0_4px_16px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(125,211,252,0.12)] backdrop-blur-md hover:border-sky-300/55 hover:bg-sky-950/70 hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400/60 group-hover:bg-sky-300 transition-colors" />
              <span>Back</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
