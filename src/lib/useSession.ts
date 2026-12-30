import { useEffect, useMemo, useRef, useState } from 'react'

/** Countdown through a list of steps. Based on timestamps, so it stays right in throttled tabs. */
export function useSession(minutes: number[]) {
  const starts = useMemo(() => {
    let at = 0
    return minutes.map((m) => {
      const start = at
      at += m * 60
      return start
    })
  }, [minutes])
  const total = minutes.reduce((a, b) => a + b, 0) * 60

  const base = useRef({ at: Date.now(), elapsed: 0 })
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(true)
  const done = elapsed >= total

  const read = () => Math.min(total, base.current.elapsed + (Date.now() - base.current.at) / 1000)

  useEffect(() => {
    if (!running || done) return
    const timer = setInterval(() => setElapsed(read()), 250)
    return () => clearInterval(timer)
  })

  function seek(to: number) {
    base.current = { at: Date.now(), elapsed: to }
    setElapsed(to)
  }

  function toggle() {
    seek(running ? read() : elapsed)
    setRunning(!running)
  }

  const step = Math.max(0, starts.findLastIndex((start) => elapsed >= start))
  const stepEnd = starts[step + 1] ?? total

  return {
    step,
    running,
    done,
    progress: elapsed / total,
    stepLeft: stepEnd - elapsed,
    toggle,
    next: () => seek(stepEnd),
    back: () => seek(starts[Math.max(0, step - 1)]!),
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
