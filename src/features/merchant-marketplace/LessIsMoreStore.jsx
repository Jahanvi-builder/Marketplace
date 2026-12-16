import { useEffect, useRef, useState } from 'react'
import background from '../../assets/figma/store-intro/6d7ac.png'
import merchant from '../../assets/figma/store-intro/7266a.png'
import play from '../../assets/figma/growth-plan/4da34.svg'
import BusinessGrowthPlan, { ChallengeLoop } from './BusinessGrowthPlan'
import { LandingBoard, LandingSteps, LandingDark } from './LandingOptions'
import './less-is-more.css'

function StoreHero({ onExplore, onOpenProduct }) {
  const walkthrough = useRef(null)

  return <section className="lim-hero" aria-labelledby="lim-hero-title">
    <div className="lim-backdrop" aria-hidden="true"><img src={background} alt="" /></div>
    <div className="lim-copy">
      <h2 id="lim-hero-title">Tools for your restaurant, <span>picked for <span className="lim-title-tail">your challenges</span></span></h2>
      <p>Tell us what’s slowing you down. Pine Store builds a growth plan with partner tools that work with PineOne.</p>
      <button className="lim-primary" onClick={onExplore}>Build my growth plan</button>
    </div>
    <div className="lim-scene">
      <div className="lim-merchant"><img src={merchant} alt="Shikhar using his phone" /></div>
      <button className="lim-story" aria-haspopup="dialog" onClick={() => walkthrough.current.showModal()}>
        <img src={play} alt="" /> Watch Shikhar’s Story
      </button>
      <ChallengeLoop />
    </div>
    <dialog ref={walkthrough} className="lim-walkthrough" aria-labelledby="lim-walkthrough-title">
      <h2 id="lim-walkthrough-title">Shikhar’s story</h2>
      <p>The story video is unavailable in this prototype. You can continue to build your Business Growth Plan.</p>
      <div>
        <button className="lim-primary" onClick={() => { walkthrough.current.close(); onExplore() }}>Build my growth plan</button>
        <form method="dialog"><button className="lim-text-button">Close</button></form>
      </div>
    </dialog>
  </section>
}

const landingOptions = [['board', 'Option 1'], ['steps', 'Option 2'], ['dark', 'Option 3'], ['banner', 'Banner']]

export default function LessIsMoreStore({ onOpenProduct, onGuide, lookupProduct, startedIds = [] }) {
  const [planning, setPlanning] = useState(false)
  const [preselected, setPreselected] = useState([])
  const [landing, setLanding] = useState(() => {
    const value = new URLSearchParams(window.location.search).get('landing')
    return landingOptions.some(([id]) => id === value) ? value : 'board'
  })

  useEffect(() => {
    if (planning) document.getElementById('lim-page-title')?.focus()
  }, [planning])

  const start = (picks = []) => { setPreselected(picks); setPlanning(true) }

  return <div className="lim-store">
    {planning
      ? <BusinessGrowthPlan key={preselected.join()} initialSelected={preselected} onExit={() => setPlanning(false)} onOpenProduct={onOpenProduct} onGuide={onGuide} lookupProduct={lookupProduct} startedIds={startedIds} />
      : <>
        <header className="lim-header lim-header--options"><h1>Pine Store</h1>
          <div className="lim-option-switch" role="radiogroup" aria-label="Landing option (prototype)">
            {landingOptions.map(([id, label]) => <button key={id} role="radio" aria-checked={landing === id} onClick={() => setLanding(id)}>{label}</button>)}
          </div>
        </header>
        <div className="lim-entry" key={landing}>
          {landing === 'board' && <LandingBoard onStart={start} />}
          {landing === 'steps' && <LandingSteps onStart={start} />}
          {landing === 'dark' && <LandingDark onStart={start} />}
          {landing === 'banner' && <StoreHero onExplore={() => start()} onOpenProduct={onOpenProduct} />}
        </div>
      </>}
  </div>
}
