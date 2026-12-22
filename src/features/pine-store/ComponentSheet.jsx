// Component sheet for review (open with ?sheet=components). Every Pine Store component, every state.
// Overlays and fixed bars sit inside frames so they can be seen in place.
import { useEffect, useState } from 'react'
import { challenges, outcomes, productsFor, compareFacts } from '../merchant-marketplace/BusinessGrowthPlan'
import '../merchant-marketplace/osmosis-tokens.css'
import '../merchant-marketplace/less-is-more.css'
import '../merchant-marketplace/osmosis-overrides.css'
import {
  PageHeader, ContextLine, ChallengeTile, ViewAll, PickButton, SplitHero, BuilderCard, FirstStepReveal,
  BentoGrid, ChallengeCard, Shelf, SolutionRow, OfferBadge, StartedChip, FactRow, SidePanel, CompareGrid,
} from './PineStoreKit'
import './sheet.css'

const byId = Object.fromEntries(challenges.map(([id, label, icon]) => [id, { id, label, icon }]))
const short = { orders: 'Online orders', customers: 'New customers', kitchen: 'Kitchen' }
const picks = ['orders', 'customers', 'kitchen']
const card = (id, extra = {}) => <ChallengeCard key={id} icon={byId[id].icon} label={short[id] || byId[id].label}
  outcome={outcomes[id]} count={productsFor(id).length} {...extra} />
const facts = key => {
  const f = compareFacts[key] || {}
  return [['Pricing', f.price], ['Works with your POS', f.pos], ['How you start', f.start], ['Support', f.support]]
}

function Section({ id, title, states, notes, children }) {
  return <section className="psk-sheet-section" id={id} aria-labelledby={`${id}-t`}>
    <header className="psk-sheet-head">
      <span className="psk-sheet-id">{id.toUpperCase()}</span>
      <h2 id={`${id}-t`}>{title}</h2>
      {states && <p>States: {states}</p>}
      {notes && <p>{notes}</p>}
    </header>
    {children}
  </section>
}

const Label = ({ children }) => <p className="psk-sheet-label">{children}</p>
const Frame = ({ height, children, wide }) => <div className={`psk-frame${wide ? ' psk-frame--wide' : ''}`} style={{ '--frame-h': `${height}px` }}>{children}</div>

function PickerDemo({ framed }) {
  const [selected, setSelected] = useState(['orders', 'customers'])
  const [expanded, setExpanded] = useState(false)
  const [note, setNote] = useState('')
  const full = selected.length >= 3
  const toggle = id => {
    if (selected.includes(id)) { setNote(''); return setSelected(list => list.filter(x => x !== id)) }
    if (full) return setNote('You can pick up to 3. Remove one to swap.')
    setSelected(list => [...list, id])
  }
  return <SplitHero line="Pine Store helps with your business challenges">
    <div className="psk-split-head">
      <h2 className="psk-display">Pine Store helps with your business challenges</h2>
    </div>
    <p className="psk-body psk-muted">A good place to start for restaurants: online orders. Pick up to 3.</p>
    <div>
      <div id={framed ? 'psk-demo-tiles' : undefined} className={`psk-tiles${expanded ? '' : ' psk-tiles--collapsed'}`}>
        {challenges.map(([id, label, icon], index) => <ChallengeTile key={id} index={index} icon={icon} label={label}
          selected={selected.includes(id)} disabled={full && !selected.includes(id)} onToggle={() => toggle(id)} />)}
      </div>
      <ViewAll expanded={expanded} controls="psk-demo-tiles" onToggle={() => setExpanded(v => !v)} />
    </div>
    <PickButton count={selected.length} note={note} onClick={() => {}} />
  </SplitHero>
}

function BuilderDemo() {
  const items = picks.map(id => byId[id])
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (stage > items.length + 2) { const t = setTimeout(() => setStage(0), 400); return () => clearTimeout(t) }
    const t = setTimeout(() => setStage(s => s + 1), 900)
    return () => clearTimeout(t)
  }, [stage])
  return <BuilderCard items={items} stage={Math.min(stage, items.length)} />
}

function RevealDemo() {
  const [open, setOpen] = useState(true)
  const products = productsFor('orders')
  return <>
    {!open && <button type="button" className="psk-btn psk-btn--secondary psk-sheet-replay" onClick={() => setOpen(true)}>Show again</button>}
    {open && <FirstStepReveal challenge="Online orders" product={products[0]} more={products.slice(1)} onView={() => setOpen(false)} onPlan={() => setOpen(false)} />}
  </>
}

