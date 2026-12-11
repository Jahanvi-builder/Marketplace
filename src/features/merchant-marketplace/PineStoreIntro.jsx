import { useEffect, useRef, useState } from 'react'
import closeIcon from '../../assets/figma/store-intro/ea581.svg'
import background from '../../assets/figma/store-intro/6d7ac.png'
import merchant from '../../assets/figma/store-intro/7266a.png'
import playIcon from '../../assets/figma/store-intro/9bd33.svg'
import campaign from '../../assets/figma/store-intro/0243f.svg'
import meta from '../../assets/figma/visual-store/096de.png'
import intercom from '../../assets/figma/visual-store/a1a50.png'
import './pine-store-intro.css'

export default function PineStoreIntro({ onClose, onExplore }) {
  const dialog = useRef(null)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const overlay = dialog.current
    if (!overlay.open) overlay.showModal()
  }, [])

  return <dialog ref={dialog} className="pine-intro" aria-labelledby="pine-intro-title"
    aria-describedby="pine-intro-description" onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}>
    <div className="pine-intro-frame">
      <img className="pine-intro-background" src={background} alt="" />
      <div className="pine-intro-copy">
        <h1 id="pine-intro-title">Go <span>beyond payments</span><br />with Pine Store</h1>
        <p id="pine-intro-description">Discover tools to reach more customers, understand your sales, and manage day-to-day work.</p>
        <div className="pine-intro-actions">
          <button className="pine-intro-primary" onClick={() => { dialog.current.close(); onExplore() }}>Explore Pine Store</button>
          <button className="pine-intro-secondary" aria-expanded={showDetails} aria-controls="pine-intro-details"
            onClick={() => setShowDetails(open => !open)}>
            Watch Demo <img src={playIcon} alt="" />
          </button>
        </div>
        <div id="pine-intro-details" className="pine-intro-details" hidden={!showDetails}>
          <h2>Pine Store walkthrough</h2>
          <ol>
            <li>Choose a category to find payment tools, Pine Labs agents, and partner products.</li>
            <li>Open an offering to see what it does and how to set it up.</li>
            <li>Review access before activating an agent, or follow the partner’s setup steps.</li>
          </ol>
        </div>
      </div>
      <button type="button" className="pine-intro-close" aria-label="Close Pine Store introduction"
        onClick={() => dialog.current.close()}>
        <img src={closeIcon} alt="" />
      </button>
      <div className="pine-intro-scene">
        <div className="pine-intro-portrait">
          <img src={merchant} alt="Merchant using a phone" />
        </div>
        <div className="pine-intro-card pine-intro-campaign">
          <img src={campaign} alt="" />
          <strong>Campaign Analyser</strong>
          <p>Understand how your marketing campaigns are performing.</p>
        </div>
        <div className="pine-intro-card pine-intro-meta">
          <span className="pine-intro-meta-crop"><img src={meta} alt="" /></span>
          <strong>Meta Ads</strong>
        </div>
        <div className="pine-intro-card pine-intro-intercom">
          <img src={intercom} alt="" />
          <strong>Intercom</strong>
        </div>
      </div>
    </div>
  </dialog>
}
