import { useEffect, useRef, useState } from 'react'
import NinethPage from './ninethpage'

const SNOWFLAKES = [
  { left: '2%', size: 'text-xs', duration: '8s', delay: '0s', opacity: 'opacity-45' },
  { left: '5%', size: 'text-base', duration: '11s', delay: '-3s', opacity: 'opacity-70' },
  { left: '8%', size: 'text-sm', duration: '9.5s', delay: '-6s', opacity: 'opacity-60' },
  { left: '11%', size: 'text-lg', duration: '13s', delay: '-1.5s', opacity: 'opacity-80' },
  { left: '14%', size: 'text-xs', duration: '10s', delay: '-8s', opacity: 'opacity-50' },
  { left: '17%', size: 'text-base', duration: '12s', delay: '-4s', opacity: 'opacity-75' },
  { left: '20%', size: 'text-sm', duration: '8.5s', delay: '-7s', opacity: 'opacity-65' },
  { left: '23%', size: 'text-lg', duration: '14s', delay: '-2s', opacity: 'opacity-80' },
  { left: '26%', size: 'text-xs', duration: '9s', delay: '-5s', opacity: 'opacity-55' },
  { left: '29%', size: 'text-base', duration: '11.5s', delay: '-9s', opacity: 'opacity-70' },
  { left: '32%', size: 'text-sm', duration: '10.5s', delay: '-2.5s', opacity: 'opacity-60' },
  { left: '35%', size: 'text-lg', duration: '13.5s', delay: '-6.5s', opacity: 'opacity-85' },
  { left: '38%', size: 'text-xs', duration: '12.5s', delay: '-10s', opacity: 'opacity-50' },
  { left: '41%', size: 'text-sm', duration: '9s', delay: '-4.5s', opacity: 'opacity-65' },
  { left: '44%', size: 'text-base', duration: '11s', delay: '-7.5s', opacity: 'opacity-75' },
  { left: '47%', size: 'text-xs', duration: '10s', delay: '-3.5s', opacity: 'opacity-55' },
  { left: '50%', size: 'text-lg', duration: '14.5s', delay: '-1s', opacity: 'opacity-80' },
  { left: '53%', size: 'text-sm', duration: '8.5s', delay: '-5.5s', opacity: 'opacity-60' },
  { left: '56%', size: 'text-base', duration: '12s', delay: '-8.5s', opacity: 'opacity-70' },
  { left: '59%', size: 'text-xs', duration: '9.5s', delay: '-2s', opacity: 'opacity-50' },
  { left: '62%', size: 'text-lg', duration: '13s', delay: '-6s', opacity: 'opacity-85' },
  { left: '65%', size: 'text-sm', duration: '10.5s', delay: '-9.5s', opacity: 'opacity-65' },
  { left: '68%', size: 'text-base', duration: '11.5s', delay: '-4s', opacity: 'opacity-75' },
  { left: '71%', size: 'text-xs', duration: '8s', delay: '-7s', opacity: 'opacity-55' },
  { left: '74%', size: 'text-lg', duration: '14s', delay: '-1.5s', opacity: 'opacity-80' },
  { left: '77%', size: 'text-sm', duration: '9.5s', delay: '-5s', opacity: 'opacity-60' },
  { left: '80%', size: 'text-base', duration: '12.5s', delay: '-8s', opacity: 'opacity-70' },
  { left: '83%', size: 'text-xs', duration: '10s', delay: '-3s', opacity: 'opacity-50' },
  { left: '86%', size: 'text-lg', duration: '13.5s', delay: '-6.5s', opacity: 'opacity-80' },
  { left: '89%', size: 'text-sm', duration: '11s', delay: '-9s', opacity: 'opacity-65' },
  { left: '92%', size: 'text-base', duration: '9s', delay: '-2.5s', opacity: 'opacity-75' },
  { left: '95%', size: 'text-xs', duration: '12s', delay: '-4.5s', opacity: 'opacity-55' },
  { left: '98%', size: 'text-sm', duration: '10.5s', delay: '-7.5s', opacity: 'opacity-60' },
  { left: '4%', size: 'text-xs', duration: '13s', delay: '-11s', opacity: 'opacity-45' },
  { left: '15%', size: 'text-sm', duration: '11.5s', delay: '-9.5s', opacity: 'opacity-60' },
  { left: '27%', size: 'text-base', duration: '10s', delay: '-6s', opacity: 'opacity-70' },
  { left: '39%', size: 'text-xs', duration: '14s', delay: '-3.5s', opacity: 'opacity-50' },
  { left: '51%', size: 'text-base', duration: '9.5s', delay: '-8.5s', opacity: 'opacity-75' },
  { left: '63%', size: 'text-xs', duration: '12s', delay: '-1.5s', opacity: 'opacity-55' },
  { left: '75%', size: 'text-sm', duration: '11s', delay: '-10.5s', opacity: 'opacity-65' },
  { left: '87%', size: 'text-xs', duration: '8.5s', delay: '-5.5s', opacity: 'opacity-50' },
  { left: '94%', size: 'text-lg', duration: '13s', delay: '-7s', opacity: 'opacity-75' },
]

