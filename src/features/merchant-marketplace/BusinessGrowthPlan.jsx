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

const sections = [
  {
    id: 'kitchen', highlight: 'Run your kitchen', tail: 'more efficiently',
    description: 'Keep orders, ingredients, and staff shifts organised, even during the rush.',
    products: [
      ['Petpooja - Restaurant manager', 'Send orders straight to the kitchen and track ingredient stock from your POS.', '0c6f1.png', 'First month Free', 'petpooja-pos'],
      ['PagarBook', 'Plan shifts, track attendance, and use staff hours to run payroll.', 'e6d42.png', 'Free', 'pagarbook'],
      ['Restroworks', 'Manage recipes, ingredient stock, and kitchen orders in one system.', 'b7d8f.png', 'Paid', 'restroworks'],
    ],
  },
  {
    id: 'marketing', highlight: 'Get more customers', tail: 'through your door',
    description: 'Run ads to reach people nearby and help local diners discover your restaurant.',
    products: [
      ['Google Ads for Business', 'Reach people searching for restaurants like yours on Google Search and Maps.', '9c031.png', 'First month Free', 'google-ads'],
      ['Meta Ads', 'Promote your menu and offers to nearby diners on Instagram and Facebook.', 'meta', 'Free', 'meta-ads'],
    ],
  },
  {
    id: 'delivery', highlight: 'Manage all your food delivery', tail: 'apps in one place',
    description: 'Bring Swiggy and Zomato orders into one workflow so your team can keep up during the rush.',
    products: [
      ['UrbanPiper', 'Send delivery orders straight into your existing POS.', '9e9fc.png', 'First month Free', 'urbanpiper'],
      ['Petpooja - Online Order Management', 'Handle Swiggy and Zomato orders from the same POS you use for billing.', '0c6f1.png', 'Free', 'petpooja-orders'],
      ['LimeTray Merge', 'Bring delivery orders into your POS and update menus from one place.', '64929.png', 'Free', 'limetray'],
    ],
  },
]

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

function GrowthSnapshot({ loading, onBack, onViewPlan }) {
  const metrics = useRef(null)
  const [activeCard, setActiveCard] = useState(0)

  function showCard(index) {
    const track = metrics.current
    track.scrollTo({ left: index ? track.scrollWidth - track.clientWidth : 0 })
    setActiveCard(index)
  }

  return <section className="bgp-panel bgp-snapshot" aria-labelledby="bgp-snapshot-title">
    <div className="bgp-panel-heading">
      <div>
        <h2 id="bgp-snapshot-title">A glimpse of where your business stands and its growth potential</h2>
        <p>You are one step away from unlocking your business growth</p>
      </div>
      <div className="bgp-actions">
        <button className="bgp-secondary" onClick={onBack}>Back</button>
        {loading
          ? <span className="bgp-secondary bgp-loading" role="status"><Icon file="b142f.svg" /> Creating your growth plan</span>
          : <button className="lim-primary" onClick={onViewPlan}>View my growth plan</button>}
      </div>
    </div>
    <div className="bgp-metrics" ref={metrics} onScroll={event => {
      const track = event.currentTarget
      setActiveCard(Number(track.scrollLeft > (track.scrollWidth - track.clientWidth) / 2))
    }}>
      <article className="bgp-revenue" aria-label="Yearly sales comparison">
        <div className="bgp-current"><span>Your yearly sales at present</span><strong>₹24,00,000</strong></div>
        <div className="bgp-potential"><span>Yearly sales of top restaurants in your city</span><strong>₹72,00,000</strong></div>
        <div className="bgp-badge">
          <Icon file="842f9.svg" />
          <span>Growth potential<strong>300%</strong>of current revenue</span>
        </div>
      </article>
      <article className="bgp-visits" aria-label="Daily customer visits comparison">
        <div className="bgp-radial">
          <Icon file="b1cfb.svg" />
          <div><strong>{loading ? '55%' : '65%'}</strong><small>Increase in daily customer visits</small></div>
        </div>
        <div className="bgp-visits-values">
          <span>Daily customer visits current <strong>123</strong></span>
          <span>Daily customer visits top restaurants <strong>203</strong></span>
        </div>
      </article>
    </div>
    <div className="bgp-pagination" aria-label="Growth metrics">
      {['Yearly sales', 'Daily customer visits'].map((label, index) => <button key={label}
        aria-label={label} aria-pressed={activeCard === index} onClick={() => showCard(index)} />)}
    </div>
    <p className="bgp-sample">Illustrative figures for this prototype.</p>
  </section>
}

function ProductAction({ name, destination, onOpenProduct }) {
  return <button className="bgp-secondary" aria-label={`View details for ${name}`} onClick={() => onOpenProduct(destination, 'plan')}>View details</button>
}

