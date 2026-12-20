import { useEffect, useState } from 'react'
import ThirdPage from './thirdpage'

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

const CAT_GIFS = [
  { image: 'blackcat.gif', alt: 'Black cat' },
  { image: 'garfieldcat.gif', alt: 'Garfield cat' },
  { image: 'greycat.gif', alt: 'Grey cat' },
  { image: 'greywhitecat.gif', alt: 'Grey White cat' },
  { image: 'owlcat.gif', alt: 'Owl cat' },
  { image: 'whitecat.gif', alt: 'White cat' },
]

const LEFT_SHELF_SLOTS = [
  {
    id: 'left-1',
    bottomClass: 'bottom-48 sm:bottom-56 md:bottom-64',
    leftClass: 'left-2 sm:left-4 md:left-6',
    ropeHeight: 'h-36 sm:h-44',
    delay: '0s',
  },
  {
    id: 'left-2',
    bottomClass: 'bottom-28 sm:bottom-32 md:bottom-36',
    leftClass: 'left-10 sm:left-16 md:left-24',
    ropeHeight: 'h-20 sm:h-24',
    delay: '-1.2s',
  },
  {
    id: 'left-3',
    bottomClass: 'bottom-6 sm:bottom-8 md:bottom-10',
    leftClass: 'left-2 sm:left-6 md:left-10',
    ropeHeight: 'h-4 sm:h-6',
    delay: '-2.1s',
  },
]

const RIGHT_SHELF_SLOTS = [
  {
    id: 'right-1',
    bottomClass: 'bottom-48 sm:bottom-56 md:bottom-64',
    rightClass: 'right-2 sm:right-4 md:right-6',
    ropeHeight: 'h-36 sm:h-44',
    delay: '-0.7s',
  },
  {
    id: 'right-2',
    bottomClass: 'bottom-28 sm:bottom-32 md:bottom-36',
    rightClass: 'right-10 sm:right-16 md:right-24',
    ropeHeight: 'h-20 sm:h-24',
    delay: '-1.8s',
  },
  {
    id: 'right-3',
    bottomClass: 'bottom-6 sm:bottom-8 md:bottom-10',
    rightClass: 'right-2 sm:right-6 md:right-10',
    ropeHeight: 'h-4 sm:h-6',
    delay: '-2.6s',
  },
]

