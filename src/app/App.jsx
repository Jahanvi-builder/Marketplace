import { useState } from 'react'
import PineStoreIntro from '../features/merchant-marketplace/PineStoreIntro'
import { HouseIcon } from '@phosphor-icons/react/dist/csr/House'
import { ArrowsLeftRightIcon } from '@phosphor-icons/react/dist/csr/ArrowsLeftRight'
import { WalletIcon } from '@phosphor-icons/react/dist/csr/Wallet'
import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react/dist/csr/ArrowCounterClockwise'
import { QrCodeIcon } from '@phosphor-icons/react/dist/csr/QrCode'
import { ChartBarIcon } from '@phosphor-icons/react/dist/csr/ChartBar'
import { BriefcaseIcon } from '@phosphor-icons/react/dist/csr/Briefcase'
import { ShoppingBagIcon } from '@phosphor-icons/react/dist/csr/ShoppingBag'
import { HeadsetIcon } from '@phosphor-icons/react/dist/csr/Headset'
import { StorefrontIcon } from '@phosphor-icons/react/dist/csr/Storefront'
import { GearIcon } from '@phosphor-icons/react/dist/csr/Gear'
import { SegmentedControl } from '../design-system'
import MarketplacePrototype from '../features/merchant-marketplace/MarketplacePrototype.jsx'
import { MarketplaceNavigation, MarketplaceLayoutSwitcher } from '../features/merchant-marketplace/MarketplaceLayouts.jsx'
import { MobileTopBar, MobileBottomNav } from './MobileShell.jsx'
import './dashboard.css'
import ordersImage from '../assets/focus/orders-wide.jpg'
import '../design-system/primary-actions.css'

