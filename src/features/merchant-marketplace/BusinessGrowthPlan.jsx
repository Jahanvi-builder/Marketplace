import { useEffect, useRef, useState } from 'react'
import meta from '../../assets/figma/visual-store/096de.png'

import './business-growth-plan.css'

const files = import.meta.glob('../../assets/figma/growth-plan/*', { eager: true, query: '?url', import: 'default' })
const asset = filename => files[`../../assets/figma/growth-plan/${filename}`]

const challenges = [
  ['customers', 'Attract new customers', 'f0fdd.svg', 'marketing'],
  ['posters', 'Create banners and posters for my business', 'b256e.svg', 'marketing'],
  ['orders', 'Manage online orders', '11f10.svg', 'delivery'],
  ['staff', 'Hire and retain staff', '3696c.svg', 'kitchen'],
  ['kitchen', 'Run kitchen more efficiently', '4a424.svg', 'kitchen'],
  ['waste', 'Manage food wastage', 'fca77.svg', 'kitchen'],
  ['bookings', 'Get more table bookings', 'f0fdd.svg', 'marketing'],
  ['stock', 'Keep track of ingredient stock', '11f10.svg', 'kitchen'],
  ['dispatch', 'Keep up with delivery pickups', '11f10.svg', 'delivery'],
]

const catalog = {
  'petpooja-pos': ['Petpooja - Restaurant manager', 'Send orders straight to the kitchen and track ingredient stock from your POS.', '0c6f1.png', 'First month Free'],
  pagarbook: ['PagarBook', 'Plan shifts, track attendance, and use staff hours to run payroll.', 'e6d42.png', 'Free'],
  restroworks: ['Restroworks', 'Manage recipes, ingredient stock, and kitchen orders in one system.', 'b7d8f.png', 'Paid'],
  'google-ads': ['Google Ads for Business', 'Reach people searching for restaurants like yours on Google Search and Maps.', '9c031.png', 'First month Free'],
  'meta-ads': ['Meta Ads', 'Promote your menu and offers to nearby diners on Instagram and Facebook.', 'meta', 'Free'],
  urbanpiper: ['UrbanPiper', 'Send delivery orders straight into your existing POS.', '9e9fc.png', 'First month Free'],
  'petpooja-orders': ['Petpooja - Online Order Management', 'Handle Swiggy and Zomato orders from the same POS you use for billing.', '0c6f1.png', 'Free'],
  limetray: ['LimeTray Merge', 'Bring delivery orders into your POS and update menus from one place.', '64929.png', 'Free'],
}

const solutions = {
  customers: ['google-ads', 'meta-ads'],
  posters: ['meta-ads', 'google-ads'],
  orders: ['urbanpiper', 'petpooja-orders', 'limetray'],
  staff: ['pagarbook'],
  kitchen: ['petpooja-pos', 'restroworks', 'pagarbook'],
  waste: ['restroworks', 'petpooja-pos'],
  bookings: ['google-ads', 'meta-ads'],
  stock: ['petpooja-pos', 'restroworks'],
  dispatch: ['urbanpiper', 'limetray', 'petpooja-orders'],
}

