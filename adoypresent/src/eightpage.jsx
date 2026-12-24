import { useRef, useState } from 'react'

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

const LETTER_BG_IMAGE = 'bluescroll.png'
const ENVELOPE_IMAGE = 'blueenvelope.png'
const SEAL_IMAGE = 'blueseal.png'
const DRAG_UP_ICON_IMAGE = 'bluecandycane.png'
const CORNER_IMAGE = 'jumpingcat.gif'
const EXTRA_CORNER_IMAGE = 'playingcat.gif'

const POPUP_MESSAGE = 'Before you open the envelope, claim this first. VIP Code para sa main account mo Adoyyy. Thankyou :)'
const POPUP_CUSTOM_CODE = 'J8V4-3FDQ-64KT-MYJP'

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

export default function EightPage({ onBack, onNext }) {
  useState(() => buildRandomizedShelves())
  const [showPopup, setShowPopup] = useState(true)
  const [copied, setCopied] = useState(false)
  const [isLetterOpen, setIsLetterOpen] = useState(false)
  const [sealOffsetY, setSealOffsetY] = useState(0)
  const [isDraggingSeal, setIsDraggingSeal] = useState(false)
  const [closeOffsetY, setCloseOffsetY] = useState(0)
  const [isDraggingClose, setIsDraggingClose] = useState(false)
  const dragStartYRef = useRef(null)
  const closeDragStartYRef = useRef(null)
  const letterScrollRef = useRef(null)
  const letterDragStartYRef = useRef(null)
  const letterDragStartScrollTopRef = useRef(0)
  const isLetterDraggingRef = useRef(false)

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(POPUP_CUSTOM_CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = POPUP_CUSTOM_CODE
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const handlePopupBack = () => {
    setShowPopup(false)
    if (onBack) {
      onBack()
    }
  }

  const handleSealPointerDown = (e) => {
    if (isLetterOpen) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStartYRef.current = e.clientY
    setIsDraggingSeal(true)
  }

  const handleSealPointerMove = (e) => {
    if (!isDraggingSeal || dragStartYRef.current === null || isLetterOpen) return
    const deltaY = e.clientY - dragStartYRef.current
    const clampedOffset = Math.min(0, Math.max(-110, deltaY))
    setSealOffsetY(clampedOffset)
  }

  const handleSealPointerUp = (e) => {
    if (!isDraggingSeal) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDraggingSeal(false)
    if (sealOffsetY <= -55) {
      setIsLetterOpen(true)
      setSealOffsetY(-120)
    } else {
      setSealOffsetY(0)
    }
    dragStartYRef.current = null
  }

  const handleCloseLetter = () => {
    setIsLetterOpen(false)
    setSealOffsetY(0)
    setCloseOffsetY(0)
    if (letterScrollRef.current) {
      letterScrollRef.current.scrollTop = 0
    }
  }

  const handleClosePointerDown = (e) => {
    if (!isLetterOpen) return
    e.currentTarget.setPointerCapture(e.pointerId)
    closeDragStartYRef.current = e.clientY
    setIsDraggingClose(true)
  }

  const handleClosePointerMove = (e) => {
    if (!isDraggingClose || closeDragStartYRef.current === null || !isLetterOpen) return
    const deltaY = e.clientY - closeDragStartYRef.current
    const clampedOffset = Math.min(0, Math.max(-110, deltaY))
    setCloseOffsetY(clampedOffset)
  }

  const handleClosePointerUp = (e) => {
    if (!isDraggingClose) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDraggingClose(false)
    if (closeOffsetY <= -55) {
      handleCloseLetter()
    } else {
      setCloseOffsetY(0)
    }
    closeDragStartYRef.current = null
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
    <div
      className={`relative min-h-dvh w-full ${
        isLetterOpen ? 'h-dvh overflow-hidden' : 'overflow-hidden'
      } flex flex-col items-center justify-center gap-4 sm:gap-6 bg-gradient-to-b from-sky-950 via-blue-950 to-indigo-950 text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center`}
    >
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
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .pixel-box {
          box-shadow:
            0 0 0 3px #38bdf8,
            0 0 0 6px #0c4a6e,
            0 12px 0 6px #020617;
          image-rendering: pixelated;
        }
        .pixel-btn {
          box-shadow:
            0 0 0 2px #7dd3fc,
            0 4px 0 2px #0369a1;
        }
        .pixel-btn:active {
          transform: translateY(4px);
          box-shadow:
            0 0 0 2px #7dd3fc,
            0 0 0 2px #0369a1;
        }
      `}</style>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-sm">
          <div className="pixel-box w-full max-w-md bg-gradient-to-b from-blue-900 via-sky-950 to-indigo-950 p-5 sm:p-6 text-white font-mono">
            <div className="mb-4 flex items-center justify-between border-b-2 border-sky-400/50 pb-2">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-sky-300">
                GIFT CODE
              </span>
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="border-2 border-sky-300 bg-sky-800 px-2 py-0.5 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
              >
                X
              </button>
            </div>

            <p className="mb-4 text-xs sm:text-sm leading-relaxed text-sky-100">
              {POPUP_MESSAGE}
            </p>

            <div className="mb-5 border-2 border-cyan-400/70 bg-slate-950/90 px-3 py-3 text-left">
              <pre className="no-scrollbar overflow-x-auto text-xs sm:text-sm font-bold text-cyan-300 select-all">
                <code>{POPUP_CUSTOM_CODE}</code>
              </pre>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handlePopupBack}
                className="pixel-btn bg-slate-900 px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-sky-200 hover:bg-slate-800 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleCopyCode}
                className="pixel-btn bg-sky-600 px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-sky-500 cursor-pointer"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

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
      </div>

      {!isLetterOpen && (
        <img
          src={EXTRA_CORNER_IMAGE}
          alt="Lower left decoration"
          className="pointer-events-none fixed -bottom-3 left-3 sm:-bottom-4 sm:left-5 z-20 h-28 w-28 sm:h-40 sm:w-40 md:h-48 md:w-48 object-contain drop-shadow-[0_8px_16px_rgba(2,6,23,0.75)] select-none"
        />
      )}

      {isLetterOpen && (
        <img
          src={CORNER_IMAGE}
          alt="Lower right decoration"
          className="pointer-events-none fixed bottom-2 right-3 sm:bottom-3 sm:right-5 z-20 h-28 w-28 sm:h-40 sm:w-40 md:h-48 md:w-48 object-contain drop-shadow-[0_8px_16px_rgba(2,6,23,0.75)] select-none"
        />
      )}

      <div
        className={`relative z-10 flex w-full max-w-5xl flex-col items-center gap-3 sm:gap-4 px-2 sm:px-4 ${
          isLetterOpen ? '-translate-y-4 sm:-translate-y-6' : '-translate-y-6 sm:-translate-y-10'
        }`}
      >
        <div
          className={`flex flex-col items-center gap-1.5 sm:gap-2 ${
            isLetterOpen ? 'translate-y-4 sm:translate-y-6 mb-10 sm:mb-14' : 'relative top-3 sm:top-5 -mb-8 sm:-mb-12'
          }`}
        >
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight text-white drop-shadow-[0_0_20px_rgba(125,211,252,0.35)]">
            {isLetterOpen ? 'A Special Letter' : 'A Special Envelope For You'}
          </h1>
          <p className="max-w-xs sm:max-w-lg text-xs sm:text-sm md:text-base leading-snug text-sky-100/85">
            {isLetterOpen
              ? 'Quiet wishes carried across the snow for the season ahead.'
              : 'Break the frost seal to unfold a note kept for you.'}
          </p>
        </div>

        <div className="relative my-1 flex w-full max-w-4xl flex-col items-center justify-center p-1 sm:p-2">
          {!isLetterOpen ? (
            <div className="relative flex w-full max-w-3xl flex-col items-center justify-center">
              <div className="relative flex items-center justify-center w-[23rem] h-64 sm:w-[36rem] sm:h-96 md:w-[44rem] md:h-[29rem]">
                <img
                  src={ENVELOPE_IMAGE}
                  alt="Sealed holiday envelope"
                  className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(2,6,23,0.75)] select-none pointer-events-none"
                />

                <button
                  type="button"
                  aria-label="Drag seal upward to open letter"
                  onPointerDown={handleSealPointerDown}
                  onPointerMove={handleSealPointerMove}
                  onPointerUp={handleSealPointerUp}
                  onPointerCancel={handleSealPointerUp}
                  style={{
                    transform: `translate3d(0, ${sealOffsetY}px, 0)`,
                    transition: isDraggingSeal ? 'none' : 'transform 260ms ease-out',
                  }}
                  className="absolute top-[56%] -translate-y-1/2 z-20 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none"
                >
                  <img
                    src={SEAL_IMAGE}
                    alt="Envelope seal"
                    className="h-16 w-16 sm:h-20 sm:w-20 object-contain drop-shadow-[0_8px_16px_rgba(2,6,23,0.8)] select-none pointer-events-none"
                  />
                </button>
              </div>

              <span className="-mt-6 sm:-mt-8 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-sky-300">
                Drag the seal up to open the letter
              </span>
            </div>
          ) : (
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
                    For my favorite person,
                  </span>
                  <p className="text-justify text-xs sm:text-sm md:text-base leading-relaxed text-sky-100/95">
                    Kamusta ka Adoy? Nandito na naman ako. Pang ilan ko na ba tong gift sayo? Ah basta ganun parin katulad ng sinabi ko na hindi ako mapapagod gumawa ng mga ganto hehe. Hindi naman halata siguro na I love giving gifts no? Ang saya kasi mag bigay lalo na sa taong sobrang mahalaga sa'kin. Alam ko na hindi ko naman need gawin yung mga bagay na to pero hindi ko alam, happy din kasi talaga ako every time na ginagawa ko yung mga to. Sana magustuhan mo parin yung mga to kahit na hindi man ganun ka ganda, sweet o kasing cute nung mga nauna. Another holidays na naman yung dumaan and I'm still here masaya paring gawin yung mga gantong bagay para sayo kahit na hindi na din talaga tayo ganun madalas nakakapag usap. So ayun na nga gusto ko lang i share na I have like 126 days (4 months) na lang here sa pinas kaya mas lalo kong chinecherish yung mga paraang ginagawa ko na alam kong mapapasaya ka kahit sa mga simpleng bagay. Gusto ko rin sabihin sa'yo na I can't see myself anymore na magagawa or gagawin yung same effort na nagawa ko sa'yo. Sinabi ko to kasi yun yung nararamdaman ko and yun yung totoo. Alam ko na hindi mo alam pero sobrang laki ng ambag mo sakin this year and kahit na ako hindi ko ma explain, siguro kasi sobrang halaga mong tao para sakin. Hindi din akong magsaswang sabihin na never akong nag sisi na nakilala kita and sobrang saya ko din. Gusto kitang batiin ng Merry Christmas Adoy, sana palagi kang maging masaya. Hindi ko na din alam Adoy kung ano pa sasabihin talaga kasi alam ko nasabi ko na sayo lahat dun sa mga previous binigay ko sayo. Para kay baby Aqui naman, sana lumaki sya ng maayos, masayahin and sana maging healthy siya always. Also sa family mo Adoy, sana maging okay lang din sila palagi. Gusto ko din sabihin Adoy na salamat palagi nang sobra. Nandito parin ako Adoyyy, I'm just one call away Adoyyy kapag need mo ng kausap or gusto mo mag rants makikinig parin ako. Sana lahat ng plano mo sa life is maging successful and matupad lalo na yung mga plans mo for baby Aqui and sana palagi ikaw na mag iingat Adoy. Again Merry Christmas and have a happy holidays. Wag mong kalimutan sinabi ko always Adoy ha na MAHALAGA KA PALAGI.
                  </p>
                </div>
              </div>

              <div className="mt-16 sm:mt-20 flex flex-col items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-sky-300 select-none">
                <button
                  type="button"
                  aria-label="Drag upward to close the letter"
                  onPointerDown={handleClosePointerDown}
                  onPointerMove={handleClosePointerMove}
                  onPointerUp={handleClosePointerUp}
                  onPointerCancel={handleClosePointerUp}
                  style={{
                    transform: `translate3d(0, ${closeOffsetY}px, 0)`,
                    transition: isDraggingClose ? 'none' : 'transform 260ms ease-out',
                  }}
                  className="flex items-center justify-center touch-none cursor-grab active:cursor-grabbing focus:outline-none"
                >
                  <img
                    src={DRAG_UP_ICON_IMAGE}
                    alt="Drag up icon"
                    className="h-10 w-10 sm:h-12 sm:w-12 object-contain drop-shadow-[0_6px_12px_rgba(2,6,23,0.8)] select-none pointer-events-none"
                  />
                </button>
                <span>Drag upward the candy cane to close the letter</span>
              </div>
            </div>
          )}
        </div>

        <div className="-mt-1 flex items-center justify-center gap-3">
          {!isLetterOpen && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="group relative inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-slate-950/55 px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-sky-200/85 shadow-[0_4px_16px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(125,211,252,0.12)] backdrop-blur-md hover:border-sky-300/55 hover:bg-sky-950/70 hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400/60 group-hover:bg-sky-300 transition-colors" />
              <span>Back</span>
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="group relative inline-flex items-center gap-2 rounded-xl border border-cyan-300/50 bg-gradient-to-r from-sky-500/30 via-blue-500/30 to-indigo-500/30 px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-[0_4px_20px_rgba(56,189,248,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md hover:border-cyan-200/80 hover:from-sky-400/45 hover:to-blue-500/45 hover:shadow-[0_6px_24px_rgba(125,211,252,0.45)] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#7dd3fc] group-hover:scale-125 transition-transform" />
              <span>Next</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
