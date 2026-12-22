// Focus cards layout: pick challenges on image cards, watch the plan build, then work on one
// challenge at a time from the plan home. Built from the Focus components (see ?sheet=focus).
import { useEffect, useRef, useState } from 'react'
import { outcomes, productsFor, compareFacts } from '../merchant-marketplace/BusinessGrowthPlan'
import StoreHeader from '../merchant-marketplace/StoreHeader'
import { PickButton, SolutionRow, SidePanel, CompareGrid } from './PineStoreKit'
import { ImageChallengeCard, ImageCardGrid, FocusPickBar, FocusCard, FocusGrid, ChallengeBanner, SolutionList, PopularShelf, FocusBuilder, focusImage } from './FocusKit'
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
function popularFor(picked) {
  const seen = new Set()
  return picked.map(id => {
    const product = productsFor(id).find(([key]) => !seen.has(key))
    if (!product) return null
    seen.add(product[0])
    return { key: product[0], name: product[1], logo: product[3], challenge: focusEyebrow[id], line: shelfLines[product[0]] || product[2], product }
  }).filter(Boolean)
}

function Landing({ selected, setSelected, onBuild, editing }) {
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
        <p className="psk-body psk-muted">{editing ? 'Change your picks and your plan updates to match.' : 'Pick up to 3 and we’ll build a plan around them.'}</p>
      </div>
      {/* Web: the button sits beside the heading, where the eye already is */}
      <div className="psk-focus-pick psk-focus-pick--top"><PickButton count={selected.length} note={note} onClick={onBuild} /></div>
    </div>
    <ImageCardGrid>
      {focusOrder.map(id => <ImageChallengeCard key={id} id={id} title={focusTitles[id][0]} line={focusTitles[id][1]}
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

function PlanHome({ picked, statuses, onOpen, onView }) {
  return <div className="psk-fscreen">
    <FocusGrid>{picked.map((id, i) => <FocusCard key={id} id={id} lead={i === 0} status={progressFor(id, statuses)} eyebrow={focusEyebrow[id]} outcome={outcomes[id]} {...logosFor(id)} onOpen={onOpen} />)}</FocusGrid>
    <PopularShelf items={popularFor(picked)} onView={onView} />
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

export default function FocusCardsStore({ onOpenProduct, onStartProduct, onGuide, statuses = {} }) {
  const [step, setStep] = useState('landing')
  const [selected, setSelected] = useState([])
  const [picked, setPicked] = useState([])
  const [active, setActive] = useState(null)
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
    if (!unchanged) setActive(selected[0])
    setStep(unchanged ? (selected.length === 1 ? 'challenge' : 'plan') : 'building')
  }
  const open = id => { setActive(id); setStep('challenge') }
  const edit = () => { setSelected(picked); setStep('landing') }
  const view = key => { setClosing(false); setPanel(picked.flatMap(productsFor).find(([k]) => k === key)) }
  const close = () => { setClosing(true); setTimeout(() => { setPanel(null); setClosing(false) }, reducedMotion() ? 0 : 200) }
  const toHome = () => { if (single) setActive(picked[0]); setStep(home) }
  const editAction = ['Edit challenges', edit]

  const label = active && nameOf(active)
  const homeCrumb = single ? [label, toHome] : ['Growth plan', toHome]
  const header = step === home
    ? { title: step === 'landing' ? 'Pine Store' : step === 'plan' ? 'Growth plan' : label, action: picked.length ? editAction : undefined }
    : {
      landing: { sub: true, title: 'Edit challenges', crumbs: [single ? ['Growth plan', toHome] : homeCrumb, ['Edit challenges']], back: toHome },
      building: { sub: true, title: 'Building your plan', crumbs: [['Pine Store', edit], ['Building your plan']], back: edit },
      challenge: { sub: true, title: label, crumbs: [homeCrumb, [label]], back: toHome },
      compare: { sub: true, title: 'Compare', crumbs: [...(single ? [] : [homeCrumb]), [label, () => setStep('challenge')], ['Compare']], back: () => setStep('challenge') },
    }[step]

  return <div className={`psk-focus-store is-step-${step}${header.sub ? '' : ' is-top'}${panel && !closing ? ' has-panel' : ''}`}>
    <StoreHeader sub={header.sub} title={header.title} crumbs={header.crumbs} onBack={header.back} action={header.action} titleRef={title} onGuide={onGuide} />
    {step === 'landing' && <Landing selected={selected} setSelected={setSelected} onBuild={build} editing={!!picked.length} />}
    {step === 'building' && <Building picked={picked} onDone={() => setStep(picked.length === 1 ? 'challenge' : 'plan')} />}
    {step === 'plan' && <PlanHome picked={picked} statuses={statuses} onOpen={open} onView={view} />}
    {step === 'challenge' && <Challenge id={active} statuses={statuses} onView={view} onCompare={() => { setPanel(null); setStep('compare') }} />}
    {step === 'compare' && <div className="psk-fscreen"><CompareGrid image={focusImage(active)} challenge={[active, nameOf(active)]} chosen={picked.map(id => [id, focusEyebrow[id]])} onOpenProduct={onOpenProduct} /></div>}
    {panel && <SidePanel product={panel} facts={facts(panel[0], panel[1])} action={action(panel[0])} closing={closing}
      requested={!!statuses[panel[0]]} status={statuses[panel[0]]} demo={demoNote(panel[0])}
      onRequest={key => { setPanel(null); onStartProduct?.(key) }}
      onFullPage={key => { setPanel(null); onOpenProduct(key, 'plan') }} onClose={close} />}
  </div>
}