const productsFor = id => solutions[id].map(key => [key, ...catalog[key]])
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function scrollToSection(id, smooth) {
  const el = document.getElementById(`bgp-section-${id}`)
  if (!el) return
  let panel = el.parentElement
  while (panel && !/(auto|scroll)/.test(getComputedStyle(panel).overflowY)) panel = panel.parentElement
  if (!panel) return
  const top = el.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 76
  panel.scrollTo({ top, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' })
}

function Icon({ file }) {
  return <img src={asset(file)} alt="" />
}

function ChallengePicker({ selected, onToggle, onProceed }) {
  const [expanded, setExpanded] = useState(false)
  const [nudge, setNudge] = useState(0)
  const full = selected.length >= 3

  function choose(id, checked) {
    if (!checked && full) return setNudge(value => value + 1)
    onToggle(id)
  }

  return <section className="bgp-panel" aria-labelledby="bgp-challenges">
    <div className="bgp-panel-heading">
      <div>
        <h2 id="bgp-challenges">Select top 3 challenges you are facing in your business</h2>
        <p>We will suggest you tools to help you solve these challenges</p>
      </div>
      <div className="bgp-actions">
        <span key={nudge} className={`bgp-count${nudge ? ' bgp-count--nudge' : ''}${full ? ' bgp-count--full' : ''}`} aria-live="polite">
          <span className="sr-only">Selected </span>{selected.length}/3
        </span>
        <button className="lim-primary" disabled={!selected.length} onClick={onProceed}>Proceed</button>
      </div>
    </div>
    <div className={`bgp-choices-wrap${expanded ? '' : ' bgp-choices-wrap--collapsed'}`}>
      <div className="bgp-choices" id="bgp-choices">
        {challenges.map(([id, label, icon], index) => {
          const checked = selected.includes(id)
          const hidden = !expanded && index >= 6
          return <button key={id} type="button" className="bgp-choice" aria-pressed={checked} inert={hidden || undefined}
            aria-disabled={!checked && full} onClick={() => choose(id, checked)}>
            <span className="bgp-choice-check">{checked && <Icon file="7998a.svg" />}</span>
            <span className="bgp-choice-icon"><Icon file={icon} /></span>
            <span>{label}</span>
          </button>
        })}
      </div>
      <button className="bgp-reveal" aria-expanded={expanded} aria-controls="bgp-choices" onClick={() => setExpanded(value => !value)}>
        {expanded ? 'View less' : `View all ${challenges.length}`} <Icon file="39b4a.svg" />
      </button>
    </div>
  </section>
}

function Logo({ logo }) {
  return <span className={`bgp-product-logo bgp-logo--${logo.replace('.png', '')}`}>
    {logo === 'meta' ? <img src={meta} alt="" /> : <Icon file={logo} />}
  </span>
}

function PlanBuilder({ chosen, onDone }) {
  const [stage, setStage] = useState(0)
  const ready = stage > chosen.length

  useEffect(() => {
    if (reducedMotion()) { const t = setTimeout(onDone, 400); return () => clearTimeout(t) }
    const timers = chosen.map((_, index) => setTimeout(() => setStage(index + 1), 250 + index * 750))
    timers.push(setTimeout(() => setStage(chosen.length + 1), 250 + chosen.length * 750))
    timers.push(setTimeout(onDone, 250 + chosen.length * 750 + 700))
    return () => timers.forEach(clearTimeout)
  }, [])

  return <section className="bgp-panel bgp-builder" aria-labelledby="bgp-builder-title" aria-busy={!ready}>
    <h2 id="bgp-builder-title" aria-live="polite">{ready ? 'Your growth plan is ready' : 'Building your growth plan'}</h2>
    <ol className="bgp-build-list">
      {chosen.map(([id, label, icon], index) => {
        const state = stage > index + 1 || ready ? 'done' : stage === index + 1 ? 'active' : 'waiting'
        return <li key={id} className={`bgp-build-row is-${state}`}>
          <span className="bgp-build-icon"><Icon file={icon} /></span>
          <span className="bgp-build-label">{label}</span>
          <span className="bgp-build-logos" aria-hidden="true">
            {productsFor(id).map(([key, , , logo], i) => <span key={key} style={{ '--i': i }}><Logo logo={logo} /></span>)}
          </span>
          <span className="bgp-build-check" aria-label={state === 'done' ? 'Matched' : undefined}><Icon file="7998a.svg" /></span>
          <span className="bgp-build-bar" />
        </li>
      })}
    </ol>
  </section>
}

function ProductAction({ name, destination, onOpen }) {
  return <button className="bgp-secondary" aria-label={`View details for ${name}`} onClick={() => onOpen(destination)}>View details</button>
}

function ChallengeSection({ challenge, index, onOpen, onGuide, registerCompare }) {
  const compare = useRef(null)
  const [id, label, icon] = challenge
  const products = productsFor(id)

  return <section id={`bgp-section-${id}`} className="bgp-group" style={{ '--i': index }} aria-labelledby={`bgp-${id}`}>
    <header className="bgp-group-head">
      <span className="bgp-group-icon"><Icon file={icon} /></span>
      <h2 id={`bgp-${id}`}>{label}</h2>
      <div className="bgp-group-actions">
        <button className="lim-text-button" onClick={() => onGuide(`Show me more ways to ${label.toLowerCase()}`)}>Explore more <Icon file="ddfa2.svg" /></button>
        {products.length > 1 && <button className="bgp-secondary" aria-haspopup="dialog" onClick={() => compare.current.showModal()}>Compare</button>}
      </div>
    </header>
    <ul className="bgp-products">
      {products.map(([key, name, summary, logo, offer], i) => <li key={key} className="bgp-product" style={{ '--i': i }}>
        <Logo logo={logo} />
        <div className="bgp-product-copy">
          <h3>{name}</h3><p>{summary}</p>
          <span className="bgp-rating" aria-label={`Sample rating 4.6 out of 5, 59 reviews. ${offer}`}><Icon file="60ab7.svg" /> 4.6 (59) <span>·</span> {offer}</span>
        </div>
        <ProductAction name={name} destination={key} onOpen={key => onOpen(key, id, false)} />
      </li>)}
    </ul>
    {products.length > 1 && <dialog ref={el => { compare.current = el; registerCompare(id, el) }} className="lim-walkthrough bgp-compare" aria-labelledby={`bgp-compare-${id}`}>
      <div className="bgp-compare-head">
        <span className="bgp-group-icon"><Icon file={icon} /></span>
        <h2 id={`bgp-compare-${id}`}>{label}</h2>
      </div>
      <div className="bgp-plans" style={{ '--cols': products.length }}>
        <div className="bgp-plan-labels" aria-hidden="true"><span /><span>What it does</span><span>Rating</span><span>Offer</span></div>
        {products.map(([key, name, summary, logo, offer]) => <article key={key} className="bgp-plan">
          <header><Logo logo={logo} /><h3>{name}</h3></header>
          <p><span className="bgp-plan-label">What it does</span>{summary}</p>
          <p><span className="bgp-plan-label">Rating</span><span className="bgp-rating"><Icon file="60ab7.svg" /> 4.6 (59) · Sample</span></p>
          <p><span className="bgp-plan-label">Offer</span><strong className="bgp-offer">{offer}</strong></p>
          <ProductAction name={name} destination={key} onOpen={key => { compare.current.close(); onOpen(key, id, true) }} />
        </article>)}
      </div>
      <form method="dialog"><button className="bgp-close" aria-label="Close comparison">×</button></form>
    </dialog>}
  </section>
}

function GrowthPlanResults({ chosen, onEdit, onOpenProduct, onGuide }) {
  const root = useRef(null)
  const end = useRef(null)
  const dialogs = useRef({})
  const returnTo = useRef(null)
  const [active, setActive] = useState(chosen[0]?.[0])
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id.replace('bgp-section-', '')) })
    }, { rootMargin: '-35% 0px -60% 0px' })
    chosen.forEach(([id]) => { const el = document.getElementById(`bgp-section-${id}`); if (el) spy.observe(el) })
    const tail = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting))
    tail.observe(end.current)
    const back = new IntersectionObserver(([entry]) => {
      const target = returnTo.current
      if (!entry.isIntersecting || !target) return
      returnTo.current = null
      scrollToSection(target.section, false)
      if (target.compare) dialogs.current[target.section]?.showModal()
    })
    back.observe(root.current)
    return () => { spy.disconnect(); tail.disconnect(); back.disconnect() }
  }, [chosen])

  function jump(id) {
    setActive(id)
    scrollToSection(id, true)
  }

  function open(destination, section, compare) {
    returnTo.current = { section, compare }
    onOpenProduct(destination, compare ? 'compare' : 'plan')
  }

  return <div className="bgp-results" ref={root}>
    <h2 className="bgp-results-title">Here are our top recommendations</h2>
    <nav className="bgp-tabs" aria-label="Your challenges">
      <div className="bgp-tab-list">
        {chosen.map(([id, label, icon]) => <button key={id} className="bgp-tab" aria-current={active === id ? 'true' : undefined} onClick={() => jump(id)}>
          <Icon file={icon} /> {label}
        </button>)}
      </div>
      <button className="bgp-secondary bgp-edit" onClick={onEdit}>Edit challenges</button>
    </nav>
    {chosen.map((challenge, index) => <ChallengeSection key={challenge[0]} challenge={challenge} index={index}
      onOpen={open} onGuide={onGuide} registerCompare={(id, el) => { dialogs.current[id] = el }} />)}
    <section className="bgp-closing">
      <h2>Want to explore more solutions for your business?</h2>
      <button className="bgp-secondary" onClick={() => onGuide('Show me more tools for my restaurant')}><Icon file="ea8ee.png" /> Ask Guide</button>
    </section>
    <span ref={end} className="bgp-end" aria-hidden="true" />
    <div className={`bgp-fade${atEnd ? ' bgp-fade--hidden' : ''}`} aria-hidden="true" />
  </div>
}

