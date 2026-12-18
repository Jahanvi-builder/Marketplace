import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ChevronRight, ShieldTick, Store, X } from 'reicon-react'
import StoreHeader, { merchantProfile } from './StoreHeader'
import meta from '../../assets/figma/visual-store/096de.png'

import './business-growth-plan.css'

const files = import.meta.glob('../../assets/figma/growth-plan/*', { eager: true, query: '?url', import: 'default' })
const asset = filename => files[`../../assets/figma/growth-plan/${filename}`]

export const challenges = [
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
  shipping: ['Shiprocket', 'Coordinate deliveries and keep track of your orders.', '1779f.png', 'Custom pricing'],
  'campaign-agent': ['Campaign Analyser', 'Understand how your marketing campaigns are performing.', 'campaign-icon.svg', 'Free'],
}

const solutions = {
  customers: ['google-ads', 'meta-ads', 'campaign-agent'],
  posters: ['meta-ads', 'google-ads'],
  orders: ['urbanpiper', 'petpooja-orders', 'limetray', 'shipping'],
  staff: ['pagarbook'],
  kitchen: ['petpooja-pos', 'restroworks', 'pagarbook'],
  waste: ['restroworks', 'petpooja-pos'],
  bookings: ['google-ads', 'meta-ads', 'campaign-agent'],
  stock: ['petpooja-pos', 'restroworks'],
  dispatch: ['urbanpiper', 'limetray', 'petpooja-orders', 'shipping'],
}

export const outcomes = {
  customers: ['Get more customers', 'through your door'],
  posters: ['Promote your restaurant', 'with eye-catching ads'],
  orders: ['Manage all your food delivery', 'apps in one place'],
  staff: ['Plan shifts and pay', 'your staff with ease'],
  kitchen: ['Run your kitchen', 'more efficiently'],
  waste: ['Cut food waste', 'with better stock control'],
  bookings: ['Fill more tables', 'with local discovery'],
  stock: ['Keep ingredient stock', 'always in check'],
  dispatch: ['Keep up with delivery', 'pickups in the rush'],
}

export const productsFor = id => solutions[id].map(key => [key, ...catalog[key]])
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches


export function Icon({ file }) {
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

  return <section className="bgp-board" aria-labelledby="bgp-challenges">
    <header className="bgp-board-head">
      <h2 id="bgp-challenges">What’s slowing your <span>restaurant</span> down?</h2>
      <p>Pick up to 3 challenges and we’ll help you build a plan to solve them.</p>
    </header>
    <div className={`bgp-choices-wrap${expanded ? '' : ' bgp-choices-wrap--collapsed'}`}>
      <div className="bgp-tiles" id="bgp-choices">
        {challenges.map(([id, label, icon], index) => {
          const order = selected.indexOf(id)
          const checked = order >= 0
          const hidden = !expanded && index >= 6
          return <button key={id} type="button" className="bgp-tile" style={{ '--i': index }} aria-pressed={checked} inert={hidden || undefined}
            aria-disabled={!checked && full} onClick={() => choose(id, checked)}>
            <span className="bgp-tile-top">
              <span className="bgp-tile-icon"><Icon file={icon} /></span>
              <span className="bgp-tile-mark" aria-hidden="true">{checked && <Check size={12} />}</span>
            </span>
            <span className="bgp-tile-label">{label}</span>
          </button>
        })}
      </div>
      <button className="bgp-reveal" aria-expanded={expanded} aria-controls="bgp-choices" onClick={() => setExpanded(value => !value)}>
        {expanded ? 'View less' : 'View all'} <ChevronDown size={16} aria-hidden="true" />
      </button>
    </div>
    <div className="bgp-actions">
      <span key={nudge} className={`bgp-count${nudge ? ' bgp-count--nudge' : ''}${selected.length ? ' bgp-count--on' : ''}`} aria-live="polite">
        Selected {selected.length}/3
      </span>
      <button className="lim-primary" disabled={!selected.length} onClick={onProceed}>Proceed</button>
    </div>
  </section>
}

export function Logo({ logo }) {
  return <span className={`bgp-product-logo bgp-logo--${logo.replace('.png', '')}`}>
    {logo === 'meta' ? <img src={meta} alt="" /> : <Icon file={logo} />}
  </span>
}


