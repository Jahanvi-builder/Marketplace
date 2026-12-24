import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Users, X } from 'reicon-react'
import StoreHeader, { merchantProfile } from './StoreHeader'
import meta from '../../assets/figma/visual-store/096de.png'

import './business-growth-plan.css'

const files = import.meta.glob('../../assets/figma/growth-plan/*', { eager: true, query: '?url', import: 'default' })
const asset = filename => files[`../../assets/figma/growth-plan/${filename}`]
// A tool's logo as an image URL, for places that show a plain <img> (Guide's facts card).
export const logoUrl = logo => (logo === 'meta' ? meta : asset(logo))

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
  'petpooja-pos': ['Petpooja - Restaurant manager', 'Send orders straight to the kitchen and track ingredient stock from your POS.', '0c6f1.png', 'First month free'],
  pagarbook: ['PagarBook', 'Plan shifts, track attendance, and use staff hours to run payroll.', 'e6d42.png', 'Free'],
  restroworks: ['Restroworks', 'Manage recipes, ingredient stock, and kitchen orders in one system.', 'b7d8f.png', 'Paid'],
  'google-ads': ['Google Ads for Business', 'Reach people searching for restaurants like yours on Google Search and Maps.', '9c031.png', 'First month free'],
  'meta-ads': ['Meta Ads', 'Promote your menu and offers to nearby diners on Instagram and Facebook.', 'meta', 'Free'],
  urbanpiper: ['UrbanPiper', 'Send delivery orders straight into your existing POS.', '9e9fc.png', 'First month free'],
  'petpooja-orders': ['Petpooja - Online Order Management', 'Handle Swiggy and Zomato orders from the same POS you use for billing.', '0c6f1.png', 'Free'],
  limetray: ['LimeTray Merge', 'Bring delivery orders into your POS and update menus from one place.', '64929.png', 'Free'],
  shipping: ['Shiprocket', 'Coordinate deliveries and keep track of your orders.', '1779f.png', 'Custom pricing'],
  'campaign-agent': ['Campaign Analyser', 'Understand how your marketing campaigns are performing.', 'campaign-icon.svg', 'Free'],
  intercom: ['Intercom', 'Reply to customer messages from your website and apps in one inbox.', 'a1a50.png', 'Plans available'],
  'zoho-books': ['Zoho Books', 'Bring your invoices, expenses and business accounts together.', 'a13cd.png', 'Plans available'],
}

const solutions = {
  customers: ['google-ads', 'meta-ads', 'campaign-agent', 'intercom'],
  posters: ['meta-ads', 'google-ads'],
  orders: ['urbanpiper', 'petpooja-orders', 'limetray', 'shipping', 'petpooja-pos'],
  staff: ['pagarbook'],
  kitchen: ['petpooja-pos', 'restroworks', 'pagarbook'],
  waste: ['restroworks', 'petpooja-pos'],
  bookings: ['google-ads', 'meta-ads', 'campaign-agent', 'intercom'],
  stock: ['petpooja-pos', 'restroworks', 'zoho-books'],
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

// Sample KPI until real numbers exist: active PineOne merchants using each solution.
const sampleUsers = ['1.2k', '860', '2.4k', '540', '3.1k', '1.8k', '720', '1.5k']
export const activeUsers = key => sampleUsers[[...key].reduce((sum, c) => sum + c.charCodeAt(0), 0) % sampleUsers.length]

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
      <div className="bgp-board-title">
        <h2 id="bgp-challenges">What’s slowing your <span>restaurant</span> down?</h2>
        <p>Pick up to 3 challenges and we’ll help you build a plan to solve them.</p>
      </div>
      <div className="bgp-actions">
        <span key={nudge} className={`bgp-count${nudge ? ' bgp-count--nudge' : ''}${selected.length ? ' bgp-count--on' : ''}`} aria-live="polite">
          Selected {selected.length}/3
        </span>
        <button className="lim-primary" disabled={!selected.length} onClick={onProceed}>Proceed</button>
      </div>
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
  </section>
}