export default function BusinessGrowthPlan({ onExit, onOpenProduct, onGuide }) {
  const [step, setStep] = useState('challenges')
  const [selected, setSelected] = useState([])
  const [editing, setEditing] = useState(null)
  const title = useRef(null)
  const chosen = selected.map(id => challenges.find(challenge => challenge[0] === id))

  useEffect(() => {
    if (step !== 'building') title.current?.focus({ preventScroll: true })
    document.querySelector('.main-panel')?.scrollTo(0, 0)
  }, [step])

  function toggle(id) {
    setSelected(items => items.includes(id) ? items.filter(item => item !== id) : items.length < 3 ? [...items, id] : items)
  }

  function proceed() {
    const unchanged = editing && editing.join() === selected.join()
    setEditing(null)
    setStep(unchanged ? 'recommendations' : 'building')
  }

  function edit() { setEditing(selected); setStep('challenges') }

  function goBack() {
    if (step === 'challenges' && editing) { setEditing(null); setStep('recommendations') }
    else if (step === 'challenges') onExit()
    else edit()
  }

  return <>
    <header className="lim-header bgp-header">
      <nav aria-label="Breadcrumb">
        <button className="bgp-back" aria-label="Go back" onClick={goBack}><Icon file="431f8.svg" /></button>
        <button className="bgp-back" onClick={onExit}>Pine Store</button><span aria-hidden="true">/</span><span aria-current="page">Business Growth Plan</span>
      </nav>
      <h1 id="lim-page-title" tabIndex={-1} ref={title}>Business Growth Plan</h1>
    </header>
    <div className="bgp-content">
      {step === 'challenges' && <ChallengePicker selected={selected} onToggle={toggle} onProceed={proceed} />}
      {step === 'building' && <PlanBuilder chosen={chosen} onDone={() => setStep('recommendations')} />}
      {step === 'recommendations' && <GrowthPlanResults key={selected.join()} chosen={chosen} onEdit={edit} onOpenProduct={onOpenProduct} onGuide={onGuide} />}
    </div>
  </>
}