function PanelDemo() {
  const product = productsFor('orders')[0]
  const [open, setOpen] = useState(true)
  const [closing, setClosing] = useState(false)
  const [requested, setRequested] = useState(false)
  const close = () => { setClosing(true); setTimeout(() => { setOpen(false); setClosing(false) }, 200) }
  return <>
    <div className="psk-sheet-behind">
      <p className="psk-body psk-muted">Page content sits beside the panel from 1024px. Below that the panel covers the screen.</p>
      {!open && <button type="button" className="psk-btn psk-btn--secondary" onClick={() => setOpen(true)}>Open panel</button>}
    </div>
    {open && <SidePanel product={product} why="Why it fits: you picked online orders" facts={facts(product[0])}
      requested={requested} closing={closing} onRequest={() => setRequested(true)} onFullPage={() => {}} onClose={close} />}
  </>
}

export default function ComponentSheet() {
  const orders = productsFor('orders')
  return <div className="lim-store psk-sheet">
    <header className="psk-sheet-intro">
      <p className="psk-eyebrow">Pine Store · Component sheet</p>
      <h1 className="psk-title">Components for review</h1>
      <p className="psk-body psk-muted">Every component in every state, from the design harness. Review at 360, 393, 768, 1024, 1280 and 1440. All data is sample data.</p>
      <nav className="psk-sheet-nav" aria-label="Components">
        {['c1', 'c2', 'c3', 'c4', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c13', 'c14', 'c16'].map(id => <a key={id} href={`#${id}`}>{id.toUpperCase()}</a>)}
      </nav>
    </header>

    <Section id="c1" title="Page header (PineOne, reused)" states="top-level, subpage" notes="As built in PineOne: below 1024px the app top bar carries the top-level title, so this header hides; subpages become the 56px back bar.">
      <div className="psk-sheet-card"><PageHeader title="Pine Store" /></div>
      <div className="psk-sheet-card"><PageHeader sub title="Online orders" crumbs={[['Growth plan', () => {}], ['Online orders']]} onBack={() => {}} /></div>
    </Section>

    <Section id="c2" title="Context line" states="with Edit link" notes="One muted line; wraps to 2 lines at most on phones.">
      <ContextLine items={['Online orders', 'New customers', 'Kitchen']} onEdit={() => {}} />
    </Section>

    <Section id="c3" title="Challenge tile" states="default, hover, selected, disabled at 3, focus" notes="3 per row from 1024px, 2 per row below. Hover only adds polish; at 3 picks touch shows a note by the button instead.">
      <div className="psk-tiles">
        {[['Default', {}], ['Hover', { className: 'is-hover' }], ['Selected', { selected: true }], ['Disabled at 3', { disabled: true }], ['Focus', { className: 'is-focus' }]].map(([name, props], i) =>
          <div key={name} className="psk-sheet-state"><ChallengeTile index={i} icon={challenges[i][2]} label={challenges[i][1]} {...props} /><Label>{name}</Label></div>)}
      </div>
    </Section>

    <Section id="c4" title="View all, and C5 pick button" states="collapsed, expanded · disabled with reason, ready, limit note" notes="The pick button is sticky in the left column on desktop and fixed to the bottom of the screen below 1024px.">
      <div className="psk-sheet-row">
        <div className="psk-sheet-state"><ViewAll expanded={false} onToggle={() => {}} /><Label>Collapsed</Label></div>
        <div className="psk-sheet-state"><ViewAll expanded onToggle={() => {}} /><Label>Expanded</Label></div>
      </div>
      <div className="psk-sheet-row psk-sheet-row--buttons">
        <Frame height={96}><PickButton count={0} /></Frame>
        <Frame height={96}><PickButton count={2} /></Frame>
        <Frame height={132}><PickButton count={3} note="You can pick up to 3. Remove one to swap." /></Frame>
      </div>
    </Section>

    <Section id="c6" title="Merchant photo, in the landing split (C3 to C6 together)" notes="70:30 from 1024px, photo fixed while the picker scrolls. Below 1024px the photo becomes a 140px banner with the line over it. Try it: pick, unpick, hit the limit, View all.">
      <Frame height={720} wide><div className="psk-frame-page"><PickerDemo framed /></div></Frame>
    </Section>

    <Section id="c7" title="Builder card" states="running, done" notes="Our checklist on the feature surface with a round icon. The live one below loops.">
      <div className="psk-sheet-row psk-sheet-row--builder">
        <div className="psk-sheet-state"><BuilderCard items={picks.map(id => byId[id])} stage={1} /><Label>Running</Label></div>
        <div className="psk-sheet-state"><BuilderCard items={picks.map(id => byId[id])} stage={3} /><Label>Done</Label></div>
        <div className="psk-sheet-state"><BuilderDemo /><Label>Live</Label></div>
      </div>
    </Section>

    <Section id="c8" title="First-step reveal" notes="Modal 560px on desktop, 90% on tablet, full screen on phones with the buttons fixed at the bottom. Esc or the backdrop goes to the plan.">
      <Frame height={680}><RevealDemo /></Frame>
    </Section>

    <Section id="c9" title="Bento grid" states="3, 2 or 1 picks" notes="Fills the first screen on desktop. Tablet: big card full width on top. Phone: one column, first card taller.">
      <Label>3 picks</Label>
      <div style={{ '--psk-bento-h': '440px' }}><BentoGrid>{card('orders', { lead: true })}{card('customers')}{card('kitchen', { started: true })}</BentoGrid></div>
      <Label>2 picks</Label>
      <div style={{ '--psk-bento-h': '260px' }}><BentoGrid>{card('orders', { lead: true })}{card('customers')}</BentoGrid></div>
      <Label>1 pick</Label>
      <div style={{ '--psk-bento-h': '260px' }}><BentoGrid>{card('orders', { lead: true })}</BentoGrid></div>
    </Section>

    <Section id="c10" title="Challenge card" states="Start here, default, hover, pressed, started" notes="The whole card is the target. The chevron shows on hover on desktop and is always visible on touch.">
      <ul className="psk-sheet-cards">
        {[['Start here', { lead: true }], ['Default', {}], ['Hover', { className: 'is-hover' }], ['Pressed', { className: 'is-pressed' }], ['Started', { started: true }]].map(([name, props]) =>
          <li key={name} className="psk-sheet-state"><ul className="psk-sheet-one">{card(name === 'Start here' ? 'orders' : 'customers', props)}</ul><Label>{name}</Label></li>)}
      </ul>
    </Section>

    <Section id="c11" title="Shelf, with C12 solution rows (PineOne listing card)" states="rows: default, hover, pressed, requested" notes="The shelf title opens all solutions and compare. Rows keep the PineOne hover: the row fills, art turns white, chevron top right.">
      <Shelf title="Solutions for online orders" why="Why: you picked online orders" onOpenAll={() => {}}>
        {orders.slice(0, 4).map((product, index) => <SolutionRow key={product[0]} product={product} index={index} started={index === 2} onSelect={() => {}} />)}
      </Shelf>
    </Section>

    <Section id="c13" title="Offer badge, and C17 started chip">
      <div className="psk-sheet-row">
        <div className="psk-sheet-state"><OfferBadge>First month Free</OfferBadge><Label>Offer badge</Label></div>
        <div className="psk-sheet-state"><OfferBadge>Custom pricing</OfferBadge><Label>Offer badge, long</Label></div>
        <div className="psk-sheet-state"><StartedChip>Started</StartedChip><Label>Started chip</Label></div>
        <div className="psk-sheet-state"><StartedChip>Requested</StartedChip><Label>Requested chip</Label></div>
      </div>
    </Section>

    <Section id="c14" title="Side panel, with C15 folded fact rows" states="open, closing · fact closed, open" notes="400px from the right from 1024px; full-screen sheet below. One fixed button; Full page is a text link. Try Request and Close.">
      <Frame height={640}><PanelDemo /></Frame>
      <Label>C15 on its own</Label>
      <div className="psk-sheet-facts psk-facts">
        <FactRow label="Pricing">From ₹1,500 a month</FactRow>
        <FactRow label="Works with your POS" open>Connects to Pine Labs POS</FactRow>
      </div>
    </Section>

    <Section id="c16" title="Compare grid (Square, as built)" states="2 or 3 columns, column swapped" notes="3 columns from 640px, 2 below. Labels sit inside each cell.">
      <CompareGrid challenge={challenges.find(([id]) => id === 'orders')} chosen={picks.map(id => challenges.find(([c]) => c === id))} onOpenProduct={() => {}} />
    </Section>
  </div>
}