function PlanBuilder({ chosen, onDone }) {
  const [stage, setStage] = useState(0)
  const STEP = 1100
  const steps = [
    { id: 'context', icon: <Store size={18} aria-hidden="true" />, label: 'Reading your business', chips: [merchantProfile.type, merchantProfile.area, merchantProfile.device] },
    ...chosen.map(([id, label, icon]) => ({ id, icon: <Icon file={icon} />, label: `Matching tools for “${label.toLowerCase()}”` })),
    { id: 'fit', icon: <ShieldTick size={18} aria-hidden="true" />, label: `Keeping tools that work with your ${merchantProfile.device}` },
  ]
  const ready = stage > steps.length

  useEffect(() => {
    if (reducedMotion()) { const t = setTimeout(onDone, 600); return () => clearTimeout(t) }
    const timers = steps.map((_, index) => setTimeout(() => setStage(index + 1), 300 + index * STEP))
    timers.push(setTimeout(() => setStage(steps.length + 1), 300 + steps.length * STEP))
    timers.push(setTimeout(onDone, 300 + steps.length * STEP + 1300))
    return () => timers.forEach(clearTimeout)
  }, [])

  const state = index => ready || stage > index + 1 ? 'done' : stage === index + 1 ? 'active' : 'waiting'
  const matched = index => ready || stage > index + 1

  return <section className={`bgp-builder2${ready ? ' is-ready' : ''}`} aria-labelledby="bgp-builder-title" aria-busy={!ready}>
    <div className="bgp-builder-glow" aria-hidden="true" />
    <div className="bgp-builder2-steps">
      <h2 id="bgp-builder-title">{ready ? 'Your growth plan is ready' : 'Building your growth plan'}</h2>
      <p className="bgp-builder-sub">For your {merchantProfile.type.toLowerCase()} in {merchantProfile.area}, around the {chosen.length === 1 ? 'challenge' : `${chosen.length} challenges`} you picked.</p>
      <div className="bgp-build-progress" role="progressbar" aria-label="Building your plan" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={Math.min(stage, steps.length)}>
        <span style={{ width: `${ready ? 100 : Math.max(4, (Math.max(stage - 1, 0) + 0.5) / steps.length * 100)}%` }} />
      </div>
      <p className="bgp-build-status" aria-live="polite">
        <span className="bgp-build-status-icon" aria-hidden="true">{ready ? <Check size={16} /> : <span className="bgp-spinner" />}</span>
        <span key={ready ? 'ready' : stage}>{ready ? 'Plan ready, opening it now' : steps[Math.max(stage - 1, 0)].label}</span>
      </p>
    </div>
    <div className="bgp-preview" aria-hidden="true">
      <span className="bgp-preview-label">Your plan</span>
      {chosen.map(([id, label, icon], index) => <div key={id} className={`bgp-preview-row${matched(index + 1) ? ' is-matched' : ''}`}>
        <span className="bgp-preview-icon"><Icon file={icon} /></span>
        <span className="bgp-preview-text"><strong>{outcomes[id][0]}</strong><small>{label}</small></span>
        <span className="bgp-build-logos">{productsFor(id).map(([key, , , logo], i) => <span key={key} style={{ '--i': i }}><Logo logo={logo} /></span>)}</span>
      </div>)}
    </div>
  </section>
}

function ProductCard({ product, index, started, active, onSelect }) {
  const [key, name, summary, logo, offer] = product
  return <li style={{ '--i': index }}>
    <button className={`bgp-product bgp-listing${active ? ' is-active' : ''}`} onClick={() => onSelect(key)} aria-label={`${name}. ${offer}. Open details`}>
      <span className="bgp-listing-art"><Logo logo={logo} /></span>
      <span className="bgp-product-copy">
        <strong>{name}</strong>
        <span>{summary}</span>
        <span className="bgp-listing-meta"><span className="bgp-listing-star"><Icon file="60ab7.svg" /></span><span>4.6 (59)</span><i aria-hidden="true" /><span>{offer}</span></span>
      </span>
      {started ? <span className="bgp-started">Requested</span> : <span className="bgp-product-arrow" aria-hidden="true"><ChevronRight size={18} /></span>}
    </button>
  </li>
}

function CompareDialog({ dialogRef, challenge, products, onSelect }) {
  const [id, label, icon] = challenge
  return <dialog ref={dialogRef} className="lim-walkthrough bgp-compare" aria-labelledby={`bgp-compare-${id}`}>
    <div className="bgp-compare-head">
      <span className="bgp-group-icon"><Icon file={icon} /></span>
      <h2 id={`bgp-compare-${id}`}>{label}</h2>
    </div>
    <div className="bgp-table-wrap">
      <table className="bgp-table" style={{ '--cols': products.length }}>
        <thead><tr><th scope="col"><span className="sr-only">Detail</span></th>
          {products.map(([key, name, , logo]) => <th key={key} scope="col"><Logo logo={logo} /><span>{name}</span></th>)}
        </tr></thead>
        <tbody>
          <tr><th scope="row">What it does</th>{products.map(([key, , summary]) => <td key={key}>{summary}</td>)}</tr>
          <tr><th scope="row">Rating</th>{products.map(([key]) => <td key={key}><span className="bgp-rating"><Icon file="60ab7.svg" /> 4.6 (59) · Sample</span></td>)}</tr>
          <tr><th scope="row">Offer</th>{products.map(([key, , , , offer]) => <td key={key}><strong className="bgp-offer">{offer}</strong></td>)}</tr>
          <tr className="bgp-table-actions"><td />{products.map(([key, name]) => <td key={key}>
            <button className="bgp-secondary" aria-label={`Open ${name}`} onClick={() => { dialogRef.current.close(); onSelect(key) }}>Open</button>
          </td>)}</tr>
        </tbody>
      </table>
    </div>
    <form method="dialog"><button className="bgp-close" aria-label="Close comparison">×</button></form>
  </dialog>
}

