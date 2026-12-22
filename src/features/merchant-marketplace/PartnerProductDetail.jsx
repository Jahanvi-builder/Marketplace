import { useState } from 'react'
import { CheckCircle2, CircleDollarSign, Users } from 'lucide-react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import chevronDown from '../../assets/figma/device-detail/a2ad8.svg'
import CallbackDialog from './CallbackDialog'
import { activeUsers, compareFacts } from './BusinessGrowthPlan'
import './payment-device-detail.css'
import './partner-offering-detail.css'

// Pine Store detail page for partner products, following the Google Ads page layout.
export default function PartnerProductDetail({ product, onBack, backLabel, onGuide, onCallback, onViewRequests, openCallback = false }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [callbackOpen, setCallbackOpen] = useState(openCallback)
  const back = backLabel === 'Store' ? 'Discover' : backLabel
  // Sample facts shared with the quick look and compare, so every screen tells the same story.
  const f = compareFacts[product.id] || {}
  const users = activeUsers(product.id)
  const answers = {
    'How much will it cost?': f.price && `${f.price}. Billed by ${product.provider}, with no extra fee from Pine Store.`,
    'Who supports me after setup?': f.support && `${f.support}. Pine Labs support can also help if you get stuck.`,
    'What information will be shared?': f.data && `${f.data}. You see exactly what’s shared before anything is sent.`,
  }
  const pos = f.pos === 'Not needed' ? 'It doesn’t need a POS. It runs on its own next to your Pine Labs POS.' : f.pos && `Yes. It ${f.pos[0].toLowerCase()}${f.pos.slice(1)}.`
  const faqs = product.faqs.map(([q, a]) => [q, answers[q] || (/work with my|compatib/i.test(q + a) && f.pos ? pos : a)])

  return <div className="device-detail partner-detail">
    <header className="device-header"><div>
      <div className="device-breadcrumb"><button onClick={onBack} aria-label={`Back to ${back}`}><img src={backIcon} alt="" /></button><button onClick={onBack}>{back}</button><span>/</span><span>{product.title}</span></div>
      <h1>{product.title}</h1>
      <div className="device-header-meta"><span><Users size={16} /> Provided by {product.provider}</span><i /><span><Users size={16} /> {users} active users</span><i /><span><CircleDollarSign size={16} /> {f.price || product.offer}</span></div>
    </div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt="" /> Ask Guide</button></header>
    <div className="device-content">
      <section className="device-hero partner-hero partner-hero--plain" aria-label={`${product.title} overview`}>
        <div className="device-hero-copy">
          <h2>{product.title}</h2>
          <p>{product.summary}</p>
          <ul>{product.benefits.map(([title]) => <li key={title}><CheckCircle2 size={18} /> {title}</li>)}</ul>
          <div className="device-hero-actions"><button onClick={() => setCallbackOpen(true)}>Request a callback</button></div>
        </div>
        <div className="partner-hero-logo" aria-hidden="true"><img src={product.logo} alt="" /></div>
      </section>
      <div className="device-layout"><main className="device-main">
        <section className="device-section partner-audience"><h2>What is {product.title}?</h2><p>{product.what}</p><div>{product.audience.map(item => <span key={item}>{item}</span>)}</div></section>
        <section className="device-section"><h2>How it helps</h2><div className="device-benefits">{product.benefits.map(([title, description]) => <div className="device-benefit" key={title}><span className="device-benefit-icon"><CheckCircle2 size={18} /></span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
        <section className="device-section"><h2>Get started in {product.steps.length} steps</h2><div className="partner-steps">{product.steps.map((step, index) => <div key={step}><span>{index + 1}</span><div><h3>{step}</h3></div></div>)}</div></section>
        <section className="device-section device-faq"><h2>Frequently asked questions</h2>{faqs.map(([question, answer], index) => <details key={question} open={openFaq === index}><summary onClick={event => { event.preventDefault(); setOpenFaq(openFaq === index ? null : index) }}>{question}<img src={chevronDown} alt="" /></summary><p>{answer}</p></details>)}</section>
      </main><aside className="device-aside"><h2>At a glance</h2><div className="device-stats">
        <div><span className="partner-stat-icon"><Users size={12} /></span><span>Active users</span><strong>{users}</strong></div>
        <div><span className="device-stat-icon device-stat-support"><Users size={12} /></span><span>Provider</span><strong>{product.provider}</strong></div>
        <div><span className="device-stat-icon device-stat-price"><CircleDollarSign size={13} /></span><span>Offer</span><strong>{product.offer}</strong></div>
        <div><span className="partner-stat-icon"><CheckCircle2 size={13} /></span><span>Activation</span><strong>Callback</strong></div>
      </div><p>Details on this page are sample data for the demo.</p></aside></div>
    </div>
    {callbackOpen && <CallbackDialog product={product} onClose={() => setCallbackOpen(false)} onSubmit={onCallback} onViewRequests={onViewRequests} />}
  </div>
}