export function Logo({ logo }) {
  return <span className={`bgp-product-logo bgp-logo--${logo.replace('.png', '')}`}>
    {logo === 'meta' ? <img src={meta} alt="" /> : <Icon file={logo} />}
  </span>
}


function PlanBuilder({ chosen, onDone }) {
  // A short checklist moment: each picked challenge ticks off, then the plan opens (about 3 seconds).
  const [stage, setStage] = useState(0)
  const STEP = 750
  const ready = stage > chosen.length

  useEffect(() => {
    if (reducedMotion()) { const t = setTimeout(onDone, 600); return () => clearTimeout(t) }
    const timers = chosen.map((_, index) => setTimeout(() => setStage(index + 1), 250 + index * STEP))
    timers.push(setTimeout(() => setStage(chosen.length + 1), 250 + chosen.length * STEP))
    timers.push(setTimeout(onDone, 250 + chosen.length * STEP + 900))
    return () => timers.forEach(clearTimeout)
  }, [])

  const state = index => stage > index + 1 ? 'done' : stage === index + 1 ? 'active' : 'waiting'

  return <section className={`bgp-check${ready ? ' is-ready' : ''}`} aria-labelledby="bgp-builder-title" aria-busy={!ready}>
    <h2 id="bgp-builder-title" aria-live="polite">{ready ? 'Your growth plan is ready' : 'Building your growth plan'}</h2>
    <ul className="bgp-check-list">
      {chosen.map(([id, label, icon], index) => <li key={id} className={`is-${state(index)}`} style={{ '--i': index }}>
        <span className="bgp-check-icon" aria-hidden="true"><Icon file={icon} /></span>
        <span className="bgp-check-label">{label}</span>
        <span className="bgp-check-mark" aria-label={state(index) === 'done' ? 'Done' : undefined}>
          {state(index) === 'done' ? <Check size={14} aria-hidden="true" /> : state(index) === 'active' ? <span className="bgp-spinner" aria-hidden="true" /> : null}
        </span>
      </li>)}
    </ul>
  </section>
}

export function ProductCard({ product, index, started, active, onSelect }) {
  const [key, name, summary, logo, offer] = product
  return <li style={{ '--i': index }}>
    <button className={`bgp-product bgp-listing${active ? ' is-active' : ''}`} onClick={() => onSelect(key)} aria-label={`${name}. ${started ? (typeof started === 'string' ? started : 'Requested') : offer}. Open details`}>
      <span className="bgp-listing-art"><Logo logo={logo} /></span>
      <span className="bgp-product-copy">
        <strong>{name}</strong>
        <span>{summary}</span>
        <span className="bgp-listing-meta"><span className="bgp-listing-users"><Users size={12} aria-hidden="true" /></span><span>{activeUsers(key)} active users</span>{started ? <span className="bgp-started bgp-started--meta">{typeof started === 'string' ? started : 'Requested'}</span> : <span className="bgp-badge">{offer}</span>}</span>
      </span>
      <span className="bgp-product-arrow" aria-hidden="true"><ChevronRight size={18} /></span>
    </button>
  </li>
}

