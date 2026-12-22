import { HALF, MAX_PIXEL_RATIO, MOTION, MS_PER_SECOND } from "./constants"
import { drawTool, type ToolView } from "./renderer"

type ToolMotionOptions = ToolView & { followsScroll: boolean }

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"

function getScrollTurn(canvas: HTMLCanvasElement) {
  const { top, height } = canvas.getBoundingClientRect()
  const progress = (top + height * HALF) / window.innerHeight
  return (HALF - progress) * MOTION.scrollDegrees
}

// An IntersectionObserver misses canvases inside scroll-animated panels.
function isOnScreen(canvas: HTMLCanvasElement) {
  const { top, bottom } = canvas.getBoundingClientRect()
  return bottom > 0 && top < window.innerHeight
}

// Turns a tool toward its target angle, and stops drawing once it is there.
export function startToolMotion(
  canvas: HTMLCanvasElement,
  { followsScroll, ...view }: ToolMotionOptions
) {
  const reducedMotion = window.matchMedia(REDUCED_MOTION)
  const spinArea = canvas.closest<HTMLElement>("[data-spin-area]")
  const listeners = new AbortController()
  const { signal } = listeners
  let restingTurn = view.turn
  let turn = view.turn - MOTION.entranceDegrees
  let frame = 0
  let lastTime = 0
  let needsDraw = true

  function render(time: number) {
    frame = 0
    if (!isOnScreen(canvas)) {
      lastTime = 0
      return
    }

    const isStill = reducedMotion.matches
    const target =
      restingTurn + (followsScroll && !isStill ? getScrollTurn(canvas) : 0)
    const isSettled = Math.abs(target - turn) < MOTION.settledDegrees
    if (isSettled && !needsDraw) {
      lastTime = 0
      return
    }

    const seconds = lastTime ? (time - lastTime) / MS_PER_SECOND : 0
    const elapsed = Math.min(seconds, MOTION.maxFrameSeconds)
    const share = isStill ? 1 : 1 - Math.exp(-elapsed * MOTION.easePerSecond)
    turn += (target - turn) * share
    drawTool(canvas, { ...view, turn })
    needsDraw = false
    lastTime = time
    requestRender()
  }

  function requestRender() {
    if (!frame) frame = requestAnimationFrame(render)
  }

  const size = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
    needsDraw = true
    requestRender()
  })

  size.observe(canvas)
  reducedMotion.addEventListener("change", requestRender, { signal })
  window.addEventListener("scroll", requestRender, { signal, passive: true })
  spinArea?.addEventListener(
    "pointerenter",
    () => {
      if (reducedMotion.matches) return
      restingTurn += MOTION.spinDegrees
      requestRender()
    },
    { signal }
  )

  return {
    turnTo(nextTurn: number) {
      restingTurn = nextTurn
      requestRender()
    },
    stop() {
      cancelAnimationFrame(frame)
      listeners.abort()
      size.disconnect()
    },
  }
}
