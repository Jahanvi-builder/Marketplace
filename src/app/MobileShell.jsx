import { useEffect, useState } from 'react'
import { Bell, ChevronDown, Home, Logout, Menu, Store, Wallet3, X } from 'reicon-react'
import './mobile-shell.css'

// Phone and tablet shell from Osmosis (components/home/mobile-app-shell.tsx):
// a business bar on top and a floating bottom bar beside the Guide orb.
// Shown below 1024px, where the sidebar is hidden. The third slot shows the
// section that is active (Pine Store here), in place of Osmosis's Agents.

const guideMark = new URL('../assets/figma/ea8ee.png', import.meta.url).href

export function MobileTopBar({ business = 'GD Electronics' }) {
  return <div className="m-topbar">
    <button className="m-business" aria-label="Switch business">
      <span className="m-avatar" aria-hidden="true">{business[0]}</span>
      <span className="m-business-name">{business}</span>
      <ChevronDown size={16} aria-hidden="true" />
    </button>
    <div className="m-topbar-actions">
      <button className="m-icon-button" aria-label="Notifications"><Bell size={24} /></button>
    </div>
  </div>
}

const MORE = ['Transactions', 'Chargeback', 'UPI', 'Reports', 'Manage business', 'My products', 'Support', 'Settings']

function MoreSheet({ open, onClose, onSelect, icons }) {
  useEffect(() => {
    if (!open) return
    const onKey = event => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return <>
    <button className="m-sheet-scrim" aria-label="Close menu" tabIndex={-1} onClick={onClose} />
    <div className="m-sheet" role="dialog" aria-modal="true" aria-labelledby="m-more-title">
      <span className="m-sheet-handle" aria-hidden="true" />
      <div className="m-sheet-head">
        <h2 id="m-more-title">More</h2>
        <button className="m-icon-button m-icon-button--sm" aria-label="Close" onClick={onClose}><X size={16} /></button>
      </div>
      <div className="m-more-grid">
        {MORE.map(name => {
          const Icon = icons[name]
          return <button key={name} className="m-more-tile" onClick={() => { onSelect(name); onClose() }}>
            <span className="m-more-icon">{Icon && <Icon size={24} aria-hidden="true" />}</span>{name}
          </button>
        })}
      </div>
      <button className="m-logout" onClick={onClose}><Logout size={16} aria-hidden="true" />Log out</button>
    </div>
  </>
}

export function MobileBottomNav({ selected, onSelect, icons }) {
  const [moreOpen, setMoreOpen] = useState(false)
  const [compact, setCompact] = useState(false)

  // Scrolling down folds the labels away, scrolling up brings them back (as in Osmosis).
  useEffect(() => {
    const last = new WeakMap()
    const onScroll = event => {
      const target = event.target instanceof Element ? event.target : document.scrollingElement
      if (!target) return
      const top = target.scrollTop, previous = last.get(target) ?? top
      last.set(target, top)
      if (top - previous > 2) setCompact(true)
      else if (previous - top > 2 || top <= 0) setCompact(false)
    }
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => document.removeEventListener('scroll', onScroll, { capture: true })
  }, [])

  const items = [
    { key: 'Home', label: 'Home', Icon: Home },
    { key: 'Settlements', label: 'Payments', Icon: Wallet3, match: ['Transactions', 'Settlements'] },
    { key: 'Marketplace', label: 'Pine Store', Icon: Store, match: ['Marketplace'] },
  ]

  return <>
    <MoreSheet open={moreOpen} onClose={() => setMoreOpen(false)} onSelect={onSelect} icons={icons} />
    <div className="m-bottom-fade" aria-hidden="true" />
    <div className={`m-bottom${compact ? ' is-compact' : ''}`}>
      <nav className="m-bottom-bar" aria-label="Main">
        {items.map(({ key, label, Icon, match = [key] }) => {
          const active = !moreOpen && match.includes(selected)
          return <button key={key} className={`m-tab${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined} onClick={() => onSelect(key)}>
            <Icon size={24} weight={active ? 'Filled' : 'Outline'} aria-hidden="true" />
            <span>{label}</span>
          </button>
        })}
        <button className={`m-tab${moreOpen ? ' is-active' : ''}`} aria-expanded={moreOpen} onClick={() => setMoreOpen(true)}>
          <Menu size={24} aria-hidden="true" /><span>More</span>
        </button>
      </nav>
      <button className="m-guide-orb" aria-label="Ask Guide" onClick={() => window.dispatchEvent(new CustomEvent('guide:open'))}>
        <img src={guideMark} alt="" aria-hidden="true" /><span>Guide</span>
      </button>
    </div>
  </>
}
