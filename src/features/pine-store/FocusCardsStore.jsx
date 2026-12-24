// Focus cards layout: pick challenges on image cards, watch the plan build, then work on one
// challenge at a time from the plan home. Built from the Focus components (see ?sheet=focus).
import { useEffect, useRef, useState } from 'react'
import { Logo } from '../merchant-marketplace/BusinessGrowthPlan'
import { outcomes, productsFor, compareFacts, logoUrl, activeUsers } from '../merchant-marketplace/BusinessGrowthPlan'
import StoreHeader from '../merchant-marketplace/StoreHeader'
import { partnerProducts } from '../merchant-marketplace/partnerProducts'
import { PickButton, SolutionRow, SidePanel, CompareGrid } from './PineStoreKit'
import { ImageChallengeCard, ImageCardGrid, FocusPickBar, FocusCard, FocusGrid, ChallengeBanner, SolutionList, PopularShelf, ToolShelf, FocusBuilder, focusImage } from './FocusKit'
import { focusOrder, focusTitles, focusEyebrow, shelfLines } from './focusData'
import './focus-screens.css'

// One name per challenge across the picker, builder, page title and compare.
const nameOf = id => focusTitles[id][0]
const logosFor = id => { const all = productsFor(id); return { logos: all.slice(0, 4).map(p => p[3]), more: Math.max(0, all.length - 4) } }
// Quick look facts: sample detail for the demo, a sentence or two each. The first one opens by default.
const facts = (key, name = 'the partner') => {
  const f = compareFacts[key] || {}
  const lower = t => t ? t[0].toLowerCase() + t.slice(1) : ''
  return [
    f.start && ['How you start', `${f.start}. You can be live in ${lower(f.time)}. Pine Store shares your ${lower(f.data)}, so you don’t fill them in again.`, true],
    f.price && ['Pricing', `${f.price}. Billed by ${name}, with no extra fee from Pine Store. You can stop anytime.`],
    f.pos && ['Works with your POS', f.pos === 'Not needed' ? 'Nothing to install. It runs on its own next to your Pine Labs POS.' : `${f.pos}. Orders and sales sync on their own, so there’s no double entry.`],
    f.support && ['Support', `${f.support}. Pine Labs support can also help if you get stuck.`],
  ].filter(Boolean)
}
// The main button says what actually happens next for this tool, and the done state says what comes after.
const action = key => {
  const start = compareFacts[key]?.start || ''
  if (start.startsWith('Callback from')) return { label: 'Request a callback', done: 'Requested', note: `${start.replace('Callback from ', '')} will call you to get started.` }
  if (start.startsWith('Activate')) return { label: 'Activate', done: 'Activated' }
  return { label: 'Start setup', done: 'Setup started' }
}
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const STEP_MS = 1400

// One product per picked challenge, never the same product twice.
// Popular skips tools the merchant has already started on.
function popularFor(picked, statuses = {}) {
  const seen = new Set(Object.keys(statuses))
  return picked.map(id => {
    const product = productsFor(id).find(([key]) => !seen.has(key))
    if (!product) return null
    seen.add(product[0])
    return { key: product[0], name: product[1], logo: product[3], challenge: focusEyebrow[id], line: shelfLines[product[0]] || product[2], product }
  }).filter(Boolean)
}

function Landing({ selected, setSelected, onBuild, editing, fresh, statuses }) {
  const [note, setNote] = useState('')
  const full = selected.length >= 3
  const toggle = id => {
    if (selected.includes(id)) { setNote(''); return setSelected(list => list.filter(x => x !== id)) }
    if (full) return setNote('Remove one to pick another.')
    setSelected(list => [...list, id])
  }
  return <div className={`psk-fscreen psk-fscreen--landing${selected.length ? ' is-picking' : ''}`}>
    <div className="psk-fscreen-introrow">
      <div className="psk-fscreen-intro">
        <h2 className="psk-display">What’s slowing your <span className="psk-hl-line"><span className="psk-hl">restaurant</span> down?</span></h2>
        <p className="psk-body psk-muted">{fresh ? 'Pick up to 3 for your next plan.' : editing ? 'Change your picks and your plan updates to match.' : 'Pick up to 3 and we’ll build a plan around them.'}</p>
      </div>
      {/* Web: the button sits beside the heading, where the eye already is */}
      <div className="psk-focus-pick psk-focus-pick--top"><PickButton count={selected.length} note={note} onClick={onBuild} /></div>
    </div>
    <ImageCardGrid>
      {/* A challenge with a live tool is solved and leaves the picker. Requested ones stay, with no tag. */}
      {focusOrder.filter(id => rankFor(id, statuses) < 2 || selected.includes(id)).map(id => <ImageChallengeCard key={id} id={id} title={focusTitles[id][0]} line={focusTitles[id][1]}
        selected={selected.includes(id)} disabled={full && !selected.includes(id)} onToggle={toggle} />)}
    </ImageCardGrid>
    <FocusPickBar className="psk-focus-pick--bottom"><PickButton count={selected.length} note={note} onClick={onBuild} onClear={() => { setNote(''); setSelected([]) }} /></FocusPickBar>
  </div>
}