// Sample comparison facts for the demo. Real partners will supply their own.
export const compareFacts = {
  'google-ads': { start: 'Self setup in PineOne', time: 'About 15 minutes', pos: 'Not needed', price: 'You set a daily budget', support: 'Google support, chat and email', data: 'Business name, category and location' },
  'meta-ads': { start: 'Self setup in PineOne', time: 'About 10 minutes', pos: 'Not needed', price: 'You set a daily budget', support: 'Meta support, chat', data: 'Business name, menu photos and location' },
  'campaign-agent': { start: 'Activate the agent', time: 'Under 5 minutes', pos: 'Not needed', price: 'Free', support: 'Pine Labs support', data: 'Read-only campaign results' },
  intercom: { start: 'Callback from Intercom', time: '1 to 2 days', pos: 'Not needed', price: 'From ₹2,500 a month', support: 'Intercom support, chat', data: 'Business name and contact details' },
  'petpooja-pos': { start: 'Callback from Petpooja', time: '2 to 3 days', pos: 'Connects to Pine Labs POS', price: 'From ₹10,000 a year', support: 'Petpooja support, phone and chat', data: 'Business details and menu' },
  pagarbook: { start: 'Self setup in PineOne', time: 'About 20 minutes', pos: 'Not needed', price: 'Free plan available', support: 'PagarBook support, phone', data: 'Business name and staff list' },
  restroworks: { start: 'Callback from Restroworks', time: '1 to 2 weeks', pos: 'Connects to Pine Labs POS', price: 'Custom quote', support: 'Restroworks account manager', data: 'Business details, menu and outlets' },
  urbanpiper: { start: 'Callback from UrbanPiper', time: '3 to 5 days', pos: 'Connects to Pine Labs POS', price: 'From ₹1,500 a month', support: 'UrbanPiper support, chat', data: 'Business details and menu' },
  'petpooja-orders': { start: 'Callback from Petpooja', time: '2 to 3 days', pos: 'Connects to Pine Labs POS', price: 'From ₹6,000 a year', support: 'Petpooja support, phone and chat', data: 'Business details and menu' },
  limetray: { start: 'Callback from LimeTray', time: '3 to 5 days', pos: 'Connects to Pine Labs POS', price: 'From ₹1,200 a month', support: 'LimeTray support, phone', data: 'Business details and menu' },
  shipping: { start: 'Self setup in PineOne', time: 'About 15 minutes', pos: 'Not needed', price: 'Pay per delivery', support: 'Shiprocket support, chat', data: 'Pickup address and order details' },
  'zoho-books': { start: 'Self setup in PineOne', time: 'About 30 minutes', pos: 'Imports Pine Labs settlements', price: 'From ₹749 a month', support: 'Zoho support, chat and email', data: 'Business details and settlements' },
}

