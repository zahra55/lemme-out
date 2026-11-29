import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock3, Sparkles } from 'lucide-react'
import { formatCountdown, formatLeaveTime, timeAfterHours, type CalculationMode } from './lib/leave-time'

function App() {
  const [mode, setMode] = useState<CalculationMode>('start')
  const [startTime, setStartTime] = useState('08:30')
  const [hours, setHours] = useState('7')
  const [minutes, setMinutes] = useState('15')
  const [clock, setClock] = useState(() => Date.now())

  const durationHours = Number(hours)
  const durationMinutes = Number(minutes)
  const totalDurationMinutes = durationHours * 60 + durationMinutes
  const validDuration = Number.isInteger(durationHours) && Number.isInteger(durationMinutes)
    && durationHours >= 0 && durationHours <= 24
    && durationMinutes >= 0 && durationMinutes < 60
    && totalDurationMinutes > 0 && totalDurationMinutes <= 24 * 60
  const result = startTime && validDuration
    ? timeAfterHours(startTime, durationHours, durationMinutes, new Date(clock))
    : null

  useEffect(() => {
    const interval = window.setInterval(() => setClock(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  const remainingMilliseconds = result ? Math.max(0, result.getTime() - clock) : 0
  const isNextDay = result && result.getDate() !== new Date(clock).getDate()
  const startedAt = startTime ? formatLeaveTime(timeAfterHours(startTime, 0, 0, new Date(clock))) : '—'

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Lemme out home">
          <span className="mark" aria-hidden="true"><ArrowUpRight /></span>
          <span>lemme<span className="wordmark-light">out</span></span>
        </a>
        <div className="topbar-note"><span className="live-dot" /> A tiny tool for your big escape</div>
      </header>

      <section className="workspace" id="home">
        <div className="intro">
          <p className="eyebrow">THE CLOCK IS TICKING</p>
          <h1>When can<br />I <span>leave?</span></h1>
          <p className="intro-copy">Pop in your hours. We’ll find your out-of-office moment.</p>
          <div className="scribble" aria-hidden="true"><Sparkles /></div>
        </div>

        <section className="calculator" aria-label="Leave time calculator">
          <div className="mode-switch" role="tablist" aria-label="Calculation mode">
            <button type="button" role="tab" aria-selected={mode === 'start'} className={mode === 'start' ? 'mode active' : 'mode'} onClick={() => setMode('start')}>
              <span className="mode-number">01</span> Start of day
            </button>
            <button type="button" role="tab" aria-selected={mode === 'remaining'} className={mode === 'remaining' ? 'mode active' : 'mode'} onClick={() => setMode('remaining')}>
              <span className="mode-number">02</span> Hours left
            </button>
          </div>

          <div className="form-area">
            {mode === 'start' ? <>
              <div className="fields">
                <label className="field">
                  <span className="field-label">I started at</span>
                  <span className="input-wrap">
                    <input aria-label="Start time" type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} />
                  </span>
                </label>
                <div className="field">
                  <span className="field-label">My workday is</span>
                  <div className="duration-inputs">
                    <span className="input-wrap hours-wrap">
                      <input aria-label="Work hours" type="number" min="0" max="24" step="1" inputMode="numeric" value={hours} onChange={(event) => setHours(event.target.value)} />
                      <span className="unit">HRS</span>
                    </span>
                    <span className="input-wrap hours-wrap">
                      <input aria-label="Work minutes" type="number" min="0" max="59" step="1" inputMode="numeric" value={minutes} onChange={(event) => setMinutes(event.target.value)} />
                      <span className="unit">MIN</span>
                    </span>
                  </div>
                </div>
              </div>
              <p className="form-hint"><span aria-hidden="true">✦</span> No lunch math. Just your hours.</p>
            </> : <div className="left-summary" aria-live="polite">
              <div className="summary-details">
                <div><span>STARTED AT</span><strong>{startedAt}</strong></div>
                <div><span>WORKDAY</span><strong>{durationHours || 0} hr {durationMinutes || 0} min</strong></div>
              </div>
              <div className="time-left-label"><Clock3 aria-hidden="true" /> TIME LEFT, WITHOUT THE MATH</div>
              <div className="time-left-value">
                {!result ? 'Set your workday' : remainingMilliseconds > 0 ? formatCountdown(remainingMilliseconds) : 'You’re already free!'}
              </div>
              <button type="button" className="edit-day-button" onClick={() => setMode('start')}>Edit start of day <ArrowUpRight aria-hidden="true" /></button>
            </div>}
          </div>

          <div className="result-panel" aria-live="polite">
            <div className="result-heading"><span>YOUR GRAND EXIT</span><Sparkles className="result-spark" aria-hidden="true" /></div>
            {result ? <>
              <div className="result-time">{formatLeaveTime(result)}<span className="result-period">{isNextDay ? ' TOMORROW' : ''}</span></div>
              <div className="result-caption">That’s your cue to make a graceful disappearance.</div>
            </> : <div className="result-time invalid-time">Add your hours</div>}
          </div>
        </section>

        <div className="side-stamp" aria-hidden="true"><span>LESS WORK</span><Sparkles /><span>MORE LIFE</span></div>
      </section>

      <footer className="footer"><span>Built out of pure boredom</span><span>MADE FOR THE MOMENT YOU CLOSE THAT LAPTOP</span><span>TAKE YOUR TIME BACK <ArrowUpRight aria-hidden="true" /></span></footer>
    </main>
  )
}

export default App