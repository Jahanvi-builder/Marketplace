import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import CallbackDialog from '../merchant-marketplace/CallbackDialog'

// A Pine Store detail page for partner products that don't have a bespoke page yet.
export default function FocusProductPage({ product, onGuide, onCallback, onDone }) {
  const [calling, setCalling] = useState(false)
  const [faq, setFaq] = useState(0)

  return <div className="fp-detail">
    <section className="fp-detail-hero" aria-label={`${product.title} overview`}>
      <img src={product.logo} alt="" />
      <div>
        <p className="fp-muted">Provided by {product.provider} · Ratings not available yet</p>
        <h2>{product.title}</h2>
        <p>{product.summary}</p>
        <div className="fp-row">
          <button className="fp-primary" onClick={() => setCalling(true)}>Ask for a call</button>
          <button className="fp-secondary" onClick={onGuide}>Ask Guide about this</button>
        </div>
        <p className="fp-muted">Sample offer: {product.offer}</p>
      </div>
    </section>
    <div className="fp-detail-layout">
      <div>
        <section><h3>What is {product.title}?</h3><p>{product.what}</p></section>
        <section><h3>How it could help</h3>
          <ul className="fp-helps">{product.helps.map(item => <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>)}</ul>
        </section>
        <section><h3>How setup works</h3>
          <ol className="fp-steps">{product.steps.map(item => <li key={item}>{item}</li>)}</ol>
        </section>
        <section><h3>What we don't know yet</h3><p>Pricing, support and the exact information shared with {product.provider} are still to be confirmed. Results depend on how you use it, and we can't predict them.</p></section>
        <section className="fp-faq"><h3>Frequently asked questions</h3>
          {product.faqs.map(([question, answer], index) => <details key={question} open={faq === index}>
            <summary onClick={event => { event.preventDefault(); setFaq(faq === index ? null : index) }}>{question}</summary>
            <p>{answer}</p>
          </details>)}
        </section>
      </div>
      <aside className="fp-glance" aria-label="At a glance">
        <h3>At a glance</h3>
        <dl>
          <div><dt>Provider</dt><dd>{product.provider}</dd></div>
          <div><dt>Pricing</dt><dd>{product.pricing}</dd></div>
          <div><dt>Getting started</dt><dd>{product.setup}</dd></div>
          <div><dt>Support</dt><dd>To be confirmed</dd></div>
        </dl>
      </aside>
    </div>
    {calling && <CallbackDialog product={product} onClose={() => setCalling(false)} onSubmit={onCallback} onViewRequests={() => { setCalling(false); onDone() }} />}
  </div>
}