function shuffleArray(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildRandomizedShelves() {
  const shuffledCats = shuffleArray(CAT_GIFS)
  const shuffledLeftSlots = shuffleArray(LEFT_SHELF_SLOTS)
  const shuffledRightSlots = shuffleArray(RIGHT_SHELF_SLOTS)

  const leftShelves = shuffledLeftSlots.map((slot, idx) => ({
    ...slot,
    ...shuffledCats[idx],
  }))

  const rightShelves = shuffledRightSlots.map((slot, idx) => ({
    ...slot,
    ...shuffledCats[idx + 3],
  }))

  return { leftShelves, rightShelves }
}

const DEFAULT_PREFIX_TEXT = 'Do you want to open the present, '
const YES_PREFIX_TEXT = 'Hmmmm... Are you sure, '
const NO_PREFIX_TEXT = 'Please open the present, '
const NAMES = ['Adoy?', 'Aila Medel?', 'Yoda?', 'Jergen?']
const SAD_NAMES = ['Adoy :(', 'Aila Medel :(', 'Yoda :(', 'Jergen :(']

const DEFAULT_PRESENT_IMAGE = 'bluebox.png'
const YES_PRESENT_IMAGE = 'peekingcat.gif'
const NO_PRESENT_IMAGE = 'bawowcat.gif'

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

export default function SecondPage({ onYes, onNo, onBack, onNext }) {
  const [{ leftShelves, rightShelves }] = useState(() => buildRandomizedShelves())
  const [choice, setChoice] = useState('default')
  const [showThirdPage, setShowThirdPage] = useState(false)
  const [typedPrefix, setTypedPrefix] = useState('')
  const [prefixDone, setPrefixDone] = useState(false)
  const [nameIndex, setNameIndex] = useState(0)
  const [typedName, setTypedName] = useState('')
  const [isDeletingName, setIsDeletingName] = useState(false)

  const activePrefixText =
    choice === 'yes'
      ? YES_PREFIX_TEXT
      : choice === 'no'
        ? NO_PREFIX_TEXT
        : DEFAULT_PREFIX_TEXT

  const activeNames = choice === 'no' ? SAD_NAMES : NAMES

  const activeImage =
    choice === 'yes'
      ? YES_PRESENT_IMAGE
      : choice === 'no'
        ? NO_PRESENT_IMAGE
        : DEFAULT_PRESENT_IMAGE

  useEffect(() => {
    setTypedPrefix('')
    setPrefixDone(false)
  }, [activePrefixText])

  useEffect(() => {
    setTypedName('')
    setIsDeletingName(false)
  }, [choice])

  useEffect(() => {
    if (prefixDone || showThirdPage) return
    if (typedPrefix.length < activePrefixText.length) {
      const timer = setTimeout(() => {
        setTypedPrefix(activePrefixText.slice(0, typedPrefix.length + 1))
      }, 65)
      return () => clearTimeout(timer)
    }
    const doneTimer = setTimeout(() => {
      setPrefixDone(true)
    }, 250)
    return () => clearTimeout(doneTimer)
  }, [typedPrefix, prefixDone, activePrefixText, showThirdPage])

  useEffect(() => {
    if (!prefixDone || showThirdPage) return
    const currentName = activeNames[nameIndex % activeNames.length]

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
      setNameIndex((prev) => (prev + 1) % activeNames.length)
    }
  }, [prefixDone, nameIndex, typedName, isDeletingName, activeNames, showThirdPage])

  const handleYesClick = () => {
    if (choice === 'yes') {
      if (onYes) onYes()
      if (onNext) {
        onNext()
      } else {
        setShowThirdPage(true)
      }
      return
    }
    setChoice('yes')
  }

  const handleNoClick = () => {
    setChoice('no')
    if (onNo) onNo()
  }

  const handleOkayClick = () => {
    setChoice('default')
  }

  if (showThirdPage) {
    return (
      <ThirdPage
        onBack={() => {
          setShowThirdPage(false)
          setChoice('default')
        }}
        onNext={onBack}
      />
    )
  }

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
      `}</style>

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
        {leftShelves.map((shelf) => (
          <HangingCatShelf key={shelf.id} shelf={shelf} lookDirection="right" />
        ))}
        {rightShelves.map((shelf) => (
          <HangingCatShelf key={shelf.id} shelf={shelf} lookDirection="left" />
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-3 sm:gap-4 px-2 sm:px-4">
        <h1 className="min-h-[4.5rem] sm:min-h-[5.5rem] text-xl sm:text-3xl md:text-4xl font-bold leading-snug text-white drop-shadow-[0_0_20px_rgba(125,211,252,0.35)]">
          <span className="block">{typedPrefix}</span>
          <span className="block text-sky-300">
            {typedName}
            <span className="typewriter-cursor text-sky-200">|</span>
          </span>
        </h1>

        <img
          src={activeImage}
          alt="Christmas present box"
          className="my-1 h-52 w-52 sm:h-72 sm:w-72 md:h-80 md:w-80 max-w-full object-contain drop-shadow-[0_14px_28px_rgba(2,6,23,0.65)]"
        />

        <div className="mt-2 flex items-center justify-center gap-3">
          {choice === 'no' ? (
            <button
              type="button"
              onClick={handleOkayClick}
              className="group relative inline-flex items-center gap-2 rounded-xl border border-sky-300/45 bg-gradient-to-r from-sky-500/25 via-cyan-400/25 to-blue-600/25 px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide text-sky-100 shadow-[0_4px_20px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md hover:border-cyan-200/75 hover:from-sky-400/35 hover:to-blue-500/35 hover:text-white hover:shadow-[0_6px_24px_rgba(125,211,252,0.4)] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9] group-hover:scale-125 transition-transform" />
              <span>Okay</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleNoClick}
                className="group relative inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-slate-950/55 px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-sky-200/85 shadow-[0_4px_16px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(125,211,252,0.12)] backdrop-blur-md hover:border-sky-300/55 hover:bg-sky-950/70 hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400/60 group-hover:bg-sky-300 transition-colors" />
                <span>No</span>
              </button>

              <button
                type="button"
                onClick={handleYesClick}
                className="group relative inline-flex items-center gap-2 rounded-xl border border-cyan-300/50 bg-gradient-to-r from-sky-500/30 via-blue-500/30 to-indigo-500/30 px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-[0_4px_20px_rgba(56,189,248,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md hover:border-cyan-200/80 hover:from-sky-400/45 hover:to-blue-500/45 hover:shadow-[0_6px_24px_rgba(125,211,252,0.45)] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc] group-hover:scale-125 transition-transform" />
                <span>Yes</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
