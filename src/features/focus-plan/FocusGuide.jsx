import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, X } from 'lucide-react'
import { approaches, challenges, situations } from './focusPlanData'

const starters = [
  'Do you have anything for my Swiggy and Zomato orders?',
  'Why is this my first step?',
  'Can you help with staff shifts?',
]

const lower = text => text.charAt(0).toLowerCase() + text.slice(1)

// Scripted answers for the prototype. Guide reads the plan but never edits it without an explicit action.
function reply(text, { plan, areas, focus, suggestion }) {
  const ask = text.toLowerCase()
  const addAction = id => areas.includes(id)
    ? { kind: 'note', label: `${challenges[id].title} is already in your plan` }
    : { kind: 'add', challenge: id, label: `Add “${challenges[id].title}” to my plan` }

  if (/swiggy|zomato|deliver|online order|tablet/.test(ask)) {
    return {
      text: 'Yes. Three products in Pine Store bring delivery orders into one place: UrbanPiper, Petpooja Online Order Management and LimeTray Merge. They differ mainly in whether they work with the billing system you already use.',
      actions: [{ kind: 'compare', approach: 'aggregate', label: 'Compare these' }, { kind: 'open', product: 'urbanpiper', label: 'Open UrbanPiper' }, addAction('delivery')],
    }
  }
  if (/why|first|start/.test(ask)) {
    if (!focus || !suggestion) return { text: "You haven't built a plan yet. Mark a few situations in Pine Store and I can explain the suggestions." }
    const matched = approaches[suggestion.id].matches.filter(id => plan.marks[id]).map(id => `“${situations[id].text}”`)
    return {
      text: `Your focus is ${lower(challenges[focus].title)}, and ${lower(approaches[suggestion.id].title)} is suggested first because ${matched.length ? `it matches what you told us: ${matched.join(' and ')}.` : 'it is a common place to start.'} It's a suggestion, not a ranking of what will work best for you. I can't see your sales, so I can't predict results.`,
      actions: [{ kind: 'focus', label: 'Change focus in my plan' }],
    }
  }
  if (/staff|shift|attendance|payroll|salary/.test(ask)) {
    return {
      text: 'PagarBook helps you plan shifts, lets staff mark attendance from their phones and uses those hours for payroll.',
      actions: [{ kind: 'open', product: 'pagarbook', label: 'Open PagarBook' }, addAction('staff')],
    }
  }
  if (/stock|ingredient|kitchen|ticket|waste/.test(ask)) {
    return {
      text: 'Petpooja Restaurant Manager and Restroworks both send orders to the kitchen and track ingredient stock as you sell. Restroworks goes further on recipes and prep planning.',
      actions: [{ kind: 'compare', approach: 'stock', label: 'Compare these' }, addAction('kitchen')],
    }
  }
  if (/ads?\b|marketing|customer|instagram|google|facebook|footfall/.test(ask)) {
    return {
      text: 'Pine Store has Google Ads for business, for people searching nearby, and Meta Ads, for people scrolling Instagram and Facebook.',
      actions: [{ kind: 'open', product: 'google-ads', label: 'Open Google Ads' }, { kind: 'open', product: 'meta-ads', label: 'Open Meta Ads' }, addAction('found')],
    }
  }
  return {
    text: "I can help with Pine Store products and your plan. I can't answer that one in this prototype. Try one of these:",
    actions: starters.map(label => ({ kind: 'ask', label })),
  }
}

export default function FocusGuide({ open, onClose, messages, setMessages, plan, areas, focus, suggestion, onOpenProduct, onAdd, onCompare, onChangeFocus }) {
  const [draft, setDraft] = useState('')
  const input = useRef(null)
  const list = useRef(null)

  useEffect(() => { if (open) input.current?.focus() }, [open])
  useEffect(() => { list.current?.scrollTo(0, list.current.scrollHeight) }, [messages, open])
  useEffect(() => {
    if (!open) return
    const onKey = event => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  function ask(text) {
    const question = text.trim()
    if (!question) return
    setMessages(current => [...current, { from: 'you', text: question }, { from: 'guide', ...reply(question, { plan, areas, focus, suggestion }) }])
    setDraft('')
  }

  function act(action, messageIndex) {
    if (action.kind === 'ask') ask(action.label)
    if (action.kind === 'open') onOpenProduct(action.product)
    if (action.kind === 'compare') onCompare(action.approach)
    if (action.kind === 'focus') onChangeFocus()
    if (action.kind === 'add' && onAdd(action.challenge)) {
      setMessages(current => current.map((message, index) => index !== messageIndex ? message : {
        ...message,
        actions: message.actions.map(item => item === action ? { kind: 'note', label: `Added to your plan as next up` } : item),
      }).concat({ from: 'guide', text: `Added “${challenges[action.challenge].title}” to your plan as next up. Your focus hasn't changed.` }))
    }
  }

  if (!open) return null
  return <aside className="fp-guide" aria-label="Guide">
    <header>
      <div><h2><Sparkles size={17} aria-hidden="true" /> Guide</h2><p>Ask anything about Pine Store. Your plan only changes if you add something to it.</p></div>
      <button className="fp-icon" aria-label="Close Guide" onClick={onClose}><X size={18} /></button>
    </header>
    <div className="fp-guide-messages" ref={list} aria-live="polite">
      {messages.length === 0 && <div className="fp-guide-message">
        <p>I can't see your sales or accounts. Here are some things people ask:</p>
        <div className="fp-guide-actions">{starters.map(label => <button key={label} className="fp-chip" onClick={() => ask(label)}>{label}</button>)}</div>
      </div>}
      {messages.map((message, index) => <div key={index} className={`fp-guide-message fp-guide-message--${message.from}`}>
        <p>{message.text}</p>
        {message.actions && <div className="fp-guide-actions">{message.actions.map(action => action.kind === 'note'
          ? <span key={action.label} className="fp-tag">{action.label}</span>
          : <button key={action.label} className="fp-chip" onClick={() => act(action, index)}>{action.label}</button>)}</div>}
      </div>)}
    </div>
    <form className="fp-guide-form" onSubmit={event => { event.preventDefault(); ask(draft) }}>
      <label htmlFor="fp-guide-input" className="sr-only">Ask Guide</label>
      <input id="fp-guide-input" ref={input} value={draft} onChange={event => setDraft(event.target.value)} placeholder="Ask about Pine Store" autoComplete="off" />
      <button type="submit" aria-label="Send" disabled={!draft.trim()}><Send size={16} /></button>
    </form>
  </aside>
}