function ProductPanel({ id, lookupProduct, started, onClose, onFullPage }) {
  const row = catalog[id]
  const details = lookupProduct?.(id) || {}
  const [name, summary, logo, offer] = row
  const benefits = (details.benefits || []).map(item => Array.isArray(item) ? item : [item])
  const steps = details.steps || []
  const close = useRef(null)
  useEffect(() => { close.current?.focus({ preventScroll: true }) }, [id])
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape' && !document.querySelector('dialog[open]')) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return <>
    <button type="button" className="bgp-side-scrim" aria-label="Close panel" tabIndex={-1} onClick={onClose} />
    <aside className="bgp-panel-side" aria-labelledby="bgp-side-title" key={id}>
      <header className="bgp-side-head">
        <div className="bgp-side-title">
          <Logo logo={logo} />
          <h2 id="bgp-side-title">{name}</h2>
        </div>
        <button ref={close} className="bgp-ghost-close" aria-label="Close panel" onClick={onClose}><X size={18} aria-hidden="true" /></button>
      </header>
      <div className="bgp-side-body">
        <div className="bgp-side-row">
          <p>{details.provider || 'Partner'} · Partner solution</p>
          {started ? <span className="bgp-badge bgp-badge--done">Requested</span> : <span className="bgp-badge">{offer}</span>}
        </div>
        <div className="bgp-side-card">
          <dl>
            <dt>Provider</dt><dd>{details.provider || 'Partner'}</dd>
            <dt>Offer</dt><dd>{offer}</dd>
            <dt>Rating</dt><dd><span className="bgp-rating"><Icon file="60ab7.svg" /> 4.6 (59) · Sample</span></dd>
          </dl>
          <p>{summary}</p>
        </div>
        {!!benefits.length && <section className="bgp-side-section">
          <h3>How it helps</h3>
          <ul className="bgp-side-card bgp-side-benefits">{benefits.map(([title, desc]) => <li key={title}><span><Check size={14} aria-hidden="true" /></span><div><strong>{title}</strong>{desc && <p>{desc}</p>}</div></li>)}</ul>
        </section>}
        {!!steps.length && <section className="bgp-side-section">
          <h3>Getting started ({steps.length})</h3>
          <ol className="bgp-side-tiles">{steps.map((step, i) => <li key={i} className="bgp-side-card"><span>{i + 1}</span><strong>{Array.isArray(step) ? step[0] : step}</strong></li>)}</ol>
        </section>}
      </div>
      <footer className="bgp-side-foot">
        <button className="lim-primary" onClick={() => onFullPage(id)}>View full details</button>
      </footer>
    </aside>
  </>
}

function ProgressRing({ done, total }) {
  const r = 20, c = 2 * Math.PI * r, gap = 6, seg = c / total - gap
  return <div className="bgp-ring" role="img" aria-label={`${done} of ${total} challenges started`}>
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => <circle key={i} cx="24" cy="24" r={r} className={i < done ? 'is-done' : ''}
        style={{ strokeDasharray: `${seg} ${c - seg}`, strokeDashoffset: -(i * (seg + gap)) }} />)}
    </svg>
    <span><strong>{done}/{total}</strong><small>started</small></span>
  </div>
}

