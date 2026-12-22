// Pine Store components (design harness, section 7). Screens are built only from these.
// PineOne pieces are reused as they are: the page header (StoreHeader, C1), the Discover
// listing card (ProductCard, C12), the offer badge (C13) and the Square compare page (C16).
import { useEffect, useRef } from 'react'
import { Check, ChevronDown, ChevronRight, Users, X } from 'reicon-react'
import { Icon, Logo, ProductCard, ComparePage, activeUsers } from '../merchant-marketplace/BusinessGrowthPlan'
import StoreHeader from '../merchant-marketplace/StoreHeader'
import merchantCutout from '../../assets/figma/store-intro/7266a.png'
import merchantBackdrop from '../../assets/figma/store-intro/6d7ac.png'

import './tokens.css'
import './kit.css'

export { StoreHeader as PageHeader, ProductCard as SolutionRow, ComparePage as CompareGrid }

const cx = (...names) => names.filter(Boolean).join(' ')

// Round icon badge: 40px, 32px on phones.
export function RoundIcon({ icon, size }) {
  return <span className={cx('psk-round', size && `psk-round--${size}`)} aria-hidden="true"><Icon file={icon} /></span>
}

export function Button({ variant = 'primary', className, ...props }) {
  return <button type="button" className={cx('psk-btn', `psk-btn--${variant}`, className)} {...props} />
}

// C2. One muted line under the header. Edit is a text link, never a button.
export function ContextLine({ label = 'Your challenges', items, onEdit }) {
  return <p className="psk-context">
    <span>{label}: {items.join(', ')}</span>
    {onEdit && <><span aria-hidden="true"> · </span><button type="button" className="psk-link" onClick={onEdit}>Edit</button></>}
  </p>
}

// C3. Pick-up-to-3 tile. The whole tile toggles. At 3 picks the rest dim; desktop explains the limit on hover.
export function ChallengeTile({ icon, label, selected = false, disabled = false, hidden = false, index = 0, onToggle, className }) {
  return <button type="button" className={cx('psk-tile', className)} style={{ '--i': index }}
    aria-pressed={selected} aria-disabled={disabled || undefined} inert={hidden || undefined}
    data-hint={disabled ? 'You can pick up to 3' : undefined} onClick={onToggle}>
    <span className="psk-tile-top">
      <RoundIcon icon={icon} />
      <span className="psk-tile-mark" aria-hidden="true">{selected && <Check size={14} />}</span>
    </span>
    <span className="psk-tile-label">{label}</span>
  </button>
}

// C4. Reveals the rest of the tiles in place.
export function ViewAll({ expanded, controls, onToggle }) {
  return <button type="button" className="psk-viewall" aria-expanded={expanded} aria-controls={controls} onClick={onToggle}>
    {expanded ? 'View less' : 'View all'} <ChevronDown size={16} aria-hidden="true" />
  </button>
}

// C5. The picker's one primary action. The label carries the reason when it can't be used yet.
// Sticky at the bottom of the left column on desktop; fixed to the bottom of the screen below 1024.
export function PickButton({ count, max = 3, note, onClick, onClear }) {
  const build = <Button disabled={!count} onClick={onClick}>{count ? `Build my plan (${count} of ${max})` : 'Pick a challenge to start'}</Button>
  return <div className="psk-pickbar">
    <p className="psk-pickbar-note" aria-live="polite">{note}</p>
    {/* Phones: "Clear" unpicks everything, which also brings the bottom menu back */}
    {onClear && count ? <div className="psk-pickbar-row"><button type="button" className="psk-pickbar-clear" onClick={onClear}>Clear</button>{build}</div> : build}
  </div>
}

// C6. Merchant photo. A 30% column from 1024px; a 140px banner with the line over it below that.
// The cutout sits on the PineOne backdrop, as in the existing banner.
export function MerchantPhoto({ line }) {
  return <figure className="psk-photo" style={{ '--psk-backdrop': `url(${merchantBackdrop})` }}>
    <img src={merchantCutout} alt="" />
    {line && <figcaption className="psk-photo-line">{line}</figcaption>}
  </figure>
}

