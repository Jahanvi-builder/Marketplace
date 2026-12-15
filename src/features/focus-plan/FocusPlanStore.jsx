// Prototype: a focus-plan journey for Pine Store. Merchants recognise situations, choose where
// to start, and get a plan that explains approaches before products. All content is sample data.
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, BookmarkCheck, Bookmark, Check, ChevronRight, CircleHelp, RotateCcw, Sparkles, X } from 'lucide-react'
import PartnerOfferingDetail from '../merchant-marketplace/PartnerOfferingDetail'
import GoogleAdsSetup from '../merchant-marketplace/GoogleAdsSetup'
import FocusProductPage from './FocusProductPage'
import FocusGuide from './FocusGuide'
import { approaches, challenges, groups, products, setAsideReasons, situations } from './focusPlanData'
import './focus-plan.css'

const STORAGE = 'pine-focus-plan-v1'
const empty = { marks: {}, dismissed: [], focus: null, setAside: {}, saved: [], already: [], looked: [], added: [], setups: {} }

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) || 'null')
    return saved && typeof saved === 'object' ? { ...empty, ...saved } : null
  } catch { return null }
}

const lower = text => text.charAt(0).toLowerCase() + text.slice(1)
const quote = id => `“${situations[id].text}.”`
const listWords = items => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`

export function planAreas(plan) {
  const counts = {}
  Object.keys(plan.marks).forEach(id => {
    const challenge = situations[id]?.challenge
    if (challenge) counts[challenge] = (counts[challenge] || 0) + (plan.marks[id] === 'yes' ? 1 : 0.5)
  })
  const marked = Object.keys(counts).sort((a, b) => counts[b] - counts[a])
  return [...marked, ...plan.added.filter(id => !marked.includes(id))]
}

function markedFor(plan, challenge) {
  return Object.keys(plan.marks).filter(id => situations[id]?.challenge === challenge)
}

function matchedSituations(plan, approachId) {
  return approaches[approachId].matches.filter(id => plan.marks[id])
}

function suggestion(plan, challenge) {
  const options = challenges[challenge].approaches.filter(id => !plan.setAside[id])
  if (!options.length) return null
  const ranked = [...options].sort((a, b) => matchedSituations(plan, b).length - matchedSituations(plan, a).length)
  const id = ranked[0]
  const matched = matchedSituations(plan, id)
  const reason = matched.length > 1
    ? `It matches ${matched.length === 2 ? 'both' : `all ${matched.length}`} things you told us.`
    : matched.length === 1 ? `It matches what you told us: ${quote(matched[0])}` : 'It is a common place to start for this.'
  return { id, reason }
}

function Crumbs({ items }) {
  return <nav className="fp-crumbs" aria-label="Breadcrumb">
    {items.map(([label, action], index) => <span key={label}>
      {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
      {action ? <button onClick={action}>{label}</button> : <span aria-current="page">{label}</span>}
    </span>)}
  </nav>
}

function Entry({ onStart, onBrowse, hasPlan, onResume }) {
  return <section className="fp-entry" aria-labelledby="fp-entry-title">
    <div className="fp-entry-copy">
      <h2 id="fp-entry-title">Find what's worth fixing first</h2>
      <p>Tell us what your week looks like. We'll show you ways to handle it, and products only where they help.</p>
      <div className="fp-row">
        {hasPlan
          ? <><button className="fp-primary" onClick={onResume}>Continue my plan</button><button className="fp-link" onClick={onStart}>Start again</button></>
          : <button className="fp-primary" onClick={onStart}>Start with my restaurant</button>}
        <button className="fp-link" onClick={onBrowse}>Browse the Store</button>
      </div>
      <p className="fp-note">Takes about two minutes. We don't look at your sales or accounts.</p>
    </div>
    <img className="fp-entry-art" src={`${import.meta.env.BASE_URL}images/illustrations/less-is-more/entry.png`} alt="" />
  </section>
}

function Situations({ plan, setPlan, onContinue, onBrowse }) {
  const [noneFits, setNoneFits] = useState(false)
  const [note, setNote] = useState('')
  const [noteSent, setNoteSent] = useState(false)
  const count = Object.keys(plan.marks).length

  function cycle(id) {
    setPlan(current => {
      const marks = { ...current.marks }
      if (!marks[id]) marks[id] = 'yes'
      else if (marks[id] === 'yes') marks[id] = 'sometimes'
      else delete marks[id]
      return { ...current, marks }
    })
  }

  function dismiss(group) {
    setPlan(current => {
      const marks = { ...current.marks }
      group.situations.forEach(item => delete marks[item.id])
      const dismissed = current.dismissed.includes(group.id) ? current.dismissed.filter(id => id !== group.id) : [...current.dismissed, group.id]
      return { ...current, marks, dismissed }
    })
  }

  return <section className="fp-panel" aria-labelledby="fp-situations-title">
    <div className="fp-panel-head">
      <div>
        <h2 id="fp-situations-title">Which of these happen at your restaurant?</h2>
        <p>Tap everything that sounds like your week. Tap again if it only happens sometimes.</p>
      </div>
    </div>
    <div className="fp-groups">
      {groups.map(group => {
        const dismissed = plan.dismissed.includes(group.id)
        const named = [...new Set(group.situations.filter(item => plan.marks[item.id]).map(item => challenges[item.challenge].title))]
        return <fieldset className="fp-group" key={group.id} data-dismissed={dismissed || undefined}>
          <legend>{group.title}</legend>
          {dismissed
            ? <p className="fp-muted">None of these. <button className="fp-link" onClick={() => dismiss(group)}>Undo</button></p>
            : <>
              <div className="fp-situations">
                {group.situations.map(item => {
                  const state = plan.marks[item.id]
                  return <button key={item.id} className="fp-situation" data-state={state} aria-pressed={Boolean(state)} onClick={() => cycle(item.id)}>
                    <span className="fp-check" aria-hidden="true">{state && <Check size={13} />}</span>
                    <span>{item.text}</span>
                    {state === 'sometimes' && <span className="fp-tag">Sometimes</span>}
                  </button>
                })}
              </div>
              <div className="fp-group-foot">
                <p className="fp-sounds" aria-live="polite">{named.length > 0 && <>Sounds like: <strong>{listWords(named.map(lower))}</strong></>}</p>
                <button className="fp-link fp-quiet" onClick={() => dismiss(group)}>None of these</button>
              </div>
            </>}
        </fieldset>
      })}
    </div>
    {noneFits && <div className="fp-callout" role="region" aria-label="None of these fit">
      <h3>Nothing here sounds like your restaurant?</h3>
      <p>This prototype only covers restaurants. You can look through the whole Store instead, or tell us what's going on.</p>
      <div className="fp-row"><button className="fp-secondary" onClick={onBrowse}>Browse the Store</button></div>
      {noteSent
        ? <p className="fp-muted" role="status">Thanks. We'll use this to improve the list. It won't change today's suggestions.</p>
        : <form className="fp-note-form" onSubmit={event => { event.preventDefault(); if (note.trim()) setNoteSent(true) }}>
          <label htmlFor="fp-note">Tell us what's going on <span className="fp-muted">Optional</span></label>
          <textarea id="fp-note" rows="3" maxLength={300} value={note} onChange={event => setNote(event.target.value)} />
          <p className="fp-muted">We'll use this to improve the list. It won't change today's suggestions.</p>
          <button className="fp-secondary" type="submit" disabled={!note.trim()}>Send</button>
        </form>}
    </div>}
    <div className="fp-panel-foot">
      <button className="fp-link fp-quiet" onClick={() => setNoneFits(value => !value)} aria-expanded={noneFits}>None of these sound like my restaurant</button>
      <div className="fp-row">
        <span className="fp-muted" aria-live="polite">{count ? `${count} marked` : 'Mark at least one to continue'}</span>
        <button className="fp-primary" disabled={!count} onClick={onContinue}>Continue</button>
      </div>
    </div>
  </section>
}

function FocusPicker({ plan, areas, onChoose, onBack }) {
  const [choice, setChoice] = useState(plan.focus && areas.includes(plan.focus) ? plan.focus : null)
  const [hint, setHint] = useState(false)
  const total = Object.keys(plan.marks).length

  return <section className="fp-panel fp-narrow" aria-labelledby="fp-focus-title">
    <div className="fp-panel-head"><div>
      <h2 id="fp-focus-title">You marked {total} {total === 1 ? 'thing' : 'things'} in {areas.length} areas. Where would you like to start?</h2>
      <p>Your other areas stay in your plan. You can switch any time.</p>
    </div></div>
    <div className="fp-options" role="radiogroup" aria-labelledby="fp-focus-title">
      {areas.map(id => {
        const marked = markedFor(plan, id)
        return <button key={id} role="radio" aria-checked={choice === id} className="fp-option" onClick={() => setChoice(id)}>
          <span className="fp-radio" aria-hidden="true" />
          <span><strong>{challenges[id].title}</strong><small>{marked.length} marked: {marked.map(item => lower(situations[item].text)).join('; ')}</small></span>
        </button>
      })}
    </div>
    <button className="fp-link" aria-expanded={hint} onClick={() => setHint(value => !value)}><CircleHelp size={16} aria-hidden="true" /> Not sure?</button>
    {hint && <p className="fp-hint">Two ways people decide: start with what costs you most each week, or with what's quickest to try. Either is a good start.</p>}
    <div className="fp-panel-foot">
      <button className="fp-secondary" onClick={onBack}>Back</button>
      <button className="fp-primary" disabled={!choice} onClick={() => onChoose(choice)}>Show my plan</button>
    </div>
  </section>
}

function Tradeoffs({ approach }) {
  return <dl className="fp-tradeoffs">
    <div><dt>Effort to start</dt><dd>{approach.effort}</dd></div>
    <div><dt>Time each week</dt><dd>{approach.weekly}</dd></div>
    <div><dt>How you pay</dt><dd>{approach.pay}</dd></div>
    <div><dt>You'll need</dt><dd>{approach.needs}</dd></div>
  </dl>
}

function SetAsideControl({ approachId, onSetAside }) {
  const [open, setOpen] = useState(false)
  if (!open) return <button className="fp-secondary" onClick={() => setOpen(true)}>Not for me</button>
  return <div className="fp-reasons" role="group" aria-label={`Why is ${approaches[approachId].title} not for you?`}>
    <span className="fp-muted">Why not?</span>
    {setAsideReasons.map(reason => <button key={reason} className="fp-chip" onClick={() => onSetAside(approachId, reason)}>{reason}</button>)}
    <button className="fp-link fp-quiet" onClick={() => setOpen(false)}>Cancel</button>
  </div>
}

function Plan({ plan, setPlan, areas, focus, restored, onDismissRestored, onApproach, onFocus, onReset, notice }) {
  const [changing, setChanging] = useState(false)
  const challenge = challenges[focus]
  const marked = markedFor(plan, focus)
  const suggest = suggestion(plan, focus)
  const active = challenge.approaches.filter(id => !plan.setAside[id])
  const related = active.filter(id => matchedSituations(plan, id).length || !marked.length)
  const others = active.filter(id => !related.includes(id))
  const asideHere = challenge.approaches.filter(id => plan.setAside[id])
  const focusProducts = new Set(challenge.approaches.flatMap(id => approaches[id].products))
  const saved = plan.saved.filter(id => focusProducts.has(id))
  const looked = plan.looked.filter(id => challenge.approaches.includes(id))
  const setups = Object.entries(plan.setups).filter(([id]) => focusProducts.has(id))
  const nextUp = areas.filter(id => id !== focus)

  function setAside(id, reason) {
    setPlan(current => ({ ...current, setAside: { ...current.setAside, [id]: reason } }))
    notice(`Got it. We've set aside “${lower(approaches[id].title)}”. You can bring it back from Set aside.`)
  }

  function approachCard(id, quiet) {
    const approach = approaches[id]
    const matched = matchedSituations(plan, id)
    return <li key={id} className={`fp-approach${quiet ? ' fp-approach--quiet' : ''}`}>
      <div className="fp-approach-head">
        <h4>{approach.title}</h4>
        {matched.length > 0 && <span className="fp-tag fp-tag--match">Matches what you said</span>}
        {plan.looked.includes(id) && <span className="fp-tag">Looked at</span>}
      </div>
      <Tradeoffs approach={approach} />
      <p className="fp-instore"><span>In Pine Store:</span> {approach.products.length
        ? approach.products.map(productId => <span key={productId} className="fp-product-name">{products[productId].title}{plan.saved.includes(productId) && <BookmarkCheck size={14} aria-label="saved" />}</span>)
        : <span className="fp-muted">Nothing yet</span>}</p>
      {approach.noProduct && <p className="fp-honest">{approach.noProduct}</p>}
      <div className="fp-row">
        {approach.products.length > 0 && <button className="fp-primary fp-small" onClick={() => onApproach(id)}>Look into this</button>}
        <SetAsideControl approachId={id} onSetAside={setAside} />
      </div>
    </li>
  }

  return <div className="fp-plan">
    {restored && <div className="fp-banner" role="status">
      <span>Welcome back. {looked.length ? `You were looking at ${lower(approaches[looked.at(-1)].title)}.` : 'Your plan is as you left it.'}</span>
      <button className="fp-icon" aria-label="Dismiss" onClick={onDismissRestored}><X size={16} /></button>
    </div>}
    <header className="fp-plan-head">
      <div>
        <p className="fp-eyebrow">Your plan</p>
        <h2>Focus: {challenge.title}</h2>
        {nextUp.length > 0 && <p className="fp-muted">Next up: {nextUp.map(id => challenges[id].title).join(' · ')}</p>}
      </div>
      {areas.length > 1 && <button className="fp-secondary" aria-expanded={changing} onClick={() => setChanging(value => !value)}>Change focus</button>}
    </header>
    {changing && <div className="fp-options fp-inline" role="radiogroup" aria-label="Choose your focus">
      {areas.map(id => <button key={id} role="radio" aria-checked={id === focus} className="fp-option" onClick={() => { onFocus(id); setChanging(false) }}>
        <span className="fp-radio" aria-hidden="true" /><span><strong>{challenges[id].title}</strong></span>
      </button>)}
    </div>}

    <section className="fp-understand" aria-label="What we understood">
      <div>
        <h3>What we heard</h3>
        {marked.length
          ? <ul className="fp-quotes">{marked.map(id => <li key={id}>{quote(id)}{plan.marks[id] === 'sometimes' && <span className="fp-muted"> (sometimes)</span>}</li>)}</ul>
          : <p>You added this from Guide.</p>}
      </div>
      <div><h3>What this usually means</h3><p>{challenge.meaning}</p></div>
      <div><h3>What we can't tell</h3><p>We can't see your sales or footfall, so treat this as a starting point, not a diagnosis.</p></div>
    </section>

    {(looked.length > 0 || saved.length > 0 || setups.length > 0) && <section className="fp-progress" aria-label="Your decisions so far">
      <h3>So far</h3>
      <p>
        {looked.length > 0 && `You looked at ${looked.length} ${looked.length === 1 ? 'approach' : 'approaches'}`}
        {saved.length > 0 && `${looked.length ? ' and saved ' : 'You saved '}${listWords(saved.map(id => products[id].title))}`}.
      </p>
      {setups.map(([id, status]) => <p key={id}><Check size={14} aria-hidden="true" /> {products[id].title}: {status}</p>)}
      {saved.length > 0 && setups.length === 0 && <p><strong>Next:</strong> choose an offer, or ask for a call from the provider.</p>}
    </section>}

    {suggest && <section className="fp-suggest" aria-label="Suggested first step">
      <Sparkles size={18} aria-hidden="true" />
      <p><strong>A good place to start:</strong> {lower(approaches[suggest.id].title)}. {suggest.reason}</p>
    </section>}

    <section aria-labelledby="fp-ways">
      <h3 id="fp-ways" className="fp-section-title">Ways to tackle it</h3>
      <ul className="fp-approaches">{related.map(id => approachCard(id, false))}</ul>
      {others.length > 0 && <details className="fp-details">
        <summary>Other ways, less related to what you told us ({others.length})</summary>
        <ul className="fp-approaches">{others.map(id => approachCard(id, true))}</ul>
      </details>}
    </section>

    {nextUp.length > 0 && <section aria-labelledby="fp-next">
      <h3 id="fp-next" className="fp-section-title">Next up</h3>
      <ul className="fp-next">{nextUp.map(id => <li key={id}>
        <div><strong>{challenges[id].title}</strong><p className="fp-muted">{markedFor(plan, id).length ? `${markedFor(plan, id).length} marked` : 'Added from Guide'} · Ready when you are.</p></div>
        <button className="fp-secondary" onClick={() => onFocus(id)}>Start this</button>
      </li>)}</ul>
    </section>}

    {asideHere.length > 0 && <details className="fp-details">
      <summary>Set aside ({asideHere.length})</summary>
      <ul className="fp-aside-list">{asideHere.map(id => <li key={id}>
        <span>{approaches[id].title} <span className="fp-muted">· {plan.setAside[id]}</span></span>
        <button className="fp-link" onClick={() => setPlan(current => { const next = { ...current.setAside }; delete next[id]; return { ...current, setAside: next } })}><RotateCcw size={14} aria-hidden="true" /> Bring back</button>
      </li>)}</ul>
    </details>}

    <p className="fp-foot-note">Approaches, trade-offs and offers are samples for this prototype. <button className="fp-link fp-quiet" onClick={onReset}>Start over</button></p>
  </div>
}

