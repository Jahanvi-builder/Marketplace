import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight } from 'reicon-react'
import { challenges, outcomes, productsFor, Icon, Logo } from './BusinessGrowthPlan'
import './growth-landing.css'

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function useCycle(length, delay = 2800) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return
    const timer = setInterval(() => setIndex(value => (value + 1) % length), delay)
    return () => clearInterval(timer)
  }, [length, delay])
  return index
}

function useReveal() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) { setShown(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect() }
    }, { threshold: .25 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, shown]
}

const pick = ids => ids.map(id => challenges.find(challenge => challenge[0] === id))

function Step({ index, title, text, children }) {
  const [ref, shown] = useReveal()
  return <li ref={ref} className={`gl-step${shown ? ' is-shown' : ''}`} style={{ '--i': index }}>
    <div className="gl-step-art" aria-hidden="true">{children}</div>
    <div className="gl-step-copy">
      <span className="gl-step-num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  </li>
}

export default function GrowthLanding({ onStart }) {
  const deck = pick(['kitchen', 'customers', 'orders'])
  const front = useCycle(deck.length)
  const steps = useRef(null)
  const asks = pick(['customers', 'kitchen', 'orders'])
  const fit = productsFor('customers')[0]

  return <div className="gl">
    <section className="gl-hero" aria-labelledby="gl-title">
      <div className="gl-aurora" aria-hidden="true" />
      <div className="gl-copy">
        <h2 id="gl-title">Grow your restaurant, <span>one challenge at a time</span></h2>
        <p>Tell us what’s holding your business back. We help you work through it, step by step.</p>
        <button className="lim-primary gl-cta" onClick={() => onStart()}>Build my growth plan <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
      <div className="gl-deck" aria-hidden="true">
        {deck.map(([id, label, icon], i) => {
          const pos = (i - front + deck.length) % deck.length
          const [highlight, tail] = outcomes[id]
          return <div key={id} className="gl-deck-card" data-pos={pos}>
            <span className="gl-chip"><span><Icon file={icon} /></span>{label}</span>
            <strong><em>{highlight}</em> {tail}</strong>
            <span className="gl-deck-tools">{productsFor(id).map(([key, name, , logo]) => <span key={key}><Logo logo={logo} /><small>{name.split(' - ')[0]}</small></span>)}</span>
          </div>
        })}
        <span className="gl-dots">{deck.map((item, i) => <i key={item[0]} className={i === front ? 'is-on' : ''} />)}</span>
      </div>
      <button className="gl-scroll" onClick={() => {
        const node = steps.current
        const panel = node?.closest('.main-panel')
        if (!panel) return
        const top = node.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 12
        panel.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' })
      }}>
        How it works <ArrowDown size={15} aria-hidden="true" />
      </button>
    </section>

    <section className="gl-how" ref={steps} aria-labelledby="gl-how-title">
      <h2 id="gl-how-title">How it works</h2>
      <ol className="gl-steps">
        <Step index={0} title="Tell us what’s holding you back" text="Pick the challenges your business faces today. No forms, just a few taps.">
          <div className="gl-art-ask">
            {asks.map(([id, label, icon], i) => <span key={id} style={{ '--j': i }}><b><Icon file={icon} /></b>{label}<i /></span>)}
          </div>
        </Step>
        <Step index={1} title="We build your growth plan" text="We look at how your business runs today and the challenges you picked, then shape a plan around them.">
          <div className="gl-art-plan">
            <div className="gl-art-inputs">
              <span style={{ '--j': 0 }}><Icon file={deck[0][2]} /></span>
              <span style={{ '--j': 1 }}><Icon file={deck[1][2]} /></span>
              <span style={{ '--j': 2 }}><Icon file={deck[2][2]} /></span>
            </div>
            <svg className="gl-art-lines" viewBox="0 0 80 120" preserveAspectRatio="none">
              <path d="M0 20 C40 20 40 60 80 60" /><path d="M0 60 L80 60" /><path d="M0 100 C40 100 40 60 80 60" />
            </svg>
            <div className="gl-art-doc">
              <em style={{ '--j': 0 }} /><em style={{ '--j': 1 }} /><em style={{ '--j': 2 }} />
            </div>
          </div>
        </Step>
        <Step index={2} title="Find the right fit, and grow" text="We help you choose the solution that suits you, so you can watch your business grow.">
          <div className="gl-art-grow">
            <svg viewBox="0 0 220 120" preserveAspectRatio="none">
              <defs><linearGradient id="gl-grow-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6e88b" stopOpacity=".7" /><stop offset="1" stopColor="#c6e88b" stopOpacity="0" /></linearGradient></defs>
              <path className="gl-grow-area" d="M0 104 C40 100 60 92 90 80 S150 52 220 16 L220 120 L0 120 Z" />
              <path className="gl-grow-line" d="M0 104 C40 100 60 92 90 80 S150 52 220 16" pathLength="1" />
            </svg>
            {fit && <span className="gl-fit"><Logo logo={fit[3]} />Right fit</span>}
          </div>
        </Step>
      </ol>
      <div className="gl-how-cta">
        <button className="lim-primary gl-cta" onClick={() => onStart()}>Build my growth plan <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </section>
  </div>
}
