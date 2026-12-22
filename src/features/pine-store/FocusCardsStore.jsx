// Focus cards layout: pick challenges on image cards, watch the plan build, then work on one
// challenge at a time from the plan home. Built from the Focus components (see ?sheet=focus).
import { useEffect, useRef, useState } from 'react'
import { challenges, outcomes, productsFor, compareFacts } from '../merchant-marketplace/BusinessGrowthPlan'
import StoreHeader from '../merchant-marketplace/StoreHeader'
import { ContextLine, ViewAll, PickButton, SolutionRow, SidePanel, CompareGrid } from './PineStoreKit'
import { ImageChallengeCard, ImageCardGrid, FocusPickBar, FocusCard, FocusGrid, ChallengeBanner, SolutionList, PopularShelf, FocusBuilder } from './FocusKit'
import { focusOrder, focusTitles, focusEyebrow, shelfLines } from './focusData'
import './focus-screens.css'

const byId = id => challenges.find(([key]) => key === id)
const logosFor = id => { const all = productsFor(id); return { logos: all.slice(0, 4).map(p => p[3]), more: Math.max(0, all.length - 4) } }
const facts = key => { const f = compareFacts[key] || {}; return [['Pricing', f.price], ['Works with your POS', f.pos], ['How you start', f.start], ['Support', f.support]].filter(([, v]) => v) }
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

function Landing({ selected, setSelected, onBuild }) {
  const [expanded, setExpanded] = useState(false)
  const [note, setNote] = useState('')
  const full = selected.length >= 3
  const toggle = id => {
    if (selected.includes(id)) { setNote(''); return setSelected(list => list.filter(x => x !== id)) }
    if (full) return setNote('You can pick up to 3. Remove one to swap.')
    setSelected(list => [...list, id])
  }
  return <div className="psk-fscreen psk-fscreen--landing">
    <div className="psk-fscreen-intro">
      <h2 className="psk-display">What’s slowing your restaurant down?</h2>
      <p className="psk-body psk-muted">Pick up to 3 and we’ll build a plan around them.</p>
    </div>
    <ImageCardGrid collapsed={!expanded} viewAll={<ViewAll expanded={expanded} controls="psk-focus-cards" onToggle={() => setExpanded(v => !v)} />}>
      {focusOrder.map(id => <ImageChallengeCard key={id} id={id} title={focusTitles[id][0]} line={focusTitles[id][1]}
        selected={selected.includes(id)} disabled={full && !selected.includes(id)} onToggle={toggle} />)}
    </ImageCardGrid>
    <FocusPickBar><PickButton count={selected.length} note={note} onClick={onBuild} /></FocusPickBar>
  </div>
}

function Building({ picked, onDone }) {
  const items = picked.map(id => ({ id, label: byId(id)[1] }))
  const [stage, setStage] = useState(() => reducedMotion() ? items.length : 0)
  useEffect(() => {
    const t = setTimeout(() => stage >= items.length ? onDone() : setStage(s => s + 1), stage >= items.length ? 900 : STEP_MS)
    return () => clearTimeout(t)
  }, [stage])
  return <div className="psk-fscreen psk-fscreen--build"><FocusBuilder items={items} stage={stage} /></div>
}

function PlanHome({ picked, onOpen, onEdit, onView }) {
  return <div className="psk-fscreen">
    <ContextLine items={picked.map(id => focusEyebrow[id])} onEdit={onEdit} />
    <FocusGrid>{picked.map((id, i) => <FocusCard key={id} id={id} lead={i === 0} eyebrow={focusEyebrow[id]} outcome={outcomes[id]} {...logosFor(id)} onOpen={onOpen} />)}</FocusGrid>
    <PopularShelf items={popularFor(picked)} onView={onView} />
  </div>
}