function RecommendationSection({ section, onOpenProduct, onGuide }) {
  const compare = useRef(null)
  const { id, highlight, tail, description, products } = section

  return <section className={`bgp-group bgp-group--${id}`} aria-labelledby={`bgp-${id}`}>
    <div className="bgp-group-actions">
      <button className="lim-text-button" aria-haspopup="dialog" onClick={() => compare.current.showModal()}>Compare products</button>
      <button className="lim-text-button" onClick={() => onGuide(`Show me more ways to ${highlight.toLowerCase()} ${tail}`)}>Explore more <Icon file="ddfa2.svg" /></button>
    </div>
    <h2 id={`bgp-${id}`}><span>{highlight}</span> {tail}</h2>
    <p>{description}</p>
    <ul className="bgp-products">
      {products.map(([name, summary, logo, offer, destination]) => <li key={name} className="bgp-product">
        <span className={`bgp-product-logo bgp-logo--${logo.replace('.png', '')}`}>
          {logo === 'meta' ? <img src={meta} alt="" /> : <Icon file={logo} />}
        </span>
        <div className="bgp-product-copy">
          <h3>{name}</h3><p>{summary}</p>
          <span className="bgp-rating" aria-label={`Sample rating 4.6 out of 5, 59 reviews. ${offer}`}><Icon file="60ab7.svg" /> 4.6 (59) <span>·</span> {offer}</span>
        </div>
        <ProductAction name={name} destination={destination} onOpenProduct={onOpenProduct} />
      </li>)}
    </ul>
    <dialog ref={compare} className="lim-walkthrough bgp-compare" aria-labelledby={`bgp-compare-${id}`}>
      <h2 id={`bgp-compare-${id}`}>Compare products</h2>
      <div className="bgp-plans" style={{ '--cols': products.length }}>
        <div className="bgp-plan-labels" aria-hidden="true"><span /><span>What it does</span><span>Rating</span><span>Offer</span></div>
        {products.map(([name, summary, logo, offer, destination]) => <article key={name} className="bgp-plan">
          <header>
            <span className={`bgp-product-logo bgp-logo--${logo.replace('.png', '')}`}>{logo === 'meta' ? <img src={meta} alt="" /> : <Icon file={logo} />}</span>
            <h3>{name}</h3>
          </header>
          <p><span className="bgp-plan-label">What it does</span>{summary}</p>
          <p><span className="bgp-plan-label">Rating</span><span className="bgp-rating"><Icon file="60ab7.svg" /> 4.6 (59) · Sample</span></p>
          <p><span className="bgp-plan-label">Offer</span><strong className="bgp-offer">{offer}</strong></p>
          <ProductAction name={name} destination={destination} onOpenProduct={(...args) => { compare.current.close(); onOpenProduct(...args) }} />
        </article>)}
      </div>
      <form method="dialog"><button className="bgp-close" aria-label="Close comparison">×</button></form>
    </dialog>
  </section>
}

export default function BusinessGrowthPlan({ onExit, onOpenProduct, onGuide }) {
  const [step, setStep] = useState('challenges')
  const [selected, setSelected] = useState([])
  const [editing, setEditing] = useState(false)
  const title = useRef(null)
  const chosen = selected.map(id => challenges.find(challenge => challenge[0] === id))
  const groupOrder = [...new Set(chosen.map(challenge => challenge[3]))]

  useEffect(() => {
    if (step !== 'loading') title.current?.focus()
  }, [step])

  useEffect(() => {
    if (step !== 'loading') return
    const timer = setTimeout(() => setStep('snapshot'), 900)
    return () => clearTimeout(timer)
  }, [step])

  function toggle(id) {
    setSelected(items => items.includes(id) ? items.filter(item => item !== id) : items.length < 3 ? [...items, id] : items)
  }

  function goBack() {
    if (step === 'challenges' && editing) { setEditing(false); setStep('recommendations') }
    else if (step === 'challenges') onExit()
    else setStep(step === 'recommendations' ? 'snapshot' : 'challenges')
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
      {step === 'challenges' && <ChallengePicker selected={selected} onToggle={toggle} onProceed={() => { setStep(editing ? 'recommendations' : 'loading'); setEditing(false) }} />}
      {(step === 'loading' || step === 'snapshot') && <GrowthSnapshot loading={step === 'loading'} onBack={goBack} onViewPlan={() => setStep('recommendations')} />}
      {step === 'recommendations' && <div className="bgp-results">
        <div className="bgp-results-head">
          <h2>Here are our top recommendations</h2>
          <div className="bgp-chosen">
            {chosen.map(([id, label]) => <span key={id} className="bgp-chip">{label}</span>)}
            <button className="lim-text-button" onClick={() => { setEditing(true); setStep('challenges') }}>Edit challenges</button>
          </div>
        </div>
        {groupOrder.map(id => sections.find(section => section.id === id)).map(section =>
          <RecommendationSection key={section.id} section={section} onOpenProduct={onOpenProduct} onGuide={onGuide} />
        )}
        <section className="bgp-closing">
          <h2>Want to explore more solutions for your business?</h2>
          <button className="bgp-secondary" onClick={() => onGuide('Show me more tools for my restaurant')}><Icon file="ea8ee.png" /> Ask Guide</button>
        </section>
      </div>}
    </div>
  </>
}
