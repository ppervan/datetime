import { useEffect, useRef, useState } from 'react'

export interface TimedStep {
  seconds: number
  /** Stay here when the time is up, until the couple moves on. */
  waits: boolean
}

/** Step index (one past the last step means finished) and seconds spent in it. */
export interface Position {
  step: number
  elapsed: number
}

/** Where the session is `seconds` after `from`. Never runs past a step that waits. */
export function advance(steps: TimedStep[], from: Position, seconds: number): Position {
  let { step, elapsed } = from
  elapsed += seconds
  for (; step < steps.length; step++) {
    const current = steps[step]!
    if (elapsed < current.seconds) return { step, elapsed }
    if (current.waits) return { step, elapsed: current.seconds }
    elapsed -= current.seconds
  }
  return { step, elapsed: 0 }
}

/** Countdown through a list of steps. Based on timestamps, so it stays right in throttled tabs. */
export function useSession(steps: TimedStep[]) {
  const [position, setPosition] = useState<Position>({ step: 0, elapsed: 0 })
  const [running, setRunning] = useState(true)
  const base = useRef({ at: Date.now(), position })

  const { step, elapsed } = position
  const current = steps[step]
  const done = !current
  const waiting = !done && current.waits && elapsed >= current.seconds

  const read = () => advance(steps, base.current.position, (Date.now() - base.current.at) / 1000)

  useEffect(() => {
    if (!running || done || waiting) return
    const timer = setInterval(() => setPosition(read()), 250)
    return () => clearInterval(timer)
  })

  function moveTo(next: Position) {
    base.current = { at: Date.now(), position: next }
    setPosition(next)
  }

  function toggle() {
    moveTo(running ? read() : position)
    setRunning(!running)
  }

  const total = steps.reduce((sum, s) => sum + s.seconds, 0)
  const before = steps.slice(0, step).reduce((sum, s) => sum + s.seconds, 0)

  return {
    step,
    running,
    done,
    waiting,
    progress: (before + elapsed) / total,
    stepLeft: (current?.seconds ?? 0) - elapsed,
    toggle,
    next: () => moveTo({ step: step + 1, elapsed: 0 }),
    back: () => moveTo({ step: Math.max(0, step - 1), elapsed: 0 }),
  }
}

/** Keeps the phone screen on while `active`. Unsupported browsers just ignore it. */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | undefined
    let cancelled = false
    const request = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const next = await navigator.wakeLock.request('screen')
        if (cancelled) void next.release()
        else lock = next
      } catch {
        // Denied, e.g. in low-power mode.
      }
    }
    void request()
    document.addEventListener('visibilitychange', request)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', request)
      void lock?.release()
    }
  }, [active])
}

let audio: AudioContext | undefined

/** Two soft notes, quiet enough not to break the mood. */
export function chime() {
  try {
    audio ??= new AudioContext()
    void audio.resume()
    const now = audio.currentTime
    ;[523.25, 659.25].forEach((frequency, i) => {
      const at = now + i * 0.22
      const osc = audio!.createOscillator()
      const gain = audio!.createGain()
      osc.frequency.value = frequency
      gain.gain.setValueAtTime(0, at)
      gain.gain.linearRampToValueAtTime(0.12, at + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.4)
      osc.connect(gain).connect(audio!.destination)
      osc.start(at)
      osc.stop(at + 1.5)
    })
  } catch {
    // Sound is optional.
  }
}
