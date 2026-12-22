type Measure = (scene: HTMLElement) => number

// How far up the screen a pinned scene starts to play, before it is fixed.
const PIN_LEAD = 0.45

const scenes = new Map<HTMLElement, Measure>()
let frame = 0

// 0 when the top of a scene enters the screen, 1 when it leaves at the top.
const measureEntry: Measure = (scene) =>
  1 - scene.getBoundingClientRect().top / window.innerHeight

// 0 just before a tall scene is fixed, 1 when it is released.
const measurePin: Measure = (scene) => {
  const { top, height } = scene.getBoundingClientRect()
  const lead = window.innerHeight * PIN_LEAD
  return (lead - top) / (height - window.innerHeight + lead)
}

function update() {
  frame = 0
  const measured = [...scenes].map(
    ([scene, measure]) => [scene, measure(scene)] as const
  )
  for (const [scene, value] of measured) {
    const progress = Math.min(1, Math.max(0, value))
    scene.style.setProperty("--progress", progress.toFixed(4))
  }
}

function requestUpdate() {
  if (!frame) frame = requestAnimationFrame(update)
}

function createTracker(measure: Measure) {
  return (scene: HTMLElement | null) => {
    if (!scene) return
    if (scenes.size === 0) {
      window.addEventListener("scroll", requestUpdate, { passive: true })
      window.addEventListener("resize", requestUpdate)
    }
    scenes.set(scene, measure)
    requestUpdate()

    return () => {
      scenes.delete(scene)
      if (scenes.size > 0) return
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
    }
  }
}

// Ref callbacks that give CSS a `--progress` number. Firefox has no scroll
// timelines yet. Never track an element that its own progress moves.
export const trackScroll = createTracker(measureEntry)
export const trackPinnedScroll = createTracker(measurePin)
