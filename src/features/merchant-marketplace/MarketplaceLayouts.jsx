import { useRef } from 'react'
import {
  BookOpen, Check, CreditCard, Headphones,
  LayoutGrid, Megaphone, PanelsTopLeft, ShieldCheck, SlidersHorizontal,
  Sparkles, Sprout, Truck, X,
} from 'lucide-react'
import { StoreAsset, visualObjectives } from './VisualStore'
import './marketplace-layouts.css'

export const goals = [
  { id: 'payments', title: 'Accept payments', desc: 'Make every payment easy', icon: CreditCard },
  { id: 'growth', title: 'Grow my business', desc: 'Reach more customers', icon: Megaphone },
  { id: 'operations', title: 'Manage operations', desc: 'Keep business running smoothly', icon: LayoutGrid },
  { id: 'delivery', title: 'Deliver orders', desc: 'Simplify shipping and delivery', icon: Truck },
]

export const additionalCategories = [
  { id: 'accounting', title: 'Accounting', icon: BookOpen, productIds: ['zoho-books'] },
  { id: 'risk-management', title: 'Risk management', icon: ShieldCheck, productIds: ['chargeback-agent'] },
  { id: 'marketing', title: 'Marketing', icon: Megaphone, productIds: ['google-ads', 'campaign-agent', 'meta-ads'] },
  { id: 'customer-support', title: 'Customer support', icon: Headphones, productIds: ['intercom'] },
]

const sidebarCategories = [
  { id: 'all', title: 'For your business', icon: '25e83.svg' },
  ...visualObjectives,
]
const moreCategories = ['9db69.svg', '6fa1d.svg', 'd7d18.svg', 'eeabb.svg']

export function MarketplaceNavigation({ category, onCategory, onExit }) {
  function categoryButton({ id, title, icon }) {
    return <button key={id} className={category === id ? 'active' : undefined}
      aria-current={category === id ? 'location' : undefined} onClick={() => onCategory(id)}>
      <StoreAsset name={icon} />{title}
    </button>
  }

  return <aside className="sidebar store-sidebar">
    <div className="brand logo-visual-store">
      <span className="visual-store-wordmark"><StoreAsset name="a00db.svg" alt="PineOne" /></span>
      <StoreAsset name="80994.svg" />
    </div>
    <button className="store-sidebar-back" onClick={onExit}><StoreAsset name="97fc8.svg" /> Pine Store</button>
    <nav aria-label="Pine Store categories">
      <label className="store-sidebar-picker">
        <span className="sr-only">Store category</span>
        <select value={category} onChange={event => onCategory(event.target.value)}>
          <optgroup label="Business objectives">
            {sidebarCategories.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </optgroup>
          <optgroup label="More categories">
            {additionalCategories.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </optgroup>
        </select>
      </label>
      {sidebarCategories.map(categoryButton)}
      <span className="store-sidebar-label">More categories</span>
      {additionalCategories.map((item, index) => categoryButton({ ...item, icon: moreCategories[index] }))}
    </nav>
  </aside>
}

const layouts = [
  { id: 'less-is-more', title: 'Less is more', description: 'Explore a short list of tools for your restaurant.', icon: PanelsTopLeft },
  { id: 'guide', title: 'Guided Store', description: 'Find solutions with help from Guide.', icon: Sparkles },
  { id: 'separate', title: 'Separate pages', description: 'Browse each category on its own page.', icon: LayoutGrid },
  { id: 'visual', title: 'Visual Store', description: 'Browse by illustrated business objectives.', icon: PanelsTopLeft },
  { id: 'growth-plan', title: 'Growth plan', description: 'Pick challenges, build a plan, then work through it step by step.', icon: Sprout },
  { id: 'focus-cards', title: 'Focus cards', description: 'Pick challenges, then open one card at a time to see its solutions.', icon: PanelsTopLeft },
]

export function MarketplaceLayoutSwitcher({ layout, onLayoutChange }) {
  const dialog = useRef(null)

  return <>
    <button className={`store-layout-fab${import.meta.env.DEV ? ' store-layout-fab--development' : ''}`} aria-label="Choose Store layout" aria-haspopup="dialog"
      onClick={() => dialog.current.showModal()}>
      <SlidersHorizontal size={19} aria-hidden="true" /><span>Store layout</span>
    </button>
    <dialog ref={dialog} className="store-layout-dialog" aria-labelledby="store-layout-heading">
      <header>
        <h2 id="store-layout-heading">Choose a Store layout</h2>
        <button className="store-layout-close" aria-label="Close layout panel" onClick={() => dialog.current.close()}><X size={20} /></button>
      </header>
      {layouts.map(({ id, title, description, icon: Icon }) => (
        <button className="store-layout-choice" key={id} aria-pressed={layout === id} onClick={() => {
          onLayoutChange(id)
          dialog.current.close()
        }}>
          <Icon size={21} aria-hidden="true" />
          <span><strong>{title}</strong><small>{description}</small></span>
          {layout === id && <Check size={18} aria-hidden="true" />}
        </button>
      ))}
    </dialog>
  </>
}