function GrowthPlanResults({ chosen, onEdit, onOpenProduct, onGuide, lookupProduct, startedIds, panel, setPanel, active, setActive }) {
  const compare = useRef(null)
  const challenge = chosen.find(([id]) => id === active) || chosen[0]
  const [id, , icon] = challenge
  const products = productsFor(id)
  const [highlight, tail] = outcomes[id]
  const startedChallenge = cid => solutions[cid].some(key => startedIds.includes(key))
  const done = chosen.filter(([cid]) => startedChallenge(cid)).length

  function choose(cid) { setActive(cid); setPanel(null) }

  return <div className="bgp-results">
    <section className="bgp-hero" aria-labelledby="bgp-plan-title">
      <div className="bgp-hero-top">
        <div className="bgp-hero-title">
          <h2 id="bgp-plan-title">Your challenges</h2>
          <p>Pick one to see the solutions for it.</p>
        </div>
        <div className="bgp-hero-tools">
          <ProgressRing done={done} total={chosen.length} />
          <button className="bgp-secondary bgp-edit" onClick={onEdit}>Edit challenges</button>
        </div>
      </div>
      <div className="bgp-challenge-row">
        <div className="bgp-challenges" role="tablist" aria-label="Your challenges">
          {chosen.map(([cid, label, cicon], index) => <button key={cid} role="tab" id={`bgp-tab-${cid}`} aria-controls="bgp-solutions"
            aria-selected={cid === id} className="bgp-challenge" style={{ '--i': index }} onClick={() => choose(cid)}>
            <span className="bgp-challenge-num">{String(index + 1).padStart(2, '0')}</span>
            <span className="bgp-challenge-icon"><Icon file={cicon} /></span>
            <span className="bgp-challenge-label">{label}</span>
            <span className="bgp-challenge-meta">{startedChallenge(cid) && <i className="bgp-dot" aria-label="Started" />}{solutions[cid].length} {solutions[cid].length === 1 ? 'solution' : 'solutions'}</span>
          </button>)}
        </div>
      </div>
    </section>

    <section id="bgp-solutions" role="tabpanel" aria-labelledby={`bgp-tab-${id}`} className={`bgp-solutions bgp-tone-${chosen.indexOf(challenge)}`} key={id}>
      <header className="bgp-solutions-head">
        <div>
          <span className="bgp-solutions-eyebrow">{products.length} {products.length === 1 ? 'solution' : 'solutions'} for this challenge</span>
          <h2><span>{highlight}</span> {tail}</h2>
        </div>
        <div className="bgp-group-actions">
          <button className="lim-text-button" onClick={() => onGuide(`Show me more ways to ${highlight.toLowerCase()} ${tail}`)}>Explore more <Icon file="ddfa2.svg" /></button>
          {products.length > 1 && <button className="bgp-secondary" aria-haspopup="dialog" onClick={() => compare.current.showModal()}>Compare</button>}
        </div>
      </header>
      <ul className={`bgp-products bgp-products--${products.length}`}>
        {products.map((product, index) => <ProductCard key={product[0]} product={product} index={index}
          started={startedIds.includes(product[0])} active={panel === product[0]} onSelect={setPanel} />)}
      </ul>
      {products.length > 1 && <CompareDialog dialogRef={compare} challenge={challenge} products={products} onSelect={setPanel} />}
    </section>

    <section className="bgp-closing">
      <h2>Want to explore more solutions for your business?</h2>
      <button className="bgp-secondary" onClick={() => onGuide('Show me more tools for my restaurant')}><Icon file="ea8ee.png" /> Ask Guide</button>
    </section>
    {panel && <ProductPanel id={panel} lookupProduct={lookupProduct} started={startedIds.includes(panel)}
      onClose={() => setPanel(null)} onFullPage={key => onOpenProduct(key, 'plan')} />}
  </div>
}

export default function BusinessGrowthPlan({ onExit, onOpenProduct, onGuide, lookupProduct, startedIds = [], initialSelected = [] }) {
  const [step, setStep] = useState('challenges')
  const [selected, setSelected] = useState(initialSelected)
  const [editing, setEditing] = useState(null)
  const [panel, setPanel] = useState(null)
  const [active, setActive] = useState(null)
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
    setPanel(null)
    if (!unchanged) setActive(selected[0])
    setStep(unchanged ? 'recommendations' : 'building')
  }

  function edit() { setEditing(selected); setPanel(null); setStep('challenges') }

  function goBack() {
    if (step === 'challenges' && editing) { setEditing(null); setStep('recommendations') }
    else if (step === 'challenges') onExit()
    else edit()
  }

  return <>
    <StoreHeader sub title="Business Growth Plan" titleRef={title} onBack={goBack} onGuide={onGuide}
      crumbs={[['Pine Store', onExit], ['Business Growth Plan']]} />
    <div className={`bgp-content${step === 'recommendations' && panel ? ' bgp-content--split' : ''}`}>
      {step === 'challenges' && <ChallengePicker selected={selected} onToggle={toggle} onProceed={proceed} />}
      {step === 'building' && <PlanBuilder chosen={chosen} onDone={() => setStep('recommendations')} />}
      {step === 'recommendations' && <GrowthPlanResults chosen={chosen} onEdit={edit} onOpenProduct={onOpenProduct} onGuide={onGuide} lookupProduct={lookupProduct} startedIds={startedIds}
        panel={panel} setPanel={setPanel} active={active} setActive={setActive} />}
    </div>
  </>
}
