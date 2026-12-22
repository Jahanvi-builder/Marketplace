// Component sheet for the Focus cards layout (open with ?sheet=focus). Every new component, every state.
// Shared pieces (page header, listing row, offer badge, quick look, compare) are shown once, marked shared.
import { useState, useEffect } from 'react'
import { challenges, outcomes, productsFor, compareFacts } from '../merchant-marketplace/BusinessGrowthPlan'
import { MarketplaceLayoutSwitcher } from '../merchant-marketplace/MarketplaceLayouts'
import '../merchant-marketplace/osmosis-tokens.css'
import '../merchant-marketplace/less-is-more.css'
import '../merchant-marketplace/osmosis-overrides.css'
import '../merchant-marketplace/marketplace-layouts.css'
import { PageHeader, ContextLine, ViewAll, PickButton, SolutionRow, SidePanel, CompareGrid } from './PineStoreKit'
import { GlassTag, ImageChallengeCard, ImageCardGrid, FocusPickBar, FocusCard, FocusGrid, ChallengeBanner, SolutionList, PopularShelf, focusImage, FocusBuilder } from './FocusKit'
import './sheet.css'

const titles = {
  orders: ['Manage online orders', 'All your delivery apps in one place'],
  customers: ['Attract new customers', 'More people through your door'],
  kitchen: ['Run kitchen more efficiently', 'Fewer mistakes, faster tickets'],
  staff: ['Hire and retain staff', 'Plan shifts and pay with ease'],
  waste: ['Manage food wastage', 'Better stock, less waste'],
  posters: ['Create banners and posters', 'Eye-catching ads in minutes'],
  bookings: ['Get more table bookings', 'Fill tables on slow nights'],
  stock: ['Keep track of ingredient stock', 'Know what to reorder'],
  dispatch: ['Keep up with delivery pickups', 'Riders on time, every time'],
}
const order = ['orders', 'customers', 'kitchen', 'staff', 'waste', 'posters', 'bookings', 'stock', 'dispatch']
const eyebrow = { orders: 'Online orders', customers: 'New customers', kitchen: 'Kitchen' }
const logosFor = id => { const all = productsFor(id); return { logos: all.slice(0, 4).map(p => p[3]), more: Math.max(0, all.length - 4) } }
const focus = (id, lead) => <FocusCard key={id} id={id} lead={lead} eyebrow={eyebrow[id]} outcome={outcomes[id]} {...logosFor(id)} />
const facts = key => { const f = compareFacts[key] || {}; return [['Pricing', f.price], ['Works with your POS', f.pos], ['How you start', f.start], ['Support', f.support]] }
const byKey = Object.fromEntries(['orders', 'customers', 'kitchen'].flatMap(id => productsFor(id)).map(p => [p[0], p]))
const popular = [
  { key: 'urbanpiper', challenge: 'Online orders', line: 'Orders from every app in your POS' },
  { key: 'google-ads', challenge: 'New customers', line: 'Show up when people search nearby' },
  { key: 'restroworks', challenge: 'Kitchen', line: 'Send orders straight to the kitchen' },
].map(item => ({ ...item, name: byKey[item.key][1], logo: byKey[item.key][3] }))

function Section({ id, title, states, notes, shared, children }) {
  return <section className="psk-sheet-section" id={id} aria-labelledby={`${id}-t`}>
    <header className="psk-sheet-head">
      <span className="psk-sheet-id">{id.toUpperCase()}{shared ? ' · Shared with Guided journey' : ''}</span>
      <h2 id={`${id}-t`}>{title}</h2>
      {states && <p>States: {states}</p>}
      {notes && <p>{notes}</p>}
    </header>
    {children}
  </section>
}
const Label = ({ children }) => <p className="psk-sheet-label">{children}</p>
const Frame = ({ height, children }) => <div className="psk-frame" style={{ '--frame-h': `${height}px` }}>{children}</div>

function PickerDemo() {
  const [selected, setSelected] = useState(['orders', 'customers'])
  const [expanded, setExpanded] = useState(false)
  const [note, setNote] = useState('')
  const full = selected.length >= 3
  const toggle = id => {
    if (selected.includes(id)) { setNote(''); return setSelected(list => list.filter(x => x !== id)) }
    if (full) return setNote('You can pick up to 3. Remove one to swap.')
    setSelected(list => [...list, id])
  }
  return <div className="psk-frame-page psk-sheet-stack">
    <div className="psk-sheet-stack psk-sheet-stack--tight">
      <h2 className="psk-display">What’s slowing your restaurant down?</h2>
      <p className="psk-body psk-muted">Pick up to 3 and we’ll build a plan around them.</p>
    </div>
    <div>
      <ImageCardGrid collapsed={!expanded} viewAll={<ViewAll expanded={expanded} onToggle={() => setExpanded(v => !v)} />}>
        {order.map(id => <ImageChallengeCard key={id} id={id} title={titles[id][0]} line={titles[id][1]} tag={titles[id][2]}
          selected={selected.includes(id)} disabled={full && !selected.includes(id)} onToggle={toggle} />)}
      </ImageCardGrid>
    </div>
    <FocusPickBar><PickButton count={selected.length} note={note} onClick={() => {}} /></FocusPickBar>
  </div>
}

