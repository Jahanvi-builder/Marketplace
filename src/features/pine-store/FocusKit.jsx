// Focus cards layout: the components it adds (design harness, section 7, "Focus cards").
// Shared pieces stay in PineStoreKit: page header, solution row, offer badge, side panel, compare.
import { Check, ChevronRight } from 'reicon-react'
import { Logo } from '../merchant-marketplace/BusinessGrowthPlan'
import './tokens.css'
import './kit.css'
import './focus.css'
import pineLogo from '../../assets/focus/pine-logo.svg'
import dots from '../../assets/focus/dots.svg'

const images = import.meta.glob('../../assets/focus/*.jpg', { eager: true, import: 'default' })
export const focusImage = id => images[`../../assets/focus/${id}.jpg`]
// Wide cards (Start here, challenge banner) use a large, smooth image when one exists, so it stays sharp
// Light images need a deeper scrim so white text stays readable
// Images whose lower half is pale (mean luminance over 140 of 255): they get a stronger text fade
const lightImages = new Set(['customers', 'posters', 'bookings', 'stock', 'staff'])
export const focusWide = id => images[`../../assets/focus/${id}-wide.jpg`] || focusImage(id)
// Picker and builder: the smooth, grain-free versions, except the lilies, which stay as they are (her call)
export const focusCardImage = id => ['orders', 'customers'].includes(id) ? focusImage(id) : focusWide(id)

const cx = (...names) => names.filter(Boolean).join(' ')

// F1. Glass tag: the frosted pill from the Figma product card. Only ever sits on an image.
export const GlassTag = ({ children, small, className }) =>
  <span className={cx('psk-glass', small && 'psk-glass--sm', className)}>{children}</span>

// F2. Landing image card. Tap anywhere to pick. Glass check top right, optional glass tag.
export function ImageChallengeCard({ id, title, line, tag, selected = false, disabled = false, onToggle }) {
  return <li className="psk-icard-cell">
    <button type="button" className={cx('psk-icard', selected && 'is-selected', disabled && 'is-disabled')}
      aria-pressed={selected} aria-disabled={disabled || undefined} onClick={() => onToggle?.(id)}>
      <span className="psk-icard-img" style={{ backgroundImage: `url(${focusCardImage(id)})` }}>
        <span className="psk-gcheck" aria-hidden="true"><Check size={16} /></span>
        {tag && <GlassTag small>{tag}</GlassTag>}
      </span>
      <span className="psk-icard-copy">
        <span className="psk-card-title">{title}</span>
        {line && <span className="psk-body psk-muted psk-icard-line">{line}</span>}
      </span>
    </button>
  </li>
}

// The grid peeks at the next row under a fade while collapsed; View all sits centred over it.
export const ImageCardGrid = ({ children, collapsed, viewAll }) =>
  <div className={cx('psk-icards-wrap', collapsed && 'is-collapsed')}>
    <ul className={cx('psk-icards', collapsed && 'psk-icards--collapsed')}>{children}</ul>
    {viewAll && <div className="psk-icards-more">{viewAll}</div>}
  </div>

// Focus landing action: centred at the bottom (Bloom), not stretched across the page.
export const FocusPickBar = ({ className, children }) => <div className={cx("psk-focus-pick", className)}>{children}</div>

// F3. Focus card on plan home. The whole card opens the challenge. Logos only signal that
// there are several solutions inside; they are not buttons.
export function FocusCard({ id, eyebrow, outcome, logos = [], more = 0, lead = false, startHere = lead, status, onOpen }) {
  const [plain, highlight] = outcome
  return <li className={cx('psk-fcard-cell', lead && 'is-lead')}>
    <button type="button" className={cx('psk-fcard', lead && 'is-lead', lightImages.has(id) && 'is-light')} onClick={() => onOpen?.(id)}
      aria-label={`${startHere ? 'Start here. ' : ''}${status ? status + '. ' : ''}${eyebrow}. ${plain} ${highlight}. ${logos.length + more} tools`}>
      <span className="psk-fcard-img" style={{ backgroundImage: `url(${focusWide(id)})` }} aria-hidden="true" />
      <span className="psk-fcard-scrim" aria-hidden="true" />
      {(startHere || status) && <span className="psk-fcard-tag psk-fcard-tags">{startHere && <GlassTag>Start here</GlassTag>}{status && <GlassTag>{status}</GlassTag>}</span>}
      <span className="psk-fcard-copy">
        <span className="psk-fcard-eyebrow">{eyebrow}</span>
        <span className={cx('psk-fcard-title', lead ? 'psk-display' : 'psk-title')}>{plain} <em>{highlight}</em></span>
      </span>
      <span className="psk-band" aria-hidden="true">
        {logos.map(logo => <span key={logo} className="psk-band-logo"><Logo logo={logo} /></span>)}
        {more > 0 && <span className="psk-band-more">+{more}</span>}
        <ChevronRight className="psk-band-chev" size={20} />
      </span>
    </button>
  </li>
}