function useCompareLimit() {
  const query = '(max-width: 639px)'
  const [small, setSmall] = useState(() => window.matchMedia?.(query).matches)
  useEffect(() => {
    const list = window.matchMedia?.(query)
    if (!list) return
    const onChange = event => setSmall(event.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [])
  return small ? 2 : 3
}

// Square-style compare page: a few columns you can swap, rows grouped by the questions a merchant asks.
export function ComparePage({ challenge, chosen, onOpenProduct, image }) {
  const [cid, label] = challenge
  const products = productsFor(cid)
  const limit = useCompareLimit()
  const [slots, setSlots] = useState(() => products.slice(0, 3).map(([key]) => key))
  const shown = slots.slice(0, Math.min(limit, products.length))
  const columns = shown.map(key => products.find(([k]) => k === key))
  const helps = key => chosen.filter(([id]) => productsFor(id).some(([k]) => k === key))

  function swap(index, key) {
    setSlots(list => {
      const next = [...list]
      const other = next.indexOf(key)
      if (other >= 0) next[other] = next[index]
      next[index] = key
      return next
    })
  }

  const fact = (field) => ([key]) => compareFacts[key]?.[field] || '—'
  const groups = [
    ['For your plan', [
      ['Helps with', ([key]) => <span className="bgp-cmpp-tags">{helps(key).map(([id, text]) => <span key={id}>{text}</span>)}</span>],
      ['Active users', ([key]) => <span className="bgp-rating"><span className="bgp-listing-users"><Users size={12} aria-hidden="true" /></span>{activeUsers(key)}</span>],
    ]],
    ['Getting started', [
      ['How you start', fact('start')],
      ['Time to go live', fact('time')],
      ['Works with your POS', fact('pos')],
    ]],
    ['Cost', [
      ['Offer', ([, , , , offer]) => <strong className="bgp-offer">{offer}</strong>],
      ['Pricing', fact('price')],
    ]],
    ['Support and data', [
      ['Support', fact('support')],
      ['What’s shared', fact('data')],
    ]],
  ]

  return <section className="bgp-cmpp" aria-labelledby="bgp-cmpp-title" style={{ '--cols': columns.length }}>
    <header className="bgp-cmpp-intro">
      {image && <span className="bgp-cmpp-icon" aria-hidden="true"><img src={image} alt="" /></span>}
      <div className="bgp-cmpp-introtext">
      <h2 id="bgp-cmpp-title">{label}</h2>
      <p>{products.length > columns.length ? `Showing ${columns.length} of ${products.length} tools. Use the menus to swap one in.` : `${products.length} tools for this challenge.`}</p>
      </div>
    </header>
    <div className="bgp-cmpp-heads" role="group" aria-label="Tools being compared">
      <span className="bgp-cmpp-gutter" aria-hidden="true" />
      {columns.map(([key, name, summary, logo], index) => <div key={index} className="bgp-cmpp-head">
        <span className="bgp-cmpp-art"><Logo logo={logo} /></span>
        {/* A swap menu only helps when there are more tools than columns */}
        {products.length > columns.length ? <label className="bgp-cmpp-switch">
          <span className="sr-only">Tool {index + 1}</span>
          {/* Phones show the full name (it wraps); the native menu sits over it to swap */}
          <span className="bgp-cmpp-switch-name" aria-hidden="true">{name}</span>
          <select value={key} onChange={event => swap(index, event.target.value)}>
            {products.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label> : <h3 className="bgp-cmpp-name">{name}</h3>}
        <p>{summary}</p>
        <button className="lim-primary" onClick={() => onOpenProduct(key, 'compare')}>Full details</button>
      </div>)}
    </div>
    {groups.map(([title, rows]) => <div key={title} className="bgp-cmpp-group" role="table" aria-label={title}>
      <h3>{title}</h3>
      {rows.map(([rowLabel, value]) => <div key={rowLabel} className="bgp-cmpp-row" role="row">
        <span className="bgp-cmpp-label" role="rowheader">{rowLabel}</span>
        {columns.map((product, index) => <span key={index} className="bgp-cmpp-cell" role="cell" data-label={rowLabel}>{value(product)}</span>)}
      </div>)}
    </div>)}
    <p className="bgp-cmpp-note">Details on this page are sample data for the demo.</p>
  </section>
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
            <dt>Active users</dt><dd><span className="bgp-rating"><span className="bgp-listing-users"><Users size={12} aria-hidden="true" /></span> {activeUsers(id)} · Sample</span></dd>
          </dl>
          <p>{summary}</p>
        </div>
        {!!benefits.length && <section className="bgp-side-section">
          <h3>How will it help my business?</h3>
          <ul className="ps-benefits">{benefits.map(([title, desc]) => <li key={title}>
            <span className="ps-benefit-icon"><Check size={16} aria-hidden="true" /></span>
            <div><strong>{title}</strong>{desc && <p>{desc}</p>}</div>
          </li>)}</ul>
        </section>}
        {!!steps.length && <section className="bgp-side-section">
          <h3>Get started in {steps.length} steps</h3>
          <ol className="ps-steps">{steps.map((step, i) => <li key={i}><span>{i + 1}</span><strong>{Array.isArray(step) ? step[0] : step}</strong></li>)}</ol>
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

function ChallengeCard({ challenge, index, started, startedIds, panel, setPanel, onCompare, onGuide }) {
  const [cid, label, cicon] = challenge
  const products = productsFor(cid)
  const [highlight, tail] = outcomes[cid]
  const [open, setOpen] = useState(false)
  const shown = open ? products : products.slice(0, 3)
  const more = products.length - 3
  return <section className="bgp-ccard" aria-labelledby={`bgp-ccard-${cid}`} style={{ '--i': index }}>
    <header className="bgp-ccard-head">
      <div className="bgp-ccard-title">
        <p className="bgp-ccard-eyebrow"><span className="bgp-ccard-icon"><Icon file={cicon} /></span>{label}{started && <span className="bgp-ccard-started">Started</span>}</p>
        <h2 id={`bgp-ccard-${cid}`}><span>{highlight}</span> {tail}</h2>
      </div>
      <div className="bgp-group-actions">
        <button className="lim-text-button" onClick={() => onGuide(`Show me more ways to ${highlight.toLowerCase()} ${tail}`)}>Explore more <Icon file="ddfa2.svg" /></button>
        {products.length > 1 && <button className="bgp-secondary" onClick={() => onCompare(cid)}>Compare</button>}
      </div>
    </header>
    <ul className="bgp-products bgp-ccard-products">
      {shown.map((product, i) => <ProductCard key={product[0]} product={product} index={i}
        started={startedIds.includes(product[0])} active={panel === product[0]} onSelect={setPanel} />)}
    </ul>
    {more > 0 && <button className="bgp-ccard-more" aria-expanded={open} onClick={() => setOpen(value => !value)}>
      {open ? 'Show less' : `Show all ${products.length}`}<ChevronDown size={16} aria-hidden="true" />
    </button>}
  </section>
}

function GrowthPlanResults({ chosen, onEdit, onCompare, onGuide, lookupProduct, startedIds, panel, setPanel, onOpenProduct }) {
  const startedChallenge = cid => solutions[cid].some(key => startedIds.includes(key))
  const done = chosen.filter(([cid]) => startedChallenge(cid)).length

  return <div className="bgp-results bgp-results--cards">
    <div className="bgp-plan-bar">
      <ProgressRing done={done} total={chosen.length} />
      <button className="bgp-secondary bgp-edit" onClick={onEdit}>Edit challenges</button>
    </div>
    {chosen.map((challenge, index) => <ChallengeCard key={challenge[0]} challenge={challenge} index={index}
      started={startedChallenge(challenge[0])} startedIds={startedIds} panel={panel} setPanel={setPanel}
      onCompare={onCompare} onGuide={onGuide} />)}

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
    if (step === 'compare') setStep('recommendations')
    else if (step === 'challenges' && editing) { setEditing(null); setStep('recommendations') }
    else if (step === 'challenges') onExit()
    else edit()
  }

  return <>
    <StoreHeader sub title={step === 'compare' ? 'Compare' : 'Business Growth Plan'} titleRef={title} onBack={goBack} onGuide={onGuide}
      crumbs={step === 'compare'
        ? [['Pine Store', onExit], ['Business Growth Plan', () => setStep('recommendations')], ['Compare']]
        : [['Pine Store', onExit], ['Business Growth Plan']]} />
    <div className={`bgp-content${step === 'recommendations' && panel ? ' bgp-content--split' : ''}`}>
      {step === 'challenges' && <ChallengePicker selected={selected} onToggle={toggle} onProceed={proceed} />}
      {step === 'building' && <PlanBuilder chosen={chosen} onDone={() => setStep('recommendations')} />}
      {step === 'compare' && <ComparePage challenge={chosen.find(([id]) => id === active) || chosen[0]} chosen={chosen} onOpenProduct={onOpenProduct} />}
      {step === 'recommendations' && <GrowthPlanResults chosen={chosen} onEdit={edit} onCompare={cid => { setActive(cid); setPanel(null); setStep('compare') }} onOpenProduct={onOpenProduct} onGuide={onGuide} lookupProduct={lookupProduct} startedIds={startedIds}
        panel={panel} setPanel={setPanel} active={active} setActive={setActive} />}
    </div>
  </>
}