function ProductCard({ id, plan, onOpen, onSave, onAlready }) {
  const product = products[id]
  const saved = plan.saved.includes(id)
  const already = plan.already.includes(id)
  return <li className="fp-product">
    <img src={product.logo} alt="" />
    <div>
      <h4>{product.title}</h4>
      <p><span className="fp-muted">Why it fits:</span> {product.summary}</p>
      <p className="fp-muted">By {product.provider} · Sample offer: {product.offer}</p>
      {already && <p className="fp-tag">You already have this</p>}
    </div>
    <div className="fp-product-actions">
      <button className="fp-primary fp-small" onClick={() => onOpen(id)}>See full details</button>
      <button className="fp-link" onClick={() => onSave(id)}>{saved ? <><BookmarkCheck size={15} aria-hidden="true" /> Saved</> : <><Bookmark size={15} aria-hidden="true" /> Save to my plan</>}</button>
      <button className="fp-link fp-quiet" onClick={() => onAlready(id)}>{already ? 'Undo: I have this' : 'I already have this'}</button>
    </div>
  </li>
}

function ApproachView({ plan, focus, approachId, onApproach, onPlan, onOpen, onSave, onAlready, onCompareApproaches, onCompareProducts }) {
  const approach = approaches[approachId]
  const challenge = challenges[focus]
  const matched = matchedSituations(plan, approachId)
  const pair = challenge.compare?.includes(approachId) ? challenge.compare.find(id => id !== approachId) : null

  return <div className="fp-split">
    <aside className="fp-rail" aria-label="Your plan">
      <button className="fp-link" onClick={onPlan}><ArrowLeft size={15} aria-hidden="true" /> Your plan</button>
      <p className="fp-eyebrow">{challenge.title}</p>
      <ul>{challenge.approaches.filter(id => !plan.setAside[id]).map(id => <li key={id}>
        <button aria-current={id === approachId ? 'true' : undefined} onClick={() => onApproach(id)}>{approaches[id].title}</button>
      </li>)}</ul>
    </aside>
    <article className="fp-approach-page">
      <h2>{approach.title}</h2>
      {matched.length > 0 && <p className="fp-because">Because you said {matched.map(quote).join(' and ')}</p>}
      <section><h3>What it involves</h3><p>{approach.involves}</p></section>
      <section><h3>What to expect</h3><p>Results depend on your budget, location and competition nearby. We can't predict them.</p></section>
      <section><h3>Trade-offs</h3><Tradeoffs approach={approach} /></section>
      <section>
        <h3>{approach.products.length > 1 ? 'Products that fit' : 'Fits this approach'}</h3>
        <ul className="fp-products">{approach.products.map(id => <ProductCard key={id} id={id} plan={plan} onOpen={onOpen} onSave={onSave} onAlready={onAlready} />)}</ul>
        {approach.noProduct && <p className="fp-honest">{approach.noProduct}</p>}
      </section>
      <div className="fp-row">
        {pair && !plan.setAside[pair] && <button className="fp-secondary" onClick={() => onCompareApproaches([approachId, pair])}>Compare with {lower(approaches[pair].title)}</button>}
        {approach.products.length > 1 && <button className="fp-secondary" onClick={() => onCompareProducts(approachId)}>Compare these products</button>}
      </div>
    </article>
  </div>
}

