import { ArrowLeft, MapPoint, Shop } from 'reicon-react'
import guideLogo from '../../assets/figma/growth-plan/ea8ee.png'

// Sample account details. In the product these come from the merchant's PineOne account.
export const merchantProfile = { type: 'Restaurant', area: 'Mehrauli', device: 'Pine Labs POS' }

// Same page header as the rest of PineOne: title, a muted facts row, Ask Guide top right.
// Subpages add a back button and breadcrumbs above the title.
export default function StoreHeader({ title, crumbs, onBack, titleRef, onGuide, sub = false }) {
  const guide = () => onGuide ? onGuide('Help me grow my restaurant') : window.dispatchEvent(new CustomEvent('guide:open'))
  return <header className={`ps-header${sub ? ' ps-header--sub bgp-header' : ''}`}>
    <div className="ps-header-main">
      {crumbs && <nav aria-label="Breadcrumb" className="ps-crumbs">
        <button className="ps-back" aria-label="Go back" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" /></button>
        {crumbs.map(([label, onClick], i) => <span key={label} className="ps-crumb">
          {i > 0 && <span aria-hidden="true">/</span>}
          {onClick ? <button onClick={onClick}>{label}</button> : <span aria-current="page">{label}</span>}
        </span>)}
      </nav>}
      <h1 id="lim-page-title" tabIndex={-1} ref={titleRef}>{title}</h1>
      <div className="ps-meta">
        <span><Shop size={16} aria-hidden="true" />{merchantProfile.type}</span>
        <i aria-hidden="true" />
        <span><MapPoint size={16} aria-hidden="true" />{merchantProfile.area}</span>
      </div>
    </div>
    <button className="ps-guide" aria-label="Ask Guide" onClick={guide}><img src={guideLogo} alt="" /><span>Ask Guide</span></button>
  </header>
}