const SNOW_DOTS = [
  { left: '3%', size: 'w-1 h-1', duration: '7s', delay: '-1s', opacity: 'opacity-60' },
  { left: '9%', size: 'w-1.5 h-1.5', duration: '9s', delay: '-4s', opacity: 'opacity-70' },
  { left: '16%', size: 'w-1 h-1', duration: '8s', delay: '-2s', opacity: 'opacity-50' },
  { left: '22%', size: 'w-2 h-2', duration: '11s', delay: '-6s', opacity: 'opacity-65' },
  { left: '28%', size: 'w-1 h-1', duration: '7.5s', delay: '-3s', opacity: 'opacity-55' },
  { left: '34%', size: 'w-1.5 h-1.5', duration: '10s', delay: '-8s', opacity: 'opacity-75' },
  { left: '40%', size: 'w-1 h-1', duration: '8.5s', delay: '-5s', opacity: 'opacity-60' },
  { left: '46%', size: 'w-2 h-2', duration: '12s', delay: '-1.5s', opacity: 'opacity-70' },
  { left: '52%', size: 'w-1 h-1', duration: '7s', delay: '-7s', opacity: 'opacity-50' },
  { left: '58%', size: 'w-1.5 h-1.5', duration: '9.5s', delay: '-3.5s', opacity: 'opacity-75' },
  { left: '64%', size: 'w-1 h-1', duration: '8s', delay: '-6.5s', opacity: 'opacity-60' },
  { left: '70%', size: 'w-2 h-2', duration: '11.5s', delay: '-2.5s', opacity: 'opacity-65' },
  { left: '76%', size: 'w-1 h-1', duration: '7.5s', delay: '-9s', opacity: 'opacity-55' },
  { left: '82%', size: 'w-1.5 h-1.5', duration: '10.5s', delay: '-4.5s', opacity: 'opacity-70' },
  { left: '88%', size: 'w-1 h-1', duration: '8.5s', delay: '-7.5s', opacity: 'opacity-60' },
  { left: '96%', size: 'w-1.5 h-1.5', duration: '9s', delay: '-5.5s', opacity: 'opacity-75' },
]

const LEFT_CAT_SHELVES = [
  {
    id: 'left-1',
    image: 'blackcat.gif',
    alt: 'Black cat',
    bottomClass: 'bottom-48 sm:bottom-56 md:bottom-64',
    leftClass: 'left-2 sm:left-4 md:left-6',
    ropeHeight: 'h-36 sm:h-44',
    delay: '0s',
  },
  {
    id: 'left-2',
    image: 'garfieldcat.gif',
    alt: 'Garfield cat',
    bottomClass: 'bottom-28 sm:bottom-32 md:bottom-36',
    leftClass: 'left-10 sm:left-16 md:left-24',
    ropeHeight: 'h-20 sm:h-24',
    delay: '-1.2s',
  },
  {
    id: 'left-3',
    image: 'greycat.gif',
    alt: 'Grey cat',
    bottomClass: 'bottom-6 sm:bottom-8 md:bottom-10',
    leftClass: 'left-2 sm:left-6 md:left-10',
    ropeHeight: 'h-4 sm:h-6',
    delay: '-2.1s',
  },
]

