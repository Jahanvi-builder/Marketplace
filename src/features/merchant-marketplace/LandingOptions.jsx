import { useEffect, useState } from 'react'
import { challenges, outcomes, productsFor, Icon, Logo } from './BusinessGrowthPlan'
import './landing-options.css'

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

/* Option 1: the landing is the challenge board itself */
export function LandingBoard({ onStart }) {
  const [picks, setPicks] = useState([])
  const full = picks.length >= 3
  const toggle = id => setPicks(items => items.includes(id) ? items.filter(item => item !== id) : full ? items : [...items, id])

  return <section className="lo-board" aria-labelledby="lo-board-title">
    <div className="lo-aurora" aria-hidden="true" />
    <header className="lo-board-head">
      <div>
        <h2 id="lo-board-title">What’s slowing your <span>restaurant</span> down?</h2>
        <p>Pick up to 3. Pine Store builds a growth plan around them.</p>
      </div>
      <div className="lo-board-actions">
        <span className={`bgp-count${full ? ' bgp-count--full' : ''}`} aria-live="polite">{picks.length}/3</span>
        <button className="lim-primary" onClick={() => onStart(picks)}>Build my growth plan</button>
      </div>
    </header>
    <div className="lo-tiles">
      {challenges.map(([id, label, icon], index) => {
        const on = picks.includes(id)
        const tools = productsFor(id)
        return <button key={id} className="lo-tile" style={{ '--i': index }} aria-pressed={on} aria-disabled={!on && full} onClick={() => toggle(id)}>
          <span className="lo-tile-top">
            <span className="lo-tile-icon"><Icon file={icon} /></span>
            <span className="lo-tile-check" aria-hidden="true"><Icon file="7998a.svg" /></span>
          </span>
          <span className="lo-tile-label">{label}</span>
          <span className="lo-tile-tools" aria-hidden="true">
            <span className="lo-tile-logos">{tools.map(([key, , , logo]) => <Logo key={key} logo={logo} />)}</span>
            {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
          </span>
        </button>
      })}
    </div>
  </section>
}

/* Option 2: centred hero with three animated steps */
export function LandingSteps({ onStart }) {
  const sample = ['kitchen', 'customers', 'orders'].map(id => challenges.find(challenge => challenge[0] === id))
  const logos = productsFor('kitchen').slice(0, 2).concat(productsFor('customers').slice(0, 1))

  return <section className="lo-steps" aria-labelledby="lo-steps-title">
    <div className="lo-aurora" aria-hidden="true" />
    <div className="lo-steps-hero">
      <span className="lo-eyebrow">Pine Store</span>
      <h2 id="lo-steps-title">Grow your restaurant with <span>the right tools</span></h2>
      <p>Tell us your challenges. Get a plan with partner tools that work with PineOne.</p>
      <button className="lim-primary" onClick={() => onStart()}>Build my growth plan</button>
    </div>
    <ol className="lo-step-cards">
      <li className="lo-step" style={{ '--i': 0 }}>
        <div className="lo-step-art lo-art-pick" aria-hidden="true">
          {sample.map(([id, label, icon], i) => <span key={id} style={{ '--j': i }}><Icon file={icon} />{label}<i><Icon file="7998a.svg" /></i></span>)}
        </div>
        <span className="lo-step-num">01</span><h3>Pick your challenges</h3>
      </li>
      <li className="lo-step" style={{ '--i': 1 }}>
        <div className="lo-step-art lo-art-plan" aria-hidden="true">
          {sample.map(([id, , icon], i) => <span key={id} style={{ '--j': i }}><b><Icon file={icon} /></b><em /></span>)}
        </div>
        <span className="lo-step-num">02</span><h3>Get your growth plan</h3>
      </li>
      <li className="lo-step" style={{ '--i': 2 }}>
        <div className="lo-step-art lo-art-tools" aria-hidden="true">
          {logos.map(([key, , , logo], i) => <span key={key} style={{ '--j': i }}><Logo logo={logo} /></span>)}
          <strong>Requested</strong>
        </div>
        <span className="lo-step-num">03</span><h3>Set up the right tools</h3>
      </li>
    </ol>
  </section>
}

/* Option 3: dark hero with a live mini plan */
export function LandingDark({ onStart }) {
  const deck = ['kitchen', 'customers', 'orders'].map(id => challenges.find(challenge => challenge[0] === id))
  const front = useCycle(deck.length)

  return <section className="lo-dark" aria-labelledby="lo-dark-title">
    <div className="lo-dark-copy">
      <span className="lo-eyebrow lo-eyebrow--dark">Pine Store</span>
      <h2 id="lo-dark-title">Your growth plan, <span>built around your restaurant</span></h2>
      <p>Pick the challenges you face. We match partner tools that work with PineOne.</p>
      <button className="lo-light-button" onClick={() => onStart()}>Build my growth plan</button>
    </div>
    <div className="lo-deck" aria-hidden="true">
      {deck.map(([id, label, icon], i) => {
        const pos = (i - front + deck.length) % deck.length
        const [highlight, tail] = outcomes[id]
        return <div key={id} className="lo-deck-card" data-pos={pos}>
          <span className="lim-loop-challenge"><span><Icon file={icon} /></span>{label}</span>
          <strong><em>{highlight}</em> {tail}</strong>
          <span className="lo-deck-tools">{productsFor(id).map(([key, name, , logo]) => <span key={key}><Logo logo={logo} /><small>{name.split(' - ')[0]}</small></span>)}</span>
        </div>
      })}
      <span className="lim-loop-dots lo-deck-dots">{deck.map((item, i) => <i key={item[0]} className={i === front ? 'is-on' : ''} />)}</span>
    </div>
  </section>
}