function Challenge({ id, onView, onCompare }) {
  const rows = productsFor(id)
  return <div className="psk-fscreen">
    <ChallengeBanner id={id} eyebrow={focusEyebrow[id]} outcome={outcomes[id]} />
    <SolutionList title={`${rows.length} ${rows.length === 1 ? 'solution' : 'solutions'} for ${focusEyebrow[id].toLowerCase()}`} onCompare={rows.length > 1 ? onCompare : undefined}>
      {rows.map((p, i) => <SolutionRow key={p[0]} product={p} index={i} onSelect={() => onView(p[0])} />)}
    </SolutionList>
  </div>
}

export default function FocusCardsStore({ onOpenProduct, onGuide, startedIds = [] }) {
  const [step, setStep] = useState('landing')
  const [selected, setSelected] = useState([])
  const [picked, setPicked] = useState([])
  const [active, setActive] = useState(null)
  const [panel, setPanel] = useState(null)
  const [closing, setClosing] = useState(false)
  const [requested, setRequested] = useState([])
  const title = useRef(null)

  useEffect(() => {
    document.querySelector('.main-panel')?.scrollTo(0, 0)
    if (step !== 'building') title.current?.focus({ preventScroll: true })
  }, [step, active])

  const home = picked.length === 1 ? 'challenge' : 'plan'
  const build = () => {
    const unchanged = picked.length && picked.join() === selected.join()
    setPicked(selected)
    setActive(selected[0])
    setStep(unchanged ? (selected.length === 1 ? 'challenge' : 'plan') : 'building')
  }
  const open = id => { setActive(id); setStep('challenge') }
  const edit = () => { setSelected(picked); setStep('landing') }
  const view = key => { setClosing(false); setPanel(picked.flatMap(productsFor).find(([k]) => k === key)) }
  const close = () => { setClosing(true); setTimeout(() => { setPanel(null); setClosing(false) }, reducedMotion() ? 0 : 200) }
  const toPlan = () => setStep(home === 'plan' ? 'plan' : 'challenge')

  const label = active && byId(active)[1]
  const header = {
    landing: picked.length ? { sub: true, title: 'Edit challenges', crumbs: [['Pine Store', () => setStep('landing')], ['Growth plan', toPlan], ['Edit challenges']], back: toPlan } : { title: 'Pine Store' },
    building: { sub: true, title: 'Growth plan', crumbs: [['Pine Store', edit], ['Growth plan']], back: edit },
    plan: { sub: true, title: 'Growth plan', crumbs: [['Pine Store', edit], ['Growth plan']], back: edit },
    challenge: { sub: true, title: label, crumbs: home === 'plan' ? [['Pine Store', edit], ['Growth plan', toPlan], [label]] : [['Pine Store', edit], [label]], back: home === 'plan' ? toPlan : edit },
    compare: { sub: true, title: 'Compare', crumbs: [['Pine Store', edit], ...(home === 'plan' ? [['Growth plan', toPlan]] : []), [label, () => setStep('challenge')], ['Compare']], back: () => setStep('challenge') },
  }[step]

  return <div className={`psk-focus-store${header.sub ? '' : ' is-top'}`}>
    <StoreHeader sub={header.sub} title={header.title} crumbs={header.crumbs} onBack={header.back} titleRef={title} onGuide={onGuide} />
    {step === 'landing' && <Landing selected={selected} setSelected={setSelected} onBuild={build} />}
    {step === 'building' && <Building picked={picked} onDone={() => setStep(picked.length === 1 ? 'challenge' : 'plan')} />}
    {step === 'plan' && <PlanHome picked={picked} onOpen={open} onEdit={edit} onView={view} />}
    {step === 'challenge' && <Challenge id={active} onView={view} onCompare={() => { setPanel(null); setStep('compare') }} />}
    {step === 'compare' && <div className="psk-fscreen"><CompareGrid challenge={byId(active)} chosen={picked.map(byId)} onOpenProduct={onOpenProduct} /></div>}
    {panel && <SidePanel product={panel} facts={facts(panel[0])} closing={closing}
      requested={requested.includes(panel[0]) || startedIds.includes(panel[0])}
      onRequest={key => setRequested(list => [...list, key])}
      onFullPage={key => { setPanel(null); onOpenProduct(key, 'plan') }} onClose={close} />}
  </div>
}