function ChallengeDemo({ onOpen }) {
  const rows = productsFor('orders')
  return <div className="psk-frame-page psk-sheet-stack">
    <ChallengeBanner id="orders" eyebrow="Online orders" outcome={outcomes.orders} />
    <SolutionList title={`${rows.length} solutions for online orders`} onCompare={() => {}}>
      {rows.map((p, i) => <SolutionRow key={p[0] + i} product={p} index={i} onSelect={() => onOpen(p)} />)}
    </SolutionList>
  </div>
}

function QuickLookDemo() {
  const [product, setProduct] = useState(null)
  const [closing, setClosing] = useState(false)
  const [requested, setRequested] = useState(false)
  const close = () => { setClosing(true); setTimeout(() => { setProduct(null); setClosing(false) }, 200) }
  return <>
    <PopularShelfInFrame onView={key => { setRequested(false); setProduct(byKey[key]) }} />
    {product && <SidePanel product={product} facts={facts(product[0])} requested={requested} closing={closing}
      onRequest={() => setRequested(true)} onFullPage={() => {}} onClose={close} />}
  </>
}
const PopularShelfInFrame = ({ onView }) => <div className="psk-frame-page"><PopularShelf items={popular} onView={onView} /></div>

// Building your plan: the same checklist as Guided journey, looping so every stage can be seen
const builderItems = ['orders', 'customers', 'kitchen'].map(id => { const c = challenges.find(([key]) => key === id); return { id, label: c[1], icon: c[2] } })
function BuilderDemo() {
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (stage > builderItems.length + 2) { const t = setTimeout(() => setStage(0), 1200); return () => clearTimeout(t) }
    const t = setTimeout(() => setStage(s => s + 1), 1400)
    return () => clearTimeout(t)
  }, [stage])
  return <FocusBuilder items={builderItems} stage={Math.min(stage, builderItems.length)} />
}