// F4. Plan home grid: Start here full width, then wide + narrow. 1 to 3 cards.
export function FocusGrid({ children }) {
  const count = Array.isArray(children) ? children.filter(Boolean).length : 1
  return <ul className={`psk-fgrid psk-fgrid--${count}`}>{children}</ul>
}

// F5. Challenge banner: the challenge and its outcome only, shorter than the card.
export function ChallengeBanner({ id, eyebrow, outcome }) {
  const [plain, highlight] = outcome
  return <header className={cx('psk-cbanner', lightImages.has(id) && 'is-light')} style={{ backgroundImage: `url(${focusWide(id)})` }}>
    <span className="psk-fcard-scrim" aria-hidden="true" />
    <span className="psk-fcard-copy">
      <span className="psk-fcard-eyebrow">{eyebrow}</span>
      <h2 className="psk-fcard-title psk-title">{plain} <em>{highlight}</em></h2>
    </span>
  </header>
}

// F6. Solutions list inside a challenge: heading with Compare, then the PineOne listing rows.
export function SolutionList({ title, onCompare, children }) {
  return <section className="psk-slist" aria-labelledby="psk-slist-title">
    <header className="psk-slist-head">
      <h2 id="psk-slist-title" className="psk-title">{title}</h2>
      {onCompare && <button type="button" className="psk-link" onClick={onCompare}>Compare</button>}
    </header>
    <ul className="psk-slist-rows bgp-products">{children}</ul>
  </section>
}

// F7. Experimental shelf below the challenge cards, App Store style. Switchable.
// A titled list of tool rows. Every row is one tap target with a chevron, like tool rows elsewhere.
export function ToolShelf({ id, title, items, onView, note, more, className }) {
  return <section className={cx('psk-pshelf', className)} aria-labelledby={id}>
    <div className="psk-pshelf-head">
      <h2 id={id} className="psk-h2">{title}</h2>
      {more && <button type="button" className="psk-link" onClick={more[1]}>{more[0]}</button>}
    </div>
    <ul className="psk-pshelf-list">
      {items.map(({ key, name, logo, challenge, line }) => <li key={key}>
        <button type="button" className="psk-arow" onClick={() => onView?.(key)} aria-label={`${name}, ${challenge}. ${line}`}>
          <span className="psk-arow-icon"><Logo logo={logo} /></span>
          <span className="psk-arow-copy">
            <span className="psk-caption">{challenge}</span>
            <span className="psk-card-title psk-arow-name">{name}</span>
            <span className="psk-body psk-muted psk-arow-line">{line}</span>
          </span>
          <ChevronRight className="psk-arow-chevron" size={18} aria-hidden="true" />
        </button>
      </li>)}
    </ul>
    {note && <p className="psk-caption">{note}</p>}
  </section>
}

export const PopularShelf = props => <ToolShelf id="psk-pshelf-title" title="Popular with restaurants like yours" {...props} />

// F2b. Building your plan, Focus cards style. No card around it: the page itself, with a dot field
// rising from the bottom edge. The Pine logo spins in the middle; each picked challenge shows its image.
export function FocusBuilder({ items, stage }) {
  const done = stage >= items.length
  const state = index => index < stage ? 'done' : index === stage ? 'active' : 'waiting'
  return <section className={cx('psk-fbuild', done && 'is-done')} aria-busy={!done} aria-labelledby="psk-fbuild-title">
    <span className="psk-fbuild-dots" style={{ backgroundImage: `url(${dots})` }} aria-hidden="true" />
    <span className="psk-fbuild-logo" aria-hidden="true">
      <svg className="psk-fbuild-ring" viewBox="0 0 76 76"><circle cx="38" cy="38" r="35" /><circle cx="38" cy="38" r="35" pathLength="100" style={{ strokeDashoffset: 100 - Math.max(6, (Math.min(stage + 0.5, items.length) / items.length) * 100) * (done ? 1 : 0.92) }} /></svg>
      <img src={pineLogo} alt="" />
    </span>
    <h2 id="psk-fbuild-title" className="psk-h2 psk-fbuild-title" aria-live="polite">
      <span className={cx(!done && 'is-on')}>Matching tools to your challenges</span>
      <span className={cx(done && 'is-on')}>Your growth plan is ready</span>
    </h2>
    <ul className="psk-fbuild-list">
      {items.map(({ id, label }, index) => <li key={id} className={`is-${state(index)}`}>
        <span className="psk-fbuild-img" style={{ backgroundImage: `url(${focusCardImage(id)})` }} aria-hidden="true" />
        <span className="psk-fbuild-label">{label}</span>
        <span className="psk-builder-mark">{state(index) === 'done' ? <Check size={14} aria-label="Done" /> : state(index) === 'active' ? <span className="psk-spinner" aria-hidden="true" /> : null}</span>
      </li>)}
    </ul>
  </section>
}