function Building({ picked, onDone }) {
  const items = picked.map(id => ({ id, label: nameOf(id) }))
  const [stage, setStage] = useState(() => reducedMotion() ? items.length : 0)
  useEffect(() => {
    const t = setTimeout(() => stage >= items.length ? onDone() : setStage(s => s + 1), stage >= items.length ? 900 : STEP_MS)
    return () => clearTimeout(t)
  }, [stage])
  return <div className="psk-fscreen psk-fscreen--build"><FocusBuilder items={items} stage={stage} /></div>
}

// One example of each kind of start has its full flow in the demo; the rest are shortened.
const fullDemo = { urbanpiper: 1, 'google-ads': 1, 'campaign-agent': 1 }
const demoNote = key => fullDemo[key] ? { full: true } : { text: 'This flow is shortened in the demo. For every step, try UrbanPiper, Google Ads or Campaign Analyser.' }

// What the merchant has started for a challenge, read from My products: "1 live" wins over "2 requested".
const progressFor = (id, statuses) => {
  const s = productsFor(id).map(([k]) => statuses[k]).filter(Boolean)
  const live = s.filter(x => x === 'Live').length
  return live ? `${live} live` : s.length ? `${s.length} requested` : undefined
}

// Returning to a plan: challenges still to start lead, requested ones move down, live ones go last.
const rankFor = (id, statuses) => { const p = progressFor(id, statuses) || ''; return p.endsWith('live') ? 2 : p ? 1 : 0 }

const allStarted = (picked, statuses) => picked.length > 0 && picked.every(id => rankFor(id, statuses) > 0)

// Every tool across all challenges, so a request from an earlier plan can still be opened.
const allTools = () => focusOrder.flatMap(productsFor)
// A tool can help more than one challenge: name the one it was requested from, if we know it.
const requestedFrom = {}
const challengeOf = (key, picked) => requestedFrom[key] || [...picked, ...focusOrder].find(id => productsFor(id).some(([k]) => k === key))
const ago = at => { const d = Math.max(0, Math.floor((Date.now() - new Date(at)) / 864e5)); return d === 0 ? 'today' : d === 1 ? '1 day ago' : `${d} days ago` }
const requestRows = (requests, picked) => requests.map(({ key, status, at }) => {
  const product = allTools().find(([k]) => k === key)
  return product && { key, name: product[1], logo: product[3], challenge: focusEyebrow[challengeOf(key, picked)], line: `${status === 'Setup started' ? 'Setup started' : 'Requested'} ${ago(at)}` }
}).filter(Boolean)