function CompareView({ plan, compare, onOpen, onBackTo }) {
  const helpByPair = {
    'search|social': 'If people search for what you serve, start with search ads. If you have dishes people stop scrolling for, social ads may suit you better. You can try both.',
  }
  if (compare.kind === 'approaches') {
    const [a, b] = compare.ids
    const columns = compare.ids.map(id => ({ id, approach: approaches[id], product: products[approaches[id].products[0]], productId: approaches[id].products[0] }))
    return <section className="fp-panel" aria-labelledby="fp-compare-title">
      <button className="fp-link" onClick={onBackTo}><ArrowLeft size={15} aria-hidden="true" /> Back</button>
      <h2 id="fp-compare-title">Compare two ways to reach new customers</h2>
      <div className="fp-table-wrap"><table className="fp-table">
        <thead><tr><th scope="col"><span className="sr-only">Factor</span></th>{columns.map(column => <th scope="col" key={column.id}>{column.approach.title}<small>{column.product?.title}</small></th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Best when</th>{columns.map(c => <td key={c.id}>{c.approach.bestWhen}</td>)}</tr>
          <tr><th scope="row">What you need ready</th>{columns.map(c => <td key={c.id}>{c.approach.needs}</td>)}</tr>
          <tr><th scope="row">Setup</th>{columns.map(c => <td key={c.id}>{c.product?.setup}</td>)}</tr>
          <tr><th scope="row">How you pay</th>{columns.map(c => <td key={c.id}>{c.approach.pay}</td>)}</tr>
          <tr><th scope="row">Pine Store offer (sample)</th>{columns.map(c => <td key={c.id}>{c.product?.offer}</td>)}</tr>
          <tr><th scope="row"><span className="sr-only">Actions</span></th>{columns.map(c => <td key={c.id}>{c.productId && <button className="fp-primary fp-small" onClick={() => onOpen(c.productId)}>See {c.product.title}</button>}</td>)}</tr>
        </tbody>
      </table></div>
      {helpByPair[`${a}|${b}`] || helpByPair[`${b}|${a}`]
        ? <p className="fp-hint"><strong>Which fits you?</strong> {helpByPair[`${a}|${b}`] || helpByPair[`${b}|${a}`]}</p> : null}
      <p className="fp-muted">This is enough to choose which page to read. Check the full details before you commit.</p>
    </section>
  }
  const approach = approaches[compare.approach]
  const ids = approach.products.filter(id => !plan.already.includes(id))
  const owned = approach.products.filter(id => plan.already.includes(id))
  return <section className="fp-panel" aria-labelledby="fp-compare-title">
    <button className="fp-link" onClick={onBackTo}><ArrowLeft size={15} aria-hidden="true" /> Back</button>
    <h2 id="fp-compare-title">Compare products to {lower(approach.title)}</h2>
    {owned.length > 0 && <p className="fp-muted">Left out because you already have it: {owned.map(id => products[id].title).join(', ')}.</p>}
    <div className="fp-table-wrap"><table className="fp-table">
      <thead><tr><th scope="col"><span className="sr-only">Factor</span></th>{ids.map(id => <th scope="col" key={id}><img src={products[id].logo} alt="" />{products[id].title}<small>By {products[id].provider}</small></th>)}</tr></thead>
      <tbody>
        <tr><th scope="row">Best when</th>{ids.map(id => <td key={id}>{products[id].bestWhen}</td>)}</tr>
        <tr><th scope="row">What you need ready</th>{ids.map(id => <td key={id}>{products[id].needsShort}</td>)}</tr>
        <tr><th scope="row">Setup</th>{ids.map(id => <td key={id}>{products[id].setup}</td>)}</tr>
        <tr><th scope="row">Pricing</th>{ids.map(id => <td key={id}>{products[id].pricing}</td>)}</tr>
        <tr><th scope="row">Pine Store offer (sample)</th>{ids.map(id => <td key={id}>{products[id].offer}</td>)}</tr>
        <tr><th scope="row"><span className="sr-only">Actions</span></th>{ids.map(id => <td key={id}><button className="fp-primary fp-small" onClick={() => onOpen(id)}>See full details</button>{plan.saved.includes(id) && <span className="fp-tag">Saved</span>}</td>)}</tr>
      </tbody>
    </table></div>
    <p className="fp-muted">The differences shown are samples to validate with each provider.</p>
  </section>
}

export default function FocusPlanStore({ onBrowseStore }) {
  const initial = useRef(load())
  const [plan, setPlan] = useState(() => initial.current || empty)
  const [restored, setRestored] = useState(Boolean(initial.current?.focus))
  const [stack, setStack] = useState(() => [{ name: 'entry' }])
  const [guideOpen, setGuideOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [status, setStatus] = useState('')
  const title = useRef(null)
  const view = stack.at(-1)
  const areas = useMemo(() => planAreas(plan), [plan])
  const focus = plan.focus && areas.includes(plan.focus) ? plan.focus : areas[0]

  useEffect(() => { try { localStorage.setItem(STORAGE, JSON.stringify(plan)) } catch { /* storage unavailable */ } }, [plan])
  useEffect(() => { document.querySelector('.main-panel')?.scrollTo(0, 0); title.current?.focus() }, [stack.length, view.name])
  useEffect(() => { if (!status) return; const timer = setTimeout(() => setStatus(''), 6000); return () => clearTimeout(timer) }, [status])

  const go = next => setStack(current => [...current, next])
  const replace = next => setStack(current => [...current.slice(0, -1), next])
  const back = () => setStack(current => current.length > 1 ? current.slice(0, -1) : current)
  const toPlan = () => setStack(current => {
    const index = current.findIndex(item => item.name === 'plan')
    return index >= 0 ? current.slice(0, index + 1) : [...current, { name: 'plan' }]
  })

  function openApproach(id) {
    setPlan(current => current.looked.includes(id) ? current : { ...current, looked: [...current.looked, id] })
    if (view.name === 'approach') replace({ name: 'approach', approach: id })
    else go({ name: 'approach', approach: id })
  }

  function openProduct(id, from = 'plan') {
    const approachId = from === 'plan' ? (view.approach || view.compare?.approach || view.compare?.ids?.[0] || challenges[focus].approaches.find(item => approaches[item].products.includes(id))) : null
    if (from === 'guide') setGuideOpen(false)
    go({ name: 'product', product: id, from, approach: approachId })
  }

  function toggleSaved(id) {
    const saved = plan.saved.includes(id)
    setPlan(current => ({ ...current, saved: saved ? current.saved.filter(item => item !== id) : [...current.saved, id] }))
    setStatus(saved ? `Removed ${products[id].title} from your plan.` : `Saved ${products[id].title} to your plan.`)
  }

  function toggleAlready(id) {
    setPlan(current => ({ ...current, already: current.already.includes(id) ? current.already.filter(item => item !== id) : [...current.already, id] }))
  }

  function chooseFocus(id) {
    setPlan(current => ({ ...current, focus: id }))
    if (view.name !== 'plan') toPlan()
    else setStatus(`Focus changed to ${lower(challenges[id].title)}. Your other areas are still in your plan.`)
  }

  function startPlan() {
    if (areas.length === 1) {
      setPlan(current => ({ ...current, focus: areas[0] }))
      go({ name: 'plan' })
    } else go({ name: 'focus' })
  }

  function reset() {
    setPlan(empty)
    setMessages([])
    setRestored(false)
    setStack([{ name: 'entry' }])
  }

  function addFromGuide(id) {
    if (areas.includes(id)) return false
    setPlan(current => ({ ...current, added: [...current.added, id], focus: current.focus || focus || id }))
    return true
  }

  const crumbsFor = () => {
    const planCrumb = ['Your plan', toPlan]
    if (view.name === 'approach') return [planCrumb, [challenges[focus].title, toPlan], [approaches[view.approach].title]]
    if (view.name === 'compare') return [planCrumb, ['Compare']]
    if (view.name === 'product' || view.name === 'setup') {
      const product = products[view.product]
      if (view.from === 'guide') return [['Guide', () => { back(); setGuideOpen(true) }], [product.title]]
      return [planCrumb, ...(view.approach ? [[approaches[view.approach].title, back]] : []), [product.title]]
    }
    return null
  }
  const crumbs = crumbsFor()
  const inJourney = !['entry', 'situations', 'focus'].includes(view.name)
  const product = view.product && products[view.product]
  const because = view.approach ? matchedSituations(plan, view.approach) : []

  return <div className="fp-store">
    <header className="fp-header">
      <div>
        {crumbs ? <Crumbs items={crumbs} /> : null}
        <h1 tabIndex={-1} ref={title}>Pine Store</h1>
      </div>
      <div className="fp-row">
        {inJourney && view.name !== 'plan' && <button className="fp-secondary" onClick={toPlan}>Your plan</button>}
        <button className="fp-guide-button" onClick={() => setGuideOpen(true)} aria-expanded={guideOpen}><Sparkles size={16} aria-hidden="true" /> Ask Guide</button>
      </div>
    </header>
    <p className="fp-status" role="status" aria-live="polite">{status}</p>

    <div className="fp-body">
      {view.name === 'entry' && <Entry hasPlan={Boolean(plan.focus)} onResume={() => go({ name: 'plan' })} onStart={() => { if (plan.focus) reset(); go({ name: 'situations' }) }} onBrowse={onBrowseStore} />}
      {view.name === 'situations' && <Situations plan={plan} setPlan={setPlan} onContinue={startPlan} onBrowse={onBrowseStore} />}
      {view.name === 'focus' && <FocusPicker plan={plan} areas={areas} onBack={back} onChoose={id => { setPlan(current => ({ ...current, focus: id })); go({ name: 'plan' }) }} />}
      {view.name === 'plan' && focus && <Plan plan={plan} setPlan={setPlan} areas={areas} focus={focus} restored={restored} onDismissRestored={() => setRestored(false)}
        onApproach={openApproach} onFocus={chooseFocus} onReset={reset} notice={setStatus} />}
      {view.name === 'approach' && <ApproachView plan={plan} focus={focus} approachId={view.approach} onApproach={openApproach} onPlan={toPlan}
        onOpen={openProduct} onSave={toggleSaved} onAlready={toggleAlready}
        onCompareApproaches={ids => go({ name: 'compare', compare: { kind: 'approaches', ids } })}
        onCompareProducts={id => go({ name: 'compare', compare: { kind: 'products', approach: id } })} />}
      {view.name === 'compare' && <CompareView plan={plan} compare={view.compare} onOpen={openProduct} onBackTo={back} />}
      {view.name === 'product' && <div className="fp-product-page">
        <div className="fp-context">
          <p>{view.from === 'guide'
            ? 'You opened this from Guide. It is not in your plan unless you save it.'
            : because.length ? <>In your plan because you said {because.map(quote).join(' and ')}</> : <>In your plan under {lower(challenges[focus].title)}.</>}</p>
          <div className="fp-row">
            <button className="fp-secondary" onClick={() => toggleSaved(view.product)}>{plan.saved.includes(view.product) ? <><BookmarkCheck size={15} aria-hidden="true" /> Saved to my plan</> : <><Bookmark size={15} aria-hidden="true" /> Save to my plan</>}</button>
            <button className="fp-link fp-quiet" onClick={() => toggleAlready(view.product)}>{plan.already.includes(view.product) ? 'Undo: I have this' : 'I already have this'}</button>
          </div>
        </div>
        {product.rich
          ? <PartnerOfferingDetail product={{ id: view.product, ...product }} products={[]} backLabel="Your plan" onBack={back} onOpen={() => {}}
            onStart={() => go({ name: 'setup', product: view.product, from: view.from, approach: view.approach })} onGuide={() => setGuideOpen(true)}
            onCallback={() => setPlan(current => ({ ...current, setups: { ...current.setups, [view.product]: 'Callback requested' } }))} onViewRequests={toPlan} />
          : <FocusProductPage id={view.product} product={product} onGuide={() => setGuideOpen(true)} onDone={toPlan}
            onCallback={() => setPlan(current => ({ ...current, setups: { ...current.setups, [view.product]: 'Callback requested' } }))} />}
      </div>}
      {view.name === 'setup' && <GoogleAdsSetup product={{ id: view.product, ...product }} onBack={back} onGuide={() => setGuideOpen(true)}
        onFinish={(_, state) => {
          setPlan(current => ({ ...current, setups: { ...current.setups, [view.product]: state }, saved: current.saved.includes(view.product) ? current.saved : [...current.saved, view.product] }))
          setStatus('Setup started. Finish it in Google Ads to use the offer.')
          toPlan()
        }} />}
    </div>

    <FocusGuide open={guideOpen} onClose={() => setGuideOpen(false)} messages={messages} setMessages={setMessages}
      plan={plan} areas={areas} focus={focus} suggestion={focus ? suggestion(plan, focus) : null}
      onOpenProduct={id => openProduct(id, 'guide')} onAdd={addFromGuide}
      onCompare={approachId => { setGuideOpen(false); go({ name: 'compare', compare: { kind: 'products', approach: approachId } }) }}
      onChangeFocus={() => { setGuideOpen(false); toPlan() }} />
  </div>
}