const RIGHT_CAT_SHELVES = [
  {
    id: 'right-1',
    image: 'greywhitecat.gif',
    alt: 'Grey White cat',
    bottomClass: 'bottom-48 sm:bottom-56 md:bottom-64',
    rightClass: 'right-2 sm:right-4 md:right-6',
    ropeHeight: 'h-36 sm:h-44',
    delay: '-0.7s',
  },
  {
    id: 'right-2',
    image: 'owlcat.gif',
    alt: 'Owl cat',
    bottomClass: 'bottom-28 sm:bottom-32 md:bottom-36',
    rightClass: 'right-10 sm:right-16 md:right-24',
    ropeHeight: 'h-20 sm:h-24',
    delay: '-1.8s',
  },
  {
    id: 'right-3',
    image: 'whitecat.gif',
    alt: 'White cat',
    bottomClass: 'bottom-6 sm:bottom-8 md:bottom-10',
    rightClass: 'right-2 sm:right-6 md:right-10',
    ropeHeight: 'h-4 sm:h-6',
    delay: '-2.6s',
  },
]

const PREFIX_TEXT = 'Merry Christmas and Happy Holidays, '
const NAMES = ['Yoda!', 'Adoy!', 'Jergen!', 'Aila Medel!']
const CENTER_IMAGE = 'xmastree.png'
const SLIDER_ICON_IMAGE = 'bluebox.png'

function getPhNewYearCountdown() {
  const now = new Date()
  const phNow = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }))
  const targetYear = phNow.getFullYear() + 1
  const phTarget = new Date(
    new Date(`${targetYear}-01-01T00:00:00+08:00`).toLocaleString('en-US', { timeZone: 'Asia/Manila' })
  )
  const diff = Math.max(0, phTarget.getTime() - phNow.getTime())

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  const isOpenWindow =
    phNow.getFullYear() === 2026 &&
    phNow.getMonth() === 11 &&
    phNow.getDate() === 31 &&
    phNow.getHours() === 23 &&
    phNow.getMinutes() === 11

  return {
    targetYear,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isOpenWindow,
  }
}

function HangingCatShelf({ shelf, lookDirection = 'right' }) {
  const flipScale = lookDirection === 'right' ? -1 : 1

  return (
    <div
      style={{ animationDelay: shelf.delay }}
      className={`cat-shelf-sway pointer-events-none absolute ${shelf.bottomClass} ${shelf.leftClass || ''} ${shelf.rightClass || ''} z-10 flex flex-col items-center`}
    >
      <div className="relative flex flex-col items-center">
        {shelf.image && (
          <img
            src={shelf.image}
            alt={shelf.alt}
            style={{ transform: `scaleX(${flipScale})` }}
            className="-mb-1.5 h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14 object-contain drop-shadow-[0_6px_10px_rgba(2,6,23,0.55)]"
          />
        )}

        <div className="relative flex h-3.5 w-16 sm:h-4 sm:w-24 md:w-28 items-center justify-center rounded-full border border-sky-200/40 bg-gradient-to-b from-sky-300 via-sky-500 to-blue-700 shadow-[0_8px_22px_rgba(56,189,248,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)]">
          <div className="h-[2px] w-[82%] rounded-full bg-sky-100/75" />
          <div className="absolute -bottom-1.5 left-3 sm:left-4 h-2 w-2.5 sm:w-3 rounded-b-full bg-sky-300/90 shadow-[0_0_10px_#7dd3fc]" />
          <div className="absolute -bottom-1.5 right-3 sm:right-4 h-2 w-2.5 sm:w-3 rounded-b-full bg-sky-300/90 shadow-[0_0_10px_#7dd3fc]" />
        </div>
      </div>
    </div>
  )
}