function PlanHome({ picked, statuses, requests, onOpen, onView, onAllRequests }) {
  const order = picked.map((id, i) => [id, rankFor(id, statuses), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([id]) => id)
  const started = allStarted(picked, statuses)
  const rows = requestRows(requests, picked)
  const popular = <PopularShelf items={popularFor(picked, statuses)} onView={onView} className={rows.length ? 'psk-pshelf--card' : ''} />
  return <div className="psk-fscreen">
    <FocusGrid>{order.map((id, i) => <FocusCard key={id} id={id} lead={i === 0} startHere={i === 0 && !started} status={progressFor(id, statuses)} eyebrow={focusEyebrow[id]} outcome={outcomes[id]} {...logosFor(id)} onOpen={onOpen} />)}</FocusGrid>
    {rows.length ? <div className="psk-plan-more">
      <ToolShelf id="psk-requests-title" className="psk-pshelf--card" title="In progress" items={rows.slice(0, 3)} onView={onView}
        more={rows.length > 3 ? [`View all (${rows.length})`, onAllRequests] : undefined} />
      {popular}
    </div> : popular}
  </div>
}

// In progress page: PineOne's operations table (Settlements style: bordered container, muted head row,
// status pill, an action column with a small outline button only where the merchant has something to do).
// Tapping a row opens the same product side panel the Store uses everywhere.
const fmtDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const fmtTime = d => `${fmtDate(d)}, ${new Date(d).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase()}`
function Requests({ requests, onView, onStart }) {
  const rows = requests.map(({ key, status, at }) => {
    const p = allTools().find(([k]) => k === key)
    return p && { key, name: p[1], logo: p[3], pitch: shelfLines[key] || p[2], setup: status === 'Setup started', at }
  }).filter(Boolean)
  return <div className="psk-fscreen psk-prog">
    <div className="psk-prog-table">
      <table>
        <thead><tr><th>Tool</th><th>Status</th><th>Started</th><th aria-label="Actions" /></tr></thead>
        <tbody>{rows.map(r => <tr key={r.key} tabIndex={0} onClick={() => onView(r.key)} onKeyDown={e => { if (e.key === 'Enter') onView(r.key) }}>
          <td><span className="psk-prog-tool"><span className="psk-prog-logo"><Logo logo={r.logo} /></span><span><b>{r.name}</b><small>{r.pitch}</small></span></span></td>
          <td><span className="psk-prog-chip">{r.setup ? 'Setup started' : 'Requested'}</span></td>
          <td className="psk-prog-muted">{fmtTime(r.at)}</td>
          <td className="psk-prog-act">{r.setup && <button type="button" className="psk-prog-btn" onClick={e => { e.stopPropagation(); onStart(r.key) }}>Continue setup</button>}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </div>
}

function Challenge({ id, statuses, onView, onCompare }) {
  const rows = productsFor(id)
  return <div className="psk-fscreen psk-fscreen--challenge">
    <ChallengeBanner id={id} eyebrow={focusEyebrow[id]} outcome={outcomes[id]} />
    <SolutionList title="Tools that help" onCompare={rows.length > 1 ? onCompare : undefined}>
      {rows.map((p, i) => <SolutionRow key={p[0]} product={p} index={i} started={statuses[p[0]]} onSelect={() => onView(p[0])} />)}
    </SolutionList>
  </div>
}

const PLAN_KEY = 'pine-store-plan'
function loadPlan() {
  try { const v = JSON.parse(sessionStorage.getItem(PLAN_KEY)); if (v && Array.isArray(v.picked)) return v } catch { /* no saved plan */ }
  return { picked: [] }
}
function savePlan(v) { try { sessionStorage.setItem(PLAN_KEY, JSON.stringify(v)) } catch { /* storage off */ } }

export default function FocusCardsStore({ onOpenProduct, onStartProduct, onGuide, statuses = {}, requests = [] }) {
  // A link from elsewhere in PineOne (the dashboard nudge) can open one challenge straight away.
  const [deepLink] = useState(() => { const id = window.__pineOpenChallenge; window.__pineOpenChallenge = null; return id })
  // The plan outlives the Store screen: leaving for My products, a product page or a setup flow and
  // coming back from another PineOne section opens the plan again, never a fresh picker.
  const [saved] = useState(loadPlan)
  const savedHome = saved.picked.length === 1 ? 'challenge' : saved.picked.length ? 'plan' : 'landing'
  const [step, setStep] = useState(deepLink ? 'challenge' : savedHome)
  const [fresh, setFresh] = useState(false)
  const [selected, setSelected] = useState([])
  const [picked, setPicked] = useState(saved.picked)
  const [active, setActive] = useState(deepLink || (saved.picked.length === 1 ? saved.picked[0] : null))
  useEffect(() => { savePlan({ picked }) }, [picked])
  const [panel, setPanel] = useState(null)
  const [closing, setClosing] = useState(false)
  const title = useRef(null)

  useEffect(() => {
    document.querySelector('.main-panel')?.scrollTo(0, 0)
    if (step !== 'building') title.current?.focus({ preventScroll: true })
  }, [step, active])

  // Navigation, phone first. Before a plan exists, the picker is the Pine Store home.
  // Once it exists, the plan is the home (top level, bottom bar shown, no back arrow).
  // Every other screen is a subpage whose back arrow goes exactly one level up:
  // challenge -> plan, compare -> challenge, edit challenges -> plan.
  const single = picked.length === 1
  const home = !picked.length ? 'landing' : single ? 'challenge' : 'plan'
  const build = () => {
    const unchanged = picked.length && picked.join() === selected.join()
    setPicked(selected)
    setFresh(false)
    if (!unchanged) setActive(selected[0])
    setStep(unchanged ? (selected.length === 1 ? 'challenge' : 'plan') : 'building')
  }
  const open = id => { setActive(id); setStep('challenge') }
  const edit = () => { setFresh(false); setSelected(picked); setStep('landing') }
  const startNew = () => { setFresh(true); setSelected([]); setStep('landing') }
  const view = key => { setClosing(false); setPanel(allTools().find(([k]) => k === key)) }
  const close = () => { setClosing(true); setTimeout(() => { setPanel(null); setClosing(false) }, reducedMotion() ? 0 : 200) }
  const toHome = () => { if (single) setActive(picked[0]); setStep(home) }
  // Once every challenge has a request, the header offers a new plan instead of editing this one.
  const editAction = allStarted(picked, statuses) ? ['Start a new plan', startNew, 'primary'] : ['Edit challenges', edit]

  // What Guide needs to know about the screen it was asked from (its first question and answer fit this screen).
  const guideContext = () => {
    const plan = picked.map(id => ({ id, name: nameOf(id), short: focusEyebrow[id], progress: progressFor(id, statuses) || '' }))
    const next = picked.find(id => rankFor(id, statuses) === 0)
    return {
      screen: step,
      plan,
      startHere: next ? { id: next, name: nameOf(next) } : null,
      challenge: step === 'challenge' || step === 'compare' ? { id: active, name: nameOf(active), tools: productsFor(active).map(p => ({ key: p[0], name: p[1], pitch: shelfLines[p[0]] || p[2], about: partnerProducts[p[0]]?.what, logo: logoUrl(p[3]), how: action(p[0]).label, status: statuses[p[0]] || '', offer: p[4], users: activeUsers(p[0]), facts: compareFacts[p[0]] })) } : null,
    }
  }
  // The phone opens Guide from the bottom bar, so it asks the page for the same context.
  useEffect(() => {
    window.__pineStoreGuideContext = guideContext
    return () => { if (window.__pineStoreGuideContext === guideContext) window.__pineStoreGuideContext = null }
  })
  // Guide's buttons move the page (open a challenge, compare, In progress); the page stays the place to act.
  useEffect(() => {
    const go = e => {
      const { to, id } = e.detail || {}
      if (to === 'challenge' && id) open(id)
      if (to === 'compare') { setPanel(null); setStep('compare') }
      if (to === 'requests') setStep('requests')
      if (to === 'plan') toHome()
      if (to === 'tool' && id) view(id)
    }
    window.addEventListener('store:guide-go', go)
    return () => window.removeEventListener('store:guide-go', go)
  })
  const label = active && nameOf(active)
  const homeCrumb = !picked.length ? ['Pine Store', toHome] : single ? [label, toHome] : ['Growth plan', toHome]
  const header = step === home
    ? { title: step === 'landing' ? 'Pine Store' : step === 'plan' ? 'Growth plan' : label, action: picked.length ? editAction : undefined }
    : {
      landing: { sub: true, title: fresh ? 'New plan' : 'Edit challenges', crumbs: [single ? ['Growth plan', toHome] : homeCrumb, [fresh ? 'New plan' : 'Edit challenges']], back: toHome },
      requests: { sub: true, title: 'In progress', crumbs: [homeCrumb, ['In progress']], back: toHome },
      building: { sub: true, title: 'Building your plan', crumbs: [['Pine Store', edit], ['Building your plan']], back: edit },
      challenge: { sub: true, title: label, crumbs: [homeCrumb, [label]], back: toHome },
      compare: { sub: true, title: 'Compare', crumbs: [...(single ? [] : [homeCrumb]), [label, () => setStep('challenge')], ['Compare']], back: () => setStep('challenge') },
    }[step]

  return <div className={`psk-focus-store is-step-${step}${header.sub ? '' : ' is-top'}${panel && !closing ? ' has-panel' : ''}`}>
    <StoreHeader sub={header.sub} title={header.title} crumbs={header.crumbs} onBack={header.back} action={header.action} titleRef={title} hideGuide={step === 'landing' || step === 'building'} onGuide={() => onGuide?.(guideContext())} />
    {step === 'landing' && <Landing selected={selected} setSelected={setSelected} onBuild={build} editing={!!picked.length} fresh={fresh} statuses={statuses} />}
    {step === 'building' && <Building picked={picked} onDone={() => setStep(picked.length === 1 ? 'challenge' : 'plan')} />}
    {step === 'plan' && <PlanHome picked={picked} statuses={statuses} requests={requests} onOpen={open} onView={view} onAllRequests={() => setStep('requests')} />}
    {step === 'requests' && <Requests requests={requests} onView={view} onStart={key => onStartProduct?.(key)} />}
    {step === 'challenge' && <Challenge id={active} statuses={statuses} onView={view} onCompare={() => { setPanel(null); setStep('compare') }} />}
    {step === 'compare' && <div className="psk-fscreen"><CompareGrid image={focusImage(active)} challenge={[active, nameOf(active)]} chosen={picked.map(id => [id, focusEyebrow[id]])} onOpenProduct={onOpenProduct} /></div>}
    {panel && <SidePanel product={panel} facts={facts(panel[0], panel[1])} action={action(panel[0])} closing={closing}
      requested={!!statuses[panel[0]]} status={statuses[panel[0]]} demo={demoNote(panel[0])}
      onRequest={key => { if (step === 'challenge' && active) requestedFrom[key] = active; setPanel(null); onStartProduct?.(key) }}
      onFullPage={key => { setPanel(null); onOpenProduct(key, 'plan') }} onClose={close} />}
  </div>
}
