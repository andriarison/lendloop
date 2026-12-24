type Measure = (scene: HTMLElement) => number

const PIN_LEAD = 0.45

const scenes = new Map<HTMLElement, Measure>()
let frame = 0

const measureEntry: Measure = (scene) =>
  1 - scene.getBoundingClientRect().top / window.innerHeight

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

export const trackScroll = createTracker(measureEntry)
export const trackPinnedScroll = createTracker(measurePin)