export default function FirstPage({ onEnter }) {
  const [showNinethPage, setShowNinethPage] = useState(false)
  const [typedPrefix, setTypedPrefix] = useState('')
  const [prefixDone, setPrefixDone] = useState(false)
  const [nameIndex, setNameIndex] = useState(0)
  const [typedName, setTypedName] = useState('')
  const [isDeletingName, setIsDeletingName] = useState(false)
  const [dragX, setDragX] = useState(0)
  const [maxDrag, setMaxDrag] = useState(110)
  const [isDragging, setIsDragging] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [countdown, setCountdown] = useState(() => getPhNewYearCountdown())

  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const startXRef = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getPhNewYearCountdown())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const updateMaxDrag = () => {
      if (!trackRef.current || !thumbRef.current) return
      const trackWidth = trackRef.current.clientWidth
      const thumbWidth = thumbRef.current.clientWidth
      setMaxDrag(Math.max(0, trackWidth - thumbWidth))
    }

    updateMaxDrag()
    window.addEventListener('resize', updateMaxDrag)
    return () => window.removeEventListener('resize', updateMaxDrag)
  }, [])

  useEffect(() => {
    if (prefixDone) return
    if (typedPrefix.length < PREFIX_TEXT.length) {
      const timer = setTimeout(() => {
        setTypedPrefix(PREFIX_TEXT.slice(0, typedPrefix.length + 1))
      }, 65)
      return () => clearTimeout(timer)
    }
    const doneTimer = setTimeout(() => {
      setPrefixDone(true)
    }, 250)
    return () => clearTimeout(doneTimer)
  }, [typedPrefix, prefixDone])

  useEffect(() => {
    if (!prefixDone) return
    const currentName = NAMES[nameIndex]

    if (!isDeletingName && typedName.length < currentName.length) {
      const timer = setTimeout(() => {
        setTypedName(currentName.slice(0, typedName.length + 1))
      }, 110)
      return () => clearTimeout(timer)
    }

    if (!isDeletingName && typedName.length === currentName.length) {
      const pauseTimer = setTimeout(() => {
        setIsDeletingName(true)
      }, 1400)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeletingName && typedName.length > 0) {
      const deleteTimer = setTimeout(() => {
        setTypedName(currentName.slice(0, typedName.length - 1))
      }, 75)
      return () => clearTimeout(deleteTimer)
    }

    if (isDeletingName && typedName.length === 0) {
      setIsDeletingName(false)
      setNameIndex((prev) => (prev + 1) % NAMES.length)
    }
  }, [prefixDone, nameIndex, typedName, isDeletingName])

  const handlePointerDown = (e) => {
    if (unlocked) return
    setIsDragging(true)
    startXRef.current = e.clientX - dragX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!isDragging || unlocked) return
    const nextX = Math.min(Math.max(0, e.clientX - startXRef.current), maxDrag)
    setDragX(nextX)
  }

  const handlePointerUp = (e) => {
    if (!isDragging) return
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (maxDrag > 0 && dragX >= maxDrag * 0.85) {
      setDragX(maxDrag)
      setUnlocked(true)
      if (onEnter) onEnter()
    } else {
      setDragX(0)
    }
  }

  if (showNinethPage) {
    return (
      <NinethPage
        onBack={() => setShowNinethPage(false)}
        onNext={onEnter}
      />
    )
  }

  const progressRatio = maxDrag > 0 ? dragX / maxDrag : 0
  const trackWidth = trackRef.current?.clientWidth || 0
  const thumbWidth = thumbRef.current?.clientWidth || 0
  const fillWidth = trackWidth > 0 ? Math.min(trackWidth, dragX + thumbWidth / 2) : 0

  return (
    <div className="relative min-h-dvh w-full overflow-hidden flex flex-col items-center justify-center gap-4 sm:gap-6 bg-gradient-to-b from-sky-950 via-blue-950 to-indigo-950 text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center">
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(22px, 50vh, 0) rotate(180deg);
          }
          100% {
            transform: translate3d(-16px, 110vh, 0) rotate(360deg);
          }
        }
        @keyframes shelfSway {
          0%, 100% {
            transform: rotate(-1.6deg);
          }
          50% {
            transform: rotate(1.6deg);
          }
        }
        @keyframes cursorBlink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }
        @keyframes slideNudge {
          0%, 100% {
            transform: translateX(0px);
            opacity: 0.75;
          }
          50% {
            transform: translateX(6px);
            opacity: 1;
          }
        }
        .snowflake-item {
          position: absolute;
          top: -10vh;
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          pointer-events: none;
          user-select: none;
        }
        .cat-shelf-sway {
          transform-origin: top center;
          animation: shelfSway 4.5s ease-in-out infinite;
        }
        .typewriter-cursor {
          display: inline-block;
          margin-left: 2px;
          animation: cursorBlink 0.9s infinite;
        }
        .slide-hint-text {
          animation: slideNudge 1.8s ease-in-out infinite;
        }
      `}</style>

      <div className="fixed top-20 right-3 sm:top-24 sm:right-4 z-30 flex w-48 sm:w-56 flex-col gap-2 bg-transparent p-2 text-left">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-200 drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
            New Year {countdown.targetYear}
          </span>
          <span className="text-[9px] font-semibold text-sky-200 drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
            PH
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1">
          <div className="flex flex-col items-center bg-transparent py-1">
            <span className="font-mono text-xs sm:text-sm font-bold text-white leading-none drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
              {countdown.days}
            </span>
            <span className="mt-0.5 text-[8px] uppercase tracking-wider text-sky-300/90 drop-shadow-[0_2px_6px_rgba(2,6,23,0.9)]">
              Days
            </span>
          </div>
          <div className="flex flex-col items-center bg-transparent py-1">
            <span className="font-mono text-xs sm:text-sm font-bold text-white leading-none drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
              {countdown.hours}
            </span>
            <span className="mt-0.5 text-[8px] uppercase tracking-wider text-sky-300/90 drop-shadow-[0_2px_6px_rgba(2,6,23,0.9)]">
              Hrs
            </span>
          </div>
          <div className="flex flex-col items-center bg-transparent py-1">
            <span className="font-mono text-xs sm:text-sm font-bold text-white leading-none drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)]">
              {countdown.minutes}
            </span>
            <span className="mt-0.5 text-[8px] uppercase tracking-wider text-sky-300/90 drop-shadow-[0_2px_6px_rgba(2,6,23,0.9)]">
              Min
            </span>
          </div>
          <div className="flex flex-col items-center bg-transparent py-1">
            <span className="font-mono text-xs sm:text-sm font-bold text-cyan-200 leading-none drop-shadow-[0_2px_10px_rgba(103,232,249,0.5)]">
              {countdown.seconds}
            </span>
            <span className="mt-0.5 text-[8px] uppercase tracking-wider text-cyan-300 drop-shadow-[0_2px_6px_rgba(2,6,23,0.9)]">
              Sec
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={!countdown.isOpenWindow}
          onClick={() => {
            if (countdown.isOpenWindow) setShowNinethPage(true)
          }}
          className={`inline-flex w-full items-center justify-center gap-1.5 bg-transparent px-2 py-1 text-[11px] font-semibold transition-all drop-shadow-[0_2px_8px_rgba(2,6,23,0.9)] ${
            countdown.isOpenWindow
              ? 'text-cyan-200 hover:text-white active:scale-95 cursor-pointer'
              : 'text-sky-300/40 cursor-not-allowed'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              countdown.isOpenWindow
                ? 'bg-cyan-300 shadow-[0_0_8px_#67e8f9]'
                : 'bg-sky-400/35'
            }`}
          />
          <span>Open</span>
        </button>
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {SNOWFLAKES.map((flake, index) => (
          <span
            key={index}
            style={{
              left: flake.left,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
            className={`snowflake-item text-sky-200 ${flake.size} ${flake.opacity}`}
          >
            ❄
          </span>
        ))}
        {SNOW_DOTS.map((dot, index) => (
          <span
            key={`dot-${index}`}
            style={{
              left: dot.left,
              animationDuration: dot.duration,
              animationDelay: dot.delay,
            }}
            className={`snowflake-item rounded-full bg-white blur-[0.5px] ${dot.size} ${dot.opacity}`}
          />
        ))}
        {LEFT_CAT_SHELVES.map((shelf) => (
          <HangingCatShelf key={shelf.id} shelf={shelf} lookDirection="right" />
        ))}
        {RIGHT_CAT_SHELVES.map((shelf) => (
          <HangingCatShelf key={shelf.id} shelf={shelf} lookDirection="left" />
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-3 sm:gap-4 px-2 sm:px-4">
        <h1 className="min-h-[3.5rem] sm:min-h-[3rem] text-xl sm:text-3xl md:text-4xl font-bold leading-snug text-white drop-shadow-[0_0_20px_rgba(125,211,252,0.35)]">
          <span>{typedPrefix}</span>
          <span className="text-sky-300">{typedName}</span>
          <span className="typewriter-cursor text-sky-200">|</span>
        </h1>
        <p className="max-w-xs sm:max-w-md text-xs sm:text-sm md:text-base leading-relaxed text-sky-100/85">
          I hope this little surprise brings a smile to your face and feels how special you are always.
        </p>
        <img
          src={CENTER_IMAGE}
          alt="Christmas tree with cats playing and hanging around"
          className="my-1 h-52 w-52 sm:h-72 sm:w-72 md:h-80 md:w-80 max-w-full object-contain drop-shadow-[0_14px_28px_rgba(2,6,23,0.65)]"
        />

        <div className="mt-2 flex flex-col items-center gap-3">
          <div
            ref={trackRef}
            className="relative flex h-4 sm:h-4.5 w-36 sm:w-44 max-w-full items-center rounded-full border border-sky-200/50 bg-gradient-to-r from-sky-950/90 via-blue-900/80 to-sky-950/90 shadow-[inset_0_1px_6px_rgba(2,6,23,0.85),0_0_18px_rgba(56,189,248,0.35)] backdrop-blur-sm select-none touch-none"
          >
            <div
              style={{ width: `${fillWidth}px` }}
              className="pointer-events-none absolute left-0 top-0 bottom-0 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-200 shadow-[0_0_12px_rgba(125,211,252,0.8)] transition-none"
            />

            <span className="pointer-events-none absolute inset-x-3 flex items-center justify-between text-[8px] text-sky-200/45">
              <span>❄</span>
              <span>✦</span>
              <span>❄</span>
            </span>

            <div
              ref={thumbRef}
              role="slider"
              tabIndex={0}
              aria-label="Slide right to see present"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressRatio * 100)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{
                transform: `translate3d(${dragX}px, 0, 0)`,
                transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative z-10 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 cursor-grab active:cursor-grabbing items-center justify-center"
            >
              <img
                src={SLIDER_ICON_IMAGE}
                alt="Slide handle icon"
                draggable={false}
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain pointer-events-none drop-shadow-[0_0_10px_rgba(125,211,252,0.65)]"
              />
            </div>
          </div>

          <span
            style={{ opacity: Math.max(0.2, 1 - progressRatio * 1.2) }}
            className="slide-hint-text pointer-events-none text-xs font-medium tracking-wide text-sky-200 drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]"
          >
            ❄ Slide right to see present →
          </span>
        </div>
      </div>
    </div>
  )
}