// The landing's split (harness: split hero picker). 70:30 from 1024px; below that the photo leads.
export function SplitHero({ line, children }) {
  return <div className="psk-split">
    <div className="psk-split-main">{children}</div>
    <MerchantPhoto line={line} />
  </div>
}

// C7. Our checklist inside the feature surface, with a round icon (Bloom touch).
export function BuilderCard({ items, stage }) {
  const done = stage >= items.length
  const state = index => index < stage ? 'done' : index === stage ? 'active' : 'waiting'
  return <section className={cx('psk-builder', done && 'is-done')} aria-busy={!done} aria-labelledby="psk-builder-title">
    <span className="psk-builder-orb" aria-hidden="true">
      <span className="psk-builder-ring" />
      {done ? <Check size={22} /> : <Icon file={items[Math.min(stage, items.length - 1)].icon} />}
    </span>
    <h2 id="psk-builder-title" className="psk-h2" aria-live="polite">{done ? 'Your growth plan is ready' : 'Building your growth plan'}</h2>
    <ul className="psk-builder-list">
      {items.map(({ id, label, icon }, index) => <li key={id} className={`is-${state(index)}`}>
        <RoundIcon icon={icon} size="sm" />
        <span>{label}</span>
        <span className="psk-builder-mark">{state(index) === 'done' ? <Check size={14} aria-label="Done" /> : state(index) === 'active' ? <span className="psk-spinner" aria-hidden="true" /> : null}</span>
      </li>)}
    </ul>
  </section>
}

// Shared overlay behaviour: Esc closes, focus goes in on open and back to the opener on close.
function useOverlay(onClose, focusRef) {
  useEffect(() => {
    const opener = document.activeElement
    focusRef.current?.focus({ preventScroll: true })
    const onKey = event => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); opener?.focus?.({ preventScroll: true }) }
  }, [])
}

// C8. Shown once, right after building. One solution in focus, the rest teased.
// The plan exists now, so closing it simply goes to the plan.
export function FirstStepReveal({ challenge, product, more = [], onView, onPlan }) {
  const [key, name, summary, logo] = product
  const primary = useRef(null)
  useOverlay(onPlan, primary)
  return <div className="psk-overlay psk-overlay--center">
    <button type="button" className="psk-scrim" aria-label="See my plan" tabIndex={-1} onClick={onPlan} />
    <section className="psk-reveal" role="dialog" aria-modal="true" aria-labelledby="psk-reveal-title">
      <p className="psk-eyebrow">Your first step · {challenge}</p>
      <h2 id="psk-reveal-title" className="psk-display">Start with {name}</h2>
      <div className="psk-reveal-art"><Logo logo={logo} /></div>
      <p className="psk-body psk-muted">{summary}</p>
      {!!more.length && <p className="psk-reveal-more">
        <span className="psk-stack" aria-hidden="true">{more.slice(0, 3).map(([k, , , l]) => <Logo key={k} logo={l} />)}</span>
        Plus {more.length} more for {challenge.toLowerCase()}
      </p>}
      <div className="psk-reveal-actions">
        <Button ref={primary} onClick={() => onView(key)}>View this solution</Button>
        <Button variant="secondary" onClick={onPlan}>See my plan</Button>
      </div>
    </section>
  </div>
}

// C9. Fills the first screen. 3 picks: a big card plus 2 stacked; 2 picks: halves; 1 pick: hero.
export function BentoGrid({ children }) {
  const count = Array.isArray(children) ? children.filter(Boolean).length : 1
  return <ul className={`psk-bento psk-bento--${count}`}>{children}</ul>
}

