import { ArrowLeft, MapPoint, Shop } from 'reicon-react'
import guideLogo from '../../assets/figma/growth-plan/ea8ee.png'

// Sample account details. In the product these come from the merchant's PineOne account.
export const merchantProfile = { type: 'Restaurant', area: 'Mehrauli', device: 'Pine Labs POS' }

// Same page header as the rest of PineOne: title, a muted facts row, Ask Guide top right.
// Subpages add a back button and breadcrumbs above the title.
export default function StoreHeader({ title, crumbs, onBack, titleRef, onGuide, sub = false, action, hideGuide = false }) {
  const guide = () => onGuide ? onGuide('Help me grow my restaurant') : window.dispatchEvent(new CustomEvent('guide:open'))
  const guideButton = hideGuide ? null : <button className="ps-guide" aria-label="Ask Guide" onClick={guide}><img src={guideLogo} alt="" /><span>Ask Guide</span></button>

  // Subpages: one row. Back, where you are, Ask Guide. The page name is the last breadcrumb.
  if (sub) return <header className="ps-header ps-header--sub bgp-header">
    <nav aria-label="Breadcrumb" className="ps-crumbs">
      <button className="ps-back" aria-label="Go back" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" /></button>
      {crumbs.slice(0, -1).map(([label, onClick]) => <span key={label} className="ps-crumb">
        <button onClick={onClick}>{label}</button><span aria-hidden="true">/</span>
      </span>)}
      <h1 id="lim-page-title" tabIndex={-1} ref={titleRef} aria-current="page">{title}</h1>
    </nav>
    {guideButton}
  </header>

  return <header className={`ps-header${action ? " has-action" : ""}`}>
    <div className="ps-header-main">
      <h1 id="lim-page-title" tabIndex={-1} ref={titleRef}>{title}</h1>
      <div className="ps-meta">
        <span><Shop size={16} aria-hidden="true" />{merchantProfile.type}</span>
        <i aria-hidden="true" />
        <span><MapPoint size={16} aria-hidden="true" />{merchantProfile.area}</span>
      </div>
    </div>
    {action ? <div className="ps-actions"><button className={`ps-guide ps-action${action[2] === 'primary' ? ' ps-action--primary' : ''}`} onClick={action[1]}>{action[0]}</button>{guideButton}</div> : guideButton}
  </header>
}