export default function FocusSheet() {
  const [layout, setLayout] = useState('focus-cards')
  const [panel, setPanel] = useState(null)
  return <div className="lim-store psk-sheet">
    <header className="psk-sheet-intro">
      <p className="psk-eyebrow">Pine Store · Focus cards</p>
      <h1 className="psk-title">Components for review</h1>
      <p className="psk-body psk-muted">The new pieces for the Focus cards layout, in every state. Review at 360, 393, 768, 1024, 1280 and 1440. Images are sample imagery from the Figma references; all data is sample data.</p>
      <nav className="psk-sheet-nav" aria-label="Components">
        {['f0', 'f1', 'f2', 'f2b', 'f3', 'f4', 'f5', 'f6', 'f7', 's1', 's2'].map(id => <a key={id} href={`#${id}`}>{id.toUpperCase()}</a>)}
      </nav>
    </header>

    <Section id="f0" title="Layout picker" states="closed, open, chosen" notes="Only two layouts. Each one also opens from its own link: ?layout=growth-plan or ?layout=focus-cards. Desktop: a pill bottom right. Below 1024px: an icon button in the top bar, left of the avatar, so it never covers the bottom bar, the Guide orb or the sticky Build button.">
      <Frame height={420}><div className="psk-frame-page psk-sheet-pickerframe"><p className="psk-body psk-muted">Chosen: {layout === 'focus-cards' ? 'Focus cards' : 'Guided journey'}. Tap “Store layout” to switch.</p></div>
        <MarketplaceLayoutSwitcher layout={layout} onLayoutChange={setLayout} /></Frame>
    </Section>

    <Section id="f1" title="Glass tag" states="default (28px), small (24px)" notes="The frosted pill from the Figma product card. Only ever on an image. Falls back to a dark tint where blur isn’t supported.">
      <div className="psk-sheet-row">
        <div className="psk-sheet-glass" style={{ backgroundImage: `url(${focusImage('orders')})` }}><GlassTag>Start here</GlassTag></div>
        <div className="psk-sheet-glass" style={{ backgroundImage: `url(${focusImage('customers')})` }}><GlassTag>Start here</GlassTag></div>
      </div>
    </Section>

    <Section id="f2" title="Landing image card, in the picker" states="default, hover, pressed, selected, disabled at 3, focus" notes="Selected = the check fills with the PineOne lime accent and a teal tick; no ring around the image. 3 per row from 1024px, 2 below. Phones drop the second line. Collapsed, the next row peeks under a fade with View all centred on it; Build my plan sits centred at the bottom. Tap anywhere to pick. Try it: pick, unpick, hit the limit, View all.">
      <Frame height={760}><PickerDemo /></Frame>
    </Section>

    <Section id="f2b" title="Building your plan" states="first item, middle, done, live" notes="Shown right after Build my plan, before plan home. No card around it: it is the page, with a dot field rising from the bottom edge, full width. The Pine logo spins in the middle; each challenge shows its own image instead of an icon. Guided journey keeps its own builder.">
      <Frame height={560}><BuilderDemo /></Frame>
      <div className="psk-sheet-row psk-sheet-row--builder">
        <div className="psk-sheet-state"><Frame height={520}><FocusBuilder items={builderItems} stage={0} /></Frame><Label>First item</Label></div>
        <div className="psk-sheet-state"><Frame height={520}><FocusBuilder items={builderItems} stage={2} /></Frame><Label>Middle</Label></div>
        <div className="psk-sheet-state"><Frame height={520}><FocusBuilder items={builderItems} stage={3} /></Frame><Label>Done</Label></div>
      </div>
    </Section>

    <Section id="f3" title="Focus card" states="Start here, default, hover, pressed, focus" notes="The whole card opens the challenge. The glass band only shows product logos (+N past four); they are not buttons. Hover on desktop zooms the image a little and nudges the chevron; touch gets a press.">
      <Label>Start here</Label>
      <ul className="psk-sheet-one">{focus('orders', true)}</ul>
      <Label>Default</Label>
      <ul className="psk-sheet-cards psk-sheet-cards--focus">{focus('customers')}{focus('kitchen')}</ul>
    </Section>

    <Section id="f4" title="Plan home grid" states="3, 2 or 1 picks" notes="3 picks: Start here full width, then wide + narrow (2:1). Tablet: two equal halves. Phone: one column. 2 picks: two full-width cards. 1 pick skips plan home and opens the challenge.">
      <ContextLine items={['Online orders', 'New customers', 'Kitchen']} onEdit={() => {}} />
      <Label>3 picks</Label>
      <FocusGrid>{focus('orders', true)}{focus('customers')}{focus('kitchen')}</FocusGrid>
      <Label>2 picks</Label>
      <FocusGrid>{focus('orders', true)}{focus('customers')}</FocusGrid>
    </Section>

    <Section id="f5" title="Challenge banner, with F6 solution list" states="rows: default, hover, pressed" notes="The banner holds the challenge and its outcome only. Every solution sits in one list, all alike (no top pick for now). Rows are the PineOne listing card (shared), 2 columns from 1024px. Tap a row to open the quick look. Below 1024px the chevron is always shown; on desktop it appears on hover with the row fill.">
      <Frame height={720}><ChallengeDemo onOpen={setPanel} />
        {panel && <SidePanel product={panel} facts={facts(panel[0])} onRequest={() => {}} onFullPage={() => {}} onClose={() => setPanel(null)} />}</Frame>
    </Section>

    <Section id="f7" title="Popular shelf (experiment)" states="rows: default, hover, pressed, focus" notes="Sits below the fold on plan home, after the challenge cards. One product per challenge, 3 rows at most. No tag or sample label on screen; the claim needs real usage data before launch. View opens the quick look. Try it.">
      <Frame height={460}><QuickLookDemo /></Frame>
    </Section>

    <Section id="s1" shared title="Page header" notes="As built in PineOne. Below 1024px the app top bar carries the top-level title; subpages become the 56px back bar.">
      <div className="psk-sheet-card"><PageHeader title="Pine Store" /></div>
      <div className="psk-sheet-card"><PageHeader sub title="Online orders" crumbs={[['Growth plan', () => {}], ['Online orders']]} onBack={() => {}} /></div>
    </Section>

    <Section id="s2" shared title="Compare grid (Square, as built)" notes="Reached from Compare on the challenge page. On phones: header to selectors on white (sticky), details on the grey page, View details as a teal link, one thin line between sections (desktop too: no lines between rows).">
      <CompareGrid challenge={challenges.find(([id]) => id === 'orders')} chosen={['orders', 'customers', 'kitchen'].map(id => challenges.find(([c]) => c === id))} onOpenProduct={() => {}} />
    </Section>
  </div>
}
