import { useEffect, useRef, useState } from 'react'
import GrowthLanding from './GrowthLanding'
import StoreHeader from './StoreHeader'
import background from '../../assets/figma/store-intro/6d7ac.png'
import merchant from '../../assets/figma/store-intro/7266a.png'
import play from '../../assets/figma/growth-plan/4da34.svg'
import campaign from '../../assets/figma/growth-plan/0243f.svg'
import meta from '../../assets/figma/visual-store/096de.png'
import BusinessGrowthPlan from './BusinessGrowthPlan'
import FocusCardsStore from '../pine-store/FocusCardsStore'
import './osmosis-tokens.css'
import './less-is-more.css'
import './osmosis-overrides.css'

function StoreHero({ onExplore, onOpenProduct }) {
  const walkthrough = useRef(null)

  return <section className="lim-hero" aria-labelledby="lim-hero-title">
    <div className="lim-backdrop" aria-hidden="true"><img src={background} alt="" /></div>
    <div className="lim-copy">
      <h2 id="lim-hero-title">We helped 120 restaurant owners in Mehrauli <span>grow <span className="lim-title-tail">their monthly sales</span></span></h2>
      <p>Discover tools to bring in more diners, run your kitchen, manage delivery orders and manage day-to-day work.</p>
      <button className="lim-primary" onClick={onExplore}>Get Started</button>
    </div>
    <div className="lim-scene">
      <div className="lim-merchant"><img src={merchant} alt="Shikhar using his phone" /></div>
      <button className="lim-story" aria-haspopup="dialog" onClick={() => walkthrough.current.showModal()}>
        <img src={play} alt="" /> Watch Shikhar’s Story
      </button>
      <button className="lim-float lim-campaign" data-node-id="851:35959" onClick={() => onOpenProduct('campaign-agent')}>
        <img src={campaign} alt="" />
        <strong>Campaign Analyser</strong>
        <small>Understand how your marketing campaigns are performing.</small>
      </button>
      <button className="lim-float lim-meta" data-node-id="851:35976" onClick={() => onOpenProduct('meta-ads')}>
        <span className="lim-meta-crop"><img src={meta} alt="" /></span>
        <strong>Meta Ads</strong>
      </button>
    </div>
    <dialog ref={walkthrough} className="lim-walkthrough" aria-labelledby="lim-walkthrough-title">
      <h2 id="lim-walkthrough-title">Shikhar’s story</h2>
      <p>The story video is unavailable in this prototype. You can continue to build your Business Growth Plan.</p>
      <div>
        <button className="lim-primary" onClick={() => { walkthrough.current.close(); onExplore() }}>Get Started</button>
        <form method="dialog"><button className="lim-text-button">Close</button></form>
      </div>
    </dialog>
  </section>
}

export default function LessIsMoreStore({ onOpenProduct, onStartProduct, statuses = {}, requests = [], onGuide, lookupProduct, startedIds = [], landing = 'banner' }) {
  const [planning, setPlanning] = useState(false)

  useEffect(() => {
    if (planning) document.getElementById('lim-page-title')?.focus()
  }, [planning])

  if (landing === 'focus') return <div className="lim-store"><FocusCardsStore onOpenProduct={onOpenProduct} onStartProduct={onStartProduct} statuses={statuses} requests={requests} onGuide={onGuide} /></div>

  return <div className="lim-store">
    {planning
      ? <BusinessGrowthPlan onExit={() => setPlanning(false)} onOpenProduct={onOpenProduct} onGuide={onGuide} lookupProduct={lookupProduct} startedIds={startedIds} />
      : <>
        {landing === 'growth' ? <StoreHeader title="Pine Store" onGuide={onGuide} /> : <header className="lim-header"><h1>Pine Store</h1></header>}
        <div className="lim-entry">{landing === 'growth'
          ? <GrowthLanding onStart={() => setPlanning(true)} />
          : <StoreHero onExplore={() => setPlanning(true)} onOpenProduct={onOpenProduct} />}</div>
      </>}
  </div>
}