const files = import.meta.glob('../assets/figma/*', { eager: true, query: '?url', import: 'default' })
const image = (name) => files[`../assets/figma/${name}`]
const nav = [['Home',HouseIcon],['Transactions',ArrowsLeftRightIcon],['Settlements',WalletIcon],['Chargeback',ArrowCounterClockwiseIcon],['UPI',QrCodeIcon],['Reports',ChartBarIcon],['Manage business',BriefcaseIcon],['My products',ShoppingBagIcon],['Support',HeadsetIcon],['Marketplace',StorefrontIcon],['Settings',GearIcon]]
const navIcons = Object.fromEntries(nav.map(([name, Icon]) => [name, props => <Icon {...props} />]))
const days = [{label:'Today',value:'today'},{label:'Yesterday',value:'yesterday'}]
function Img({name,alt='',className=''}) { return <img src={image(name)} alt={alt} className={className} /> }
function Period() { const [value,setValue]=useState('today'); return <SegmentedControl options={days} value={value} onChange={setValue} label="Period" /> }
function Header({title}) { return <div className="card-header"><h2>{title}</h2><Period /></div> }
function Amount({small=false}) { return <div className={`amount ${small?'small':''}`}><span>₹</span>{small?'3,567.':'1,84,567.'}<em>{small?'00':'72'}</em></div> }
function Count() { return <div className="count"><strong>324</strong> Transactions</div> }
function Brand({ collapsed, onToggle }) { return <div className="brand"><Img name="33bc7.svg" alt="PineOne"/><button className="sidebar-toggle" aria-label={collapsed ? 'Expand menu' : 'Collapse menu'} aria-expanded={!collapsed} onClick={onToggle}><Img name="5ec33.svg"/></button></div> }
function Sidebar({ selected, setSelected, collapsed, onToggle }) {
  return (
    <aside className={`sidebar${collapsed ? ' sidebar--collapsed' : ''}`}>
      <Brand collapsed={collapsed} onToggle={onToggle} />
      <nav aria-label="Main navigation">
        {nav.map(([name, Icon]) => {
          const isPineStore = name === 'Marketplace'
          const isSelected = selected === name
          const label = isPineStore ? 'Pine Store' : name
          const content = (
            <>
              <Icon className="sidebar-nav-icon" size={20} weight={isSelected ? 'fill' : 'regular'} aria-hidden="true" />
              {label}
            </>
          )

          return (
            <button
              key={name}
              aria-label={label}
              className={isSelected ? 'active' : ''}
              onClick={() => setSelected(name)}
              aria-current={isSelected ? 'page' : undefined}
            >
              {content}
              {isPineStore && <span className="pine-store-new-chip" aria-hidden="true">New</span>}
            </button>
          )
        })}
      </nav>
      <button className="signout" onClick={() => setSelected('Sign out')}><Img name="a9714.svg" />Sign out</button>
    </aside>
  )
}
function Transactions() { return <section className="card transactions"><Header title="Transactions"/><div className="total"><Amount/><Count/><Img name="a9542.png" className="art"/></div><div className="transaction-list">{['61e58.png','46798.png','7184c.png'].map((icon,i)=><div className="transaction-row" key={icon}><div><Img name={icon} className={i===2?'rotate':''}/><strong>₹31,450</strong><span className="success"><i/> SUCCESS</span></div><span className="muted">17 Dec 2026 • 3:32 PM</span></div>)}</div><div className="card-footer"><strong>Transaction history</strong><button>View all</button></div></section> }
function Refunds() { return <section className="card refunds"><Header title="Refunds"/><div className="refund-total"><Amount small/><Count/></div><div className="card-footer"><strong>View all refunds</strong><Img name="53fef.png"/></div></section> }
function Settlements() { const [selected,setSelected]=useState('PineLabs');return <section className="card settlements"><Header title="Settlements"/><div className="settlement-tabs">{['PineLabs','partner bank'].map(x=><button className={selected===x?'selected':''} onClick={()=>setSelected(x)} key={x}>Settled by {x}</button>)}</div><div className="total"><Amount/><div className="settlement-count"><Count/><span><strong>8</strong> Settlements</span></div><Img name="0c23d.png" className="art"/></div><div className="settlement-footer"><span><Img name="b2693.png"/> Last settlement time <strong>4 Aug&nbsp; 03:00 PM</strong></span><button>View all</button></div></section> }
// Pine Store nudge on the PineOne home: a request with nothing live after 14 days. Sample for the demo:
// LimeTray was requested 15 days ago, so the card suggests a different tool for the same challenge.
function StaleNudge({ onOpen }) {
  return <div className="holiday holiday--nudge"><img src={ordersImage} alt="" /><div><h2>Still sorting your online orders?</h2><p>Petpooja also brings Swiggy and Zomato orders into your POS.</p></div><button onClick={() => onOpen('orders')}>See tools</button></div>
}