// C10. A challenge in the bento. The whole card opens the challenge.
export function ChallengeCard({ icon, label, outcome, count, lead = false, started = false, className, onOpen }) {
  const [plain, highlight] = outcome
  return <li className="psk-bento-cell">
    <button type="button" className={cx('psk-ccard', lead && 'is-lead', className)} onClick={onOpen}
      aria-label={`${label}. ${plain} ${highlight}. ${count} solutions${started ? '. Started' : ''}`}>
      <span className="psk-ccard-top">
        <RoundIcon icon={icon} />
        {lead && <span className="psk-chip">Start here</span>}
        {started && <StartedChip>Started</StartedChip>}
        <ChevronRight className="psk-chev" size={18} aria-hidden="true" />
      </span>
      <span className="psk-ccard-copy">
        <span className="psk-ccard-label">{label}</span>
        <span className={cx('psk-outcome', lead ? 'psk-display' : 'psk-h2')}>{plain} <em>{highlight}</em></span>
      </span>
      <span className="psk-ccard-count">{count} solutions</span>
    </button>
  </li>
}

// C11. The open challenge. The shelf title leads to all solutions and compare.
export function Shelf({ title, onOpenAll, children }) {
  return <section className="psk-shelf" aria-labelledby="psk-shelf-title">
    <header className="psk-shelf-head">
      <h2 id="psk-shelf-title" className="psk-h2"><button type="button" className="psk-shelf-title" onClick={onOpenAll}>{title}<ChevronRight size={18} aria-hidden="true" /></button></h2>
    </header>
    <ul className="psk-shelf-rows bgp-products">{children}</ul>
  </section>
}

// C13. Neutral outline badge.
export const OfferBadge = ({ children }) => <span className="bgp-badge psk-badge">{children}</span>

// C17. Lime tint pill.
export const StartedChip = ({ children = 'Started' }) => <span className="psk-chip psk-chip--started"><Check size={12} aria-hidden="true" />{children}</span>

// C15. Folded fact: label with chevron, opens in place.
export function FactRow({ label, children, open }) {
  return <details className="psk-fact" open={open}>
    <summary>{label}<ChevronDown size={16} aria-hidden="true" /></summary>
    <p className="psk-body">{children}</p>
  </details>
}

// C14. Product quick look. 400px from the right from 1024px; a full-screen sheet below.
export function SidePanel({ product, facts = [], action = { label: 'Request a callback', done: 'Requested' }, requested = false, status, demo, closing = false, onRequest, onFullPage, onClose }) {
  const [key, name, summary, logo, offer] = product
  const close = useRef(null)
  useOverlay(onClose, close)
  return <div className={cx('psk-overlay psk-overlay--side', closing && 'is-closing')}>
    <aside className="psk-panel" role="dialog" aria-labelledby="psk-panel-title">
      <header className="psk-panel-head">
        <Logo logo={logo} />
        <h2 id="psk-panel-title" className="psk-card-title">{name}</h2>
        <button ref={close} type="button" className="psk-icon-btn" aria-label="Close" onClick={onClose}><X size={18} aria-hidden="true" /></button>
      </header>
      <div className="psk-panel-body">
        <p className="psk-body">{summary}</p>
        <p className="psk-panel-meta">
          <span className="bgp-listing-users"><Users size={12} aria-hidden="true" /></span>{activeUsers(key)} active users
          {requested ? <StartedChip>{status || action.done}</StartedChip> : <OfferBadge>{offer}</OfferBadge>}
        </p>
        {requested && action.note && <p className="psk-panel-done" role="status">{action.note}</p>}
        {demo && <p className={cx('psk-panel-demo', demo.full && 'is-full')}>{demo.full ? <><strong>Full demo.</strong> Every step of this flow works.</> : demo.text}</p>}
        <div className="psk-facts">{facts.map(([label, value, open]) => <FactRow key={label} label={label} open={open}>{value}</FactRow>)}</div>
      </div>
      <footer className="psk-panel-foot">
        <Button variant="secondary" onClick={() => onFullPage(key)}>Full details</Button>
        <Button disabled={requested} onClick={() => onRequest(key)}>{requested ? (status || action.done) : action.label}</Button>
      </footer>
    </aside>
  </div>
}