function Dashboard({ nudge }) { return <><header className="page-header"><div><h1>Good morning, Krishnan</h1><div className="metadata"><span><Img name="047fd.svg"/>GD Electronics · 3 stores</span><i/><span><Img name="9e0d8.svg"/>Updated today, 3:32 PM</span></div></div><button className="guide"><Img name="ea8ee.png"/>Ask Guide</button></header><div className="dashboard-body"><div className="holiday"><Img name="777ec.png"/><div><h2>Settlement holiday on 12 March</h2><p>Your payout will be delayed because of settlement holiday on 12 March 2027</p></div><button>View details</button></div>{nudge && <StaleNudge onOpen={nudge}/>}<div className="columns"><div className="column"><Transactions/><div className="settle-banner"><Img name="6b429.png"/><strong>Some of the settlements are ready to settle on demand</strong><button>Settle now</button></div><Settlements/><section className="card products"><div className="card-header"><h2>Explore Pine products</h2><button>View all</button></div><div className="product-grid">{['bea3f.png','7cedf.png','b7d68.png','b3e6f.png'].map((name,i)=><Img key={name} name={name} alt={`Pine product ${i+1}`}/>)}</div></section></div><div className="column"><Refunds/><section className="card reports"><div className="card-header"><h2>Pinned reports</h2><button>Pin new</button></div>{['EMI Transactions report','All transactions report','UPI transactions report','All transactions report'].map((name,i)=><button className="report-row" key={i}><Img name="e069f.png"/>{name}</button>)}</section><section className="card download"><strong>Download Pineone app</strong><Img name="25a1a.png" className="qr" alt="QR code to download the PineOne app"/><div><Img name="9827d.png" alt="Google Play"/><Img name="c346d.png" alt="App Store"/></div></section></div></div></div></> }
export default function App() {
  const previewLayout = new URLSearchParams(window.location.search).get('layout') || import.meta.env.VITE_LAYOUT
  const previewStore = ['growth-plan', 'focus-cards'].includes(previewLayout)
  const [selected, setSelected] = useState(previewStore ? 'Marketplace' : 'Home')
  const [navCollapsed, setNavCollapsed] = useState(false)
  const [layout, setLayout] = useState(previewStore ? previewLayout : 'guide')
  const [showStoreIntro, setShowStoreIntro] = useState(false)
  const [animateStoreNavigation, setAnimateStoreNavigation] = useState(false)
  const [category, setCategory] = useState('all')
  const [categoryNavigation, setCategoryNavigation] = useState(null)
  const inStore = selected === 'Marketplace'
  const visualStore = inStore && (layout === 'visual' || layout === 'separate')

  function selectSection(section) {
    if (section === 'Marketplace' && !inStore) {
      setCategory('all')
      setCategoryNavigation(null)
    }
    if (section !== 'Marketplace') setAnimateStoreNavigation(false)
    setSelected(section)
  }

  return <div className={`app-shell${visualStore ? ' app-shell--visual-store' : ''}${visualStore && animateStoreNavigation ? ' app-shell--store-entering' : ''}`}>
    {visualStore ? <MarketplaceNavigation category={category}
      onCategory={id => {
        setCategory(id)
        setCategoryNavigation({ id })
      }}
      onExit={() => selectSection('Home')}/>
      : <Sidebar collapsed={navCollapsed} onToggle={() => setNavCollapsed(value => !value)} selected={selected} setSelected={section => {
        if (section === 'Marketplace' && !inStore && layout !== 'less-is-more' && layout !== 'growth-plan' && layout !== 'focus-cards') {
          selectSection('Home')
          setShowStoreIntro(true)
          return
        }
        selectSection(section)
      }}/>}
    <main className="main-panel">
      <MobileTopBar />
      {selected === 'Home' ? <Dashboard nudge={layout === 'focus-cards' ? id => { window.__pineOpenChallenge = id; selectSection('Marketplace') } : undefined}/> : inStore || selected === 'My products'
        ? <MarketplacePrototype section={selected} onSectionChange={selectSection}
          visual={visualStore} lessIsMore={layout === 'less-is-more' || layout === 'growth-plan' || layout === 'focus-cards'} storeLanding={layout === 'focus-cards' ? 'focus' : layout === 'growth-plan' ? 'growth' : 'banner'} key={layout} separatePages={layout === 'separate'} category={category} onCategoryChange={setCategory} categoryNavigation={categoryNavigation}/>
        : <div className="placeholder"><button onClick={() => selectSection('Home')}>← Back to Home</button><h1>{selected}</h1><p>This section is not yet available in the prototype.</p></div>}
      {(inStore || selected === 'Home') && <MarketplaceLayoutSwitcher layout={layout} onLayoutChange={nextLayout => {
        if (nextLayout === layout) return
        setCategory('all')
        setCategoryNavigation(inStore ? { id: 'all' } : null)
        setLayout(nextLayout)
        const url = new URL(window.location.href)
        url.searchParams.set('layout', nextLayout)
        window.history.replaceState(null, '', url)
      }}/>}
      <MobileBottomNav selected={selected} icons={navIcons} onSelect={section => selectSection(section)} />
    </main>
    {showStoreIntro && <PineStoreIntro onClose={() => setShowStoreIntro(false)} onExplore={() => {
      setShowStoreIntro(false)
      setAnimateStoreNavigation(layout !== 'guide')
      selectSection('Marketplace')
    }} />}
  </div>
}
