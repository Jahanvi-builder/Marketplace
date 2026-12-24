// Prototype: explore whether merchants can find, evaluate and start the right offering.
// All catalogue details and activity are illustrative and held in memory.
import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, Check, CheckCircle2, ChevronDown, Clock3, CreditCard, Headphones, LayoutGrid, LockKeyhole, Megaphone, Mic, Package, Plus, Search, ShieldCheck, Sparkles, Star, Store, Truck, X } from 'lucide-react'
import { MessageScroller } from '@shadcn/react/message-scroller'
import guidePlus from '../../assets/figma/guide-components/plus.svg'
import guideArrow from '../../assets/figma/guide-components/arrow.svg'
import guideForward from '../../assets/figma/guide-components/forward.svg'
import discoverSend from '../../assets/figma/discover-page/f0ee1.svg'
import discoverPlus from '../../assets/figma/discover-page/2d1df.svg'
import discoverMic from '../../assets/figma/discover-page/334d8.svg'
import suggestionPayment from '../../assets/figma/discover-59ded.svg'
import suggestionArrow from '../../assets/figma/discover-fc8e4.svg'
import suggestionGrowth from '../../assets/figma/discover-ec55a.svg'
import suggestionChart from '../../assets/figma/discover-bfe75.svg'
import suggestionDelivery from '../../assets/figma/discover-a5d36.svg'
import suggestionStore from '../../assets/figma/discover-c9ac9.svg'
import suggestionInsights from '../../assets/figma/discover-dd3af.svg'
import suggestionOperations from '../../assets/figma/discover-f9d6e.svg'
import cardHoverArrow from '../../assets/figma/card-hover-arrow.svg'
import miniPosLogo from '../../assets/figma/discover-page/a9a78.png'
import googleAdsLogo from '../../assets/figma/discover-page/9c031.png'
import zohoBooksLogo from '../../assets/figma/discover-page/a13cd.png'
import shiprocketLogo from '../../assets/figma/discover-page/1779f.png'
import applePayLogo from '../../assets/figma/discover-page/61e87.png'
import a910Logo from '../../assets/figma/discover-page/8b852.png'
import metaAdsLogo from '../../assets/figma/discover-page/096de.png'
import intercomLogo from '../../assets/figma/discover-page/a1a50.png'
import chargebackLogo from '../../assets/figma/discover-page/chargeback-icon.svg'
import campaignLogo from '../../assets/figma/discover-page/campaign-icon.svg'
import guideHeaderMask from '../../assets/figma/guide-header/a4a85.svg'
import guideHeaderArt from '../../assets/figma/guide-header/6fac9.svg'
import guideHeaderOutline from '../../assets/figma/guide-header/46ce7.svg'
import { Spinner } from '../../components/ui/spinner'
import { Message } from '../../components/ui/message'
import PaymentDeviceDetail from './PaymentDeviceDetail'
import PartnerOfferingDetail from './PartnerOfferingDetail'
import ZohoBooksDetail from './ZohoBooksDetail'
import CampaignAgentDetail from './CampaignAgentDetail'
import GoogleAdsSetup from './GoogleAdsSetup'
import ChargebackDetail from './ChargebackDetail'
import ChargebackSetup from './ChargebackSetup'
import RecommendationFeedback from './RecommendationFeedback'
import { DeviceConfiguration } from './MyProducts'
import MyProductsOptionTwo from './MyProductsOptionTwo'
import LessIsMoreStore from './LessIsMoreStore'
import PartnerProductDetail from './PartnerProductDetail'
import { partnerProducts } from './partnerProducts'
import AgentWorkspace from '../agent-flows/AgentWorkspace'
import './marketplace.css'
import './discover.css'
import './listing-card.css'
import './guide.css'
import './guide-composer.css'
import './recommendation-widget.css'

import { goals, additionalCategories } from './MarketplaceLayouts'
import { StoreGuidePanel } from '../guide-kit/guide-panel'
import { storeScript } from '../guide-kit/store-guide-script'
import VisualStore, { sampleOffers, shareStoreCategory, sharedStoreCategories, visualObjectives } from './VisualStore'

const products = [
  { id:'smart-pos', title:'Pine Labs Mini Pro', provider:'Pine Labs', type:'Pine Labs device', goal:'payments', category:'Accept payments', desc:'Accept card, UPI and contactless payments with one smart device.', price:'From ₹120/month', setup:'Callback required', action:'Request callback', icon:CreditCard, tone:'blue', why:'For in-store businesses like yours', benefits:['Accept multiple payment methods','Get a device suited to your business','Get help with installation'], data:'No business data is shared when you request a callback.', steps:['Share your requirements','An advisor contacts you','Review your quote and arrange installation'] },
  { id:'google-ads', title:'Google Ads for business', provider:'Google', type:'Partner solution', goal:'growth', category:'Grow my business', desc:'Reach more customers with campaigns tailored to your business.', price:'Custom pricing', setup:'Partner setup', action:'Explore plans', icon:Megaphone, tone:'peach', why:'Popular for businesses looking to grow', benefits:['Reach customers searching for your business','Set a budget that works for you','See campaign performance in one place'], data:'Business details are shared with Google only after you review and consent.', steps:['Review your plan','Review data sharing','Continue to partner setup'] },
  { id:'zoho-books', title:'Zoho Books', provider:'Zoho', type:'Partner solution', goal:'operations', category:'Manage operations', desc:'Bring your invoices, expenses and business accounts together.', price:'Plans available', setup:'Partner setup', action:'Explore plans', icon:BarChart3, tone:'lavender', why:'Useful for managing day-to-day operations', benefits:['Create and track invoices','Organise expenses and accounts','Keep a clearer view of your finances'], data:'Business and sales details may be shared after your approval.', steps:['Review your plan','Review data sharing','Continue to partner setup'] },
  { id:'chargeback-agent', logo:chargebackLogo, title:'Chargeback Agent', provider:'Pine Labs', type:'Pine Labs agent', goal:'operations', category:'Manage operations', desc:'Manage payment disputes and prepare responses with supporting evidence.', price:'₹12 per chargeback', setup:'Activation', action:'Activate agent', icon:ShieldCheck, tone:'sage', why:'For businesses managing payment disputes', benefits:['Understand disputes instantly','Gather supporting evidence','Prepare dispute responses'], data:'Reads chargeback and transaction records with permission; responses require your approval.', steps:['Choose a plan','Review permissions','Activate the agent'] },
  { id:'shipping', title:'Shipping & delivery', provider:'Delivery partner', type:'Partner solution', goal:'delivery', category:'Deliver orders', desc:'Coordinate deliveries and keep track of your orders.', price:'Custom pricing', setup:'Partner setup', action:'Explore plans', icon:Package, tone:'mint', why:'For businesses sending orders to customers', benefits:['Arrange order deliveries','Track delivery progress','Manage fulfilment in one place'], data:'Order details are shared with the partner only with your consent.', steps:['Review your plan','Review data sharing','Continue to partner setup'] },
  { id:'campaign-agent', logo:campaignLogo, title:'Campaign Analyzer Agent', provider:'Pine Labs', type:'Pine Labs agent', goal:'growth', category:'Grow my business', desc:'Understand how your marketing campaigns are performing.', price:'Free', setup:'Activation', action:'Activate agent', icon:BarChart3, tone:'blue', why:'For merchants exploring marketing', benefits:['Review Meta campaign results','Compare with a previous period','See spend and lead insights'], data:'Reads account and campaign performance data from one Meta Ads account after approval. It cannot change campaigns.', steps:['Review capabilities','Review permissions','Activate and explore insights'] },
]
const discoverProducts = [
  { ...products[0], listingTitle:'Pine Labs Mini POS', logo:miniPosLogo },
  { ...products[1], listingTitle:'Google Ads for Business', logo:googleAdsLogo },
  { ...products[2], listingDesc:'Bring your invoices, expenses and business accounts together.', logo:zohoBooksLogo },
  { ...products[3], listingTitle:'Automate chargeback', logo:chargebackLogo },
  { ...products[5], listingTitle:'Campaign Analyser', logo:campaignLogo },
  { ...products[4], listingTitle:'Shiprocket', provider:'Shiprocket', logo:shiprocketLogo },
  { ...products[0], id:'apple-tap-to-pay', title:'Apple Tap to Pay', desc:'Apple Pay simplifies checkout, boosts conversion rates, and user adoption', logo:applePayLogo },
  { ...products[0], id:'a910-pos', title:'Pine Labs A910 POS', logo:a910Logo },
  { ...products[1], id:'meta-ads', title:'Meta Ads', provider:'Meta', logo:metaAdsLogo },
  { ...products[1], id:'intercom', title:'Intercom', provider:'Intercom', desc:'Understand how your marketing campaigns are performing.', logo:intercomLogo },
]
const iconSize = 19
function IconTile({product, small=false}) { const Icon=product.icon; return <span className={`mp-icon ${product.tone} ${small?'small':''}`}>{product.logo&&product.type?.includes('agent')?<img src={product.logo} alt="" style={{width:small?24:32,height:small?24:32}}/>:<Icon size={small?18:23} strokeWidth={1.7}/>}</span> }
function Pill({children, tone=''}) { return <span className={`mp-pill ${tone}`}>{children}</span> }
function Top() { return <header className="mp-header"><div><div className="mp-header-line"><h1>Store</h1></div></div></header> }
function ProductCard({p,onOpen,onCompare,compared}) { return <article className="mp-product-card"><div className="mp-product-top"><IconTile product={p}/><span className="mp-type">{p.type}</span></div><button className="mp-card-title" onClick={()=>onOpen(p)}>{p.title}<ArrowUpRight size={15}/></button><span className="mp-provider">by {p.provider}</span><p>{p.desc}</p><div className="mp-card-facts"><span>{p.price}</span><span>·</span><span>{p.setup}</span></div><div className="mp-card-actions"><button onClick={()=>onOpen(p)}>View details <ArrowRight size={15}/></button><button className={compared?'selected':''} onClick={()=>onCompare(p)} aria-pressed={compared}>{compared?'Added to compare':'Compare'}</button></div></article> }
const suggestions = [
  { label: 'Accept payments in store', goal: 'payments', icon: suggestionPayment },
  { label: 'Reach more customers', goal: 'growth', icon: suggestionGrowth },
  { label: 'Simplify my accounting', goal: 'operations', icon: suggestionChart },
  { label: 'Manage order delivery', goal: 'delivery', icon: suggestionDelivery },
  { label: 'Explore POS devices', goal: 'payments', icon: suggestionStore },
  { label: 'Explore POS devices', goal: 'payments', icon: suggestionStore },
  { label: 'Understand my sales', goal: 'operations', icon: suggestionInsights },
  { label: 'Improve my campaigns', goal: 'growth', icon: suggestionChart },
  { label: 'Save time on operations', goal: 'operations', icon: suggestionOperations },
]
export function CompactListing({p,onOpen,onCompare,compared,showCompare=true,compareDisabled=false}) {
  const Icon=p.icon
  // Illustrative values for the prototype, not actual merchant ratings or pricing.
  const exampleMeta = {
    'smart-pos': ['4.8', '126', 'Paid'],
    'google-ads': ['4.6', '84', 'Paid'],
    'zoho-books': ['4.7', '112', 'Paid'],
    'chargeback-agent': ['4.0', '12', 'Paid'],
    'shipping': ['4.5', '36', 'Paid'],
    'campaign-agent': ['4.6', '59', 'Free'],
    'apple-tap-to-pay': ['4.8', '126', 'Paid'],
    'a910-pos': ['4.8', '126', 'Paid'],
    'meta-ads': ['4.6', '84', 'Paid'],
    'intercom': ['4.6', '59', 'Paid'],
  }
  const [rating, reviews, pricing] = exampleMeta[p.id]
  return <article className="discover-listing">
    <button className={`discover-art ${p.tone} discover-art-${p.id}`} onClick={()=>onOpen(p)} aria-label={`View ${p.listingTitle||p.title}`}>{p.logo?<img src={p.logo} alt=""/>:<Icon size={28} strokeWidth={1.6}/>}</button>
    <div className="discover-listing-body"><div className="discover-listing-title"><button onClick={()=>onOpen(p)}>{p.listingTitle||p.title}</button></div>
      <p>{p.listingDesc||p.desc}</p>
      <div className="discover-card-meta"><div className="discover-listing-meta" aria-label={`Sample rating ${rating} out of 5, ${reviews} reviews, ${pricing}`}><span className="discover-star"><Star size={12} fill="#fe9a00" stroke="#fe9a00" aria-hidden="true" /></span><span>{rating} ({reviews})</span><i/><span>{pricing}</span></div>
      {p.provider==='Pine Labs'&&p.id!=='apple-tap-to-pay'&&<span className="discover-pine-tag">Built by Pine Labs</span>}</div>
    </div>
    <img className="discover-hover-arrow" src={cardHoverArrow} alt="" aria-hidden="true"/>
    {showCompare&&<button className="discover-compare" aria-disabled={compareDisabled} onClick={()=>onCompare(p)} aria-pressed={compared}><span className="discover-compare-indicator">{compared&&<Check size={11}/>}</span>{compared?'Added to compare':'Add to compare'}</button>}
  </article>
}
export function Discover({onOpen,compare,onCompare,onGuide,visual=false,separatePages=false,category,onCategoryChange,categoryNavigation}) {
  const [localGoal,setLocalGoal]=useState('all'),[query,setQuery]=useState(''),[filter,setFilter]=useState('all')
  const goal=category ?? localGoal
  const setGoal=onCategoryChange ?? setLocalGoal
  const selectedExtra=additionalCategories.find(category=>category.id===goal)
  const filtered=useMemo(()=>discoverProducts.filter(p=>(goal==='all'||p.goal===goal||selectedExtra?.productIds.includes(p.id))&&(filter==='all'||p.type===filter)),[goal,filter,selectedExtra])
  if (visual) return <VisualStore compare={compare} onCompare={onCompare} separatePages={separatePages} category={goal} products={discoverProducts} extraCategories={additionalCategories}
    categoryNavigation={categoryNavigation} onActiveCategory={onCategoryChange} onOpen={onOpen} onGuide={onGuide}/>
  const selecting=goal!=='all'||filter!=='all'
  const clear=()=>{setGoal('all');setFilter('all');setQuery('')}
  const renderList=list=><div className="discover-list-grid">{list.map(p=><CompactListing key={p.id} p={p} onOpen={onOpen} onCompare={onCompare} compared={compare.includes(p.id)} compareDisabled={!compare.includes(p.id)&&(compare.length>=3||!shareStoreCategory([...compare,p.id]))}/>)}</div>
  return <div className="mp-content discover-page">
    <section className="discover-assist">
      <div className="discover-assist-copy"><h2>How can we help your business?</h2></div>
      <form className="discover-search" onSubmit={e=>{e.preventDefault();if(query.trim())onGuide(query.trim())}}><label className="sr-only" htmlFor="guide-search">Search solutions</label><textarea id="guide-search" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();if(query.trim())onGuide(query.trim())}}} placeholder="What kind of a solution are you looking for?"/><div className="discover-composer-actions"><button type="button" className="discover-add" aria-label="Add attachment (not available)" disabled><img src={discoverPlus} alt=""/></button><div><button type="button" className="discover-mic" aria-label="Voice input (not available)" disabled><img src={discoverMic} alt=""/></button><button className="discover-send" type="submit" aria-label="Ask Guide" disabled={!query.trim()}><img src={discoverSend} alt=""/></button></div></div></form>
      <div className="discover-suggestions">{suggestions.map((s,i)=><Fragment key={`${s.label}-${i}`}>{i===5&&<span className="discover-row-break" aria-hidden="true"/>}<button onClick={()=>onGuide(`Suggest offerings that can help me ${s.label.toLowerCase()}.`,s.goal)}><img className="suggestion-icon" src={s.icon} alt=""/><span>{s.label}</span><img className="suggestion-arrow" src={suggestionArrow} alt=""/></button></Fragment>)}</div>
    </section>
    <div className="discover-toolbar"><div className="discover-category-tabs"><button className={goal==='all'?'active':''} onClick={()=>setGoal('all')}>All</button>{goals.map(g=><button key={g.id} className={goal===g.id?'active':''} onClick={()=>setGoal(g.id)}>{g.title}</button>)}<label className={`discover-other-category ${selectedExtra?'active':''}`}><span className="sr-only">Other categories</span><select value={selectedExtra?.id ?? ''} onChange={e=>setGoal(e.target.value||'all')}><option value="">Others</option>{additionalCategories.map(category=><option key={category.id} value={category.id}>{category.title}</option>)}</select><ChevronDown size={15} aria-hidden="true"/></label></div><label className="mp-select"><span className="sr-only">Filter by offering type</span><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All types</option><option>Pine Labs device</option><option>Partner solution</option><option>Pine Labs agent</option></select><ChevronDown size={15}/></label></div>
    {selecting ? <section className="discover-section"><div className="discover-heading"><div><h2>{goal==='all'?'All solutions':selectedExtra?.title||goals.find(g=>g.id===goal)?.title}</h2></div><button onClick={clear}>Clear filters <X size={14}/></button></div>{filtered.length?renderList(filtered):<div className="mp-empty"><Search size={22}/><h3>No solutions found</h3><p>Try a different search or clear your filters.</p><button onClick={clear}>Clear filters</button></div>}</section> : <>
      <section className="discover-section"><div className="discover-heading"><div><h2>Recommended for your business</h2></div></div>{renderList(discoverProducts.slice(0,4))}</section>
      <section className="discover-section"><div className="discover-heading"><div><h2>Featured solutions</h2></div></div>{renderList(discoverProducts.slice(4,6))}</section>
      <section className="discover-section discover-category"><div className="discover-heading"><div><h2>Accept payments</h2></div></div>{renderList(discoverProducts.slice(6,8))}</section>
      <section className="discover-section discover-category"><div className="discover-heading"><div><h2>Grow my business</h2></div></div>{renderList(discoverProducts.slice(8,10))}</section>
    </>}
  </div>
}
const guidePrompts = {
  payments: { question: 'How do you usually accept payments?', choices: ['At a physical store', 'On the go', 'Both'] },
  growth: { question: 'What would you like to improve first?', choices: ['Find new customers', 'Understand my campaigns', 'Both'] },
  operations: { question: 'What would help you most right now?', choices: ['Manage my accounts', 'Understand my sales', 'Both'] },
  delivery: { question: 'How do you fulfil orders today?', choices: ['From my store', 'I sell online', 'Both'] },
}
function inferGoal(text) {
  const value=text.toLowerCase()
  if (/pos|terminal|device|payment|card|upi|pay\b/.test(value)) return 'payments'
  if (/ads|advertis|campaign|customer|marketing|grow|sales growth/.test(value)) return 'growth'
  if (/ship|deliver|courier|fulfil|order/.test(value)) return 'delivery'
  if (/account|zoho|book|invoice|expense|insight|sales|report|operation/.test(value)) return 'operations'
  return null
}
export function Guide({request,onBack,onOpen}) {
  const initialGoal=request.goal || inferGoal(request.text)
  const [goal,setGoal]=useState(initialGoal),[answers,setAnswers]=useState([]),[draft,setDraft]=useState('')
  const [questionStage,setQuestionStage]=useState(0)
  const [responseState,setResponseState]=useState('thinking'),[visibleText,setVisibleText]=useState('')
  const [followUps,setFollowUps]=useState([]),[choosingGoal,setChoosingGoal]=useState(false)
  const choose=(answer)=>{
    const clean=answer.trim()
    if(!clean||responseState!=='ready'||questionStage>=2)return
    if(questionStage===0&&!goal){const matched=goals.find(g=>g.title===clean)?.id||inferGoal(clean);setGoal(matched||'other')}
    setAnswers(a=>[...a,clean]);setQuestionStage(s=>Math.min(s+1,2));setDraft('')
  }
  const firstQuestion=initialGoal?guidePrompts[initialGoal].question:'Which part of your business would you like to focus on?'
  const firstChoices=initialGoal?guidePrompts[initialGoal].choices:goals.map(g=>g.title)
  const secondQuestion=initialGoal?'What matters most when choosing a solution?':'What matters most to you in a solution?'
  const secondChoices=['Easy to get started','Keep costs predictable','See all options']
  const effectiveGoal=goal&&goal!=='other'?goal:inferGoal(answers[0]||'')
  let picks=effectiveGoal?products.filter(p=>p.goal===effectiveGoal):products.filter(p=>[p.title,p.desc,p.provider].join(' ').toLowerCase().includes(request.text.toLowerCase()))
  const preference=(answers[0]||'').toLowerCase()
  if(effectiveGoal==='growth'&&preference.includes('campaign')) picks=[...picks].sort((a,b)=>Number(b.id==='campaign-agent')-Number(a.id==='campaign-agent'))
  if(effectiveGoal==='operations'&&preference.includes('sales')) picks=[...picks].sort((a,b)=>Number(b.id==='chargeback-agent')-Number(a.id==='chargeback-agent'))
  if(effectiveGoal==='operations'&&preference.includes('account')) picks=[...picks].sort((a,b)=>Number(b.id==='zoho-books')-Number(a.id==='zoho-books'))
  if((answers[1]||'').toLowerCase().includes('easy')) picks=[...picks].sort((a,b)=>Number(b.type.includes('agent'))-Number(a.type.includes('agent')))
  const selectAnotherGoal=selected=>{
    setFollowUps(previous=>[...previous,{message:`Suggest offerings that can help me ${selected.title.toLowerCase()}.`,matches:discoverProducts.filter(p=>p.goal===selected.id)}])
    setChoosingGoal(false)
  }
  const sendMessage=()=>{
    const message=draft.trim()
    if(!message||responseState!=='ready')return
    if(questionStage<2){choose(message);return}
    const lower=message.toLowerCase()
    const direct=discoverProducts.filter(p=>[p.title,p.listingTitle,p.provider].filter(Boolean).some(name=>lower.includes(name.toLowerCase())))
    const followGoal=inferGoal(message)
    const matches=direct.length?direct:followGoal?discoverProducts.filter(p=>p.goal===followGoal):[]
    setFollowUps(previous=>[...previous,{message,matches}])
    setDraft('')
  }
  const responseText=questionStage===0?`Sure! To find a good fit for your business, let me ask you a couple of questions.\n\n${firstQuestion}`:questionStage===1?secondQuestion:picks.length?`Based on what you shared, here ${picks.length===1?'is a solution':'are a few solutions'} to explore${effectiveGoal?` for ${goals.find(g=>g.id===effectiveGoal)?.title.toLowerCase()}`:''}. ${answers[1]?`You said ${answers[1].toLowerCase()} matters to you.`:''}`:`I couldn’t find a close match in the sample catalogue for “${request.text}”. Try another business goal or explore all solutions.`
  useEffect(()=>{
    setResponseState('thinking');setVisibleText('')
    let interval
    const timeout=setTimeout(()=>{
      setResponseState('streaming')
      let length=0
      interval=setInterval(()=>{length=Math.min(length+3,responseText.length);setVisibleText(responseText.slice(0,length));if(length===responseText.length){clearInterval(interval);setResponseState('ready')}},18)
    },650)
    return ()=>{clearTimeout(timeout);clearInterval(interval)}
  },[questionStage,responseText])
  return <div className="guide-shell"><header className="guide-header"><div className="guide-breadcrumb"><button className="guide-back" onClick={onBack}><ArrowLeft size={16}/><span>Store</span></button><span className="guide-crumb">/</span><span className="guide-crumb">Guide</span></div><div className="guide-title"><span className="guide-brand-icon" aria-hidden="true"><span className="guide-brand-art" style={{maskImage:`url(${guideHeaderMask})`,WebkitMaskImage:`url(${guideHeaderMask})`}}><img src={guideHeaderArt} alt=""/></span><img className="guide-brand-outline" src={guideHeaderOutline} alt=""/></span><h1>Guide</h1></div></header>
    <MessageScroller.Provider autoScroll><MessageScroller.Root className="guide-scroller"><MessageScroller.Viewport className="guide-scroll" aria-label="Guide conversation"><MessageScroller.Content className="guide-conversation"><MessageScroller.Item messageId="request" scrollAnchor className="guide-turn guide-turn-user"><Message align="end" className="guide-message guide-user">{request.text}</Message></MessageScroller.Item>{questionStage>0&&<Message className="guide-message guide-assistant"><p>Sure! To find a good fit for your business, let me ask you a couple of questions.</p><p>{firstQuestion}</p></Message>}
      {answers[0]&&<MessageScroller.Item messageId="answer-1" scrollAnchor className="guide-turn guide-turn-user"><Message align="end" className="guide-message guide-user">{answers[0]}</Message></MessageScroller.Item>}
      {questionStage>1&&<Message className="guide-message guide-assistant"><p>{secondQuestion}</p></Message>}
      {answers[1]&&<MessageScroller.Item messageId="answer-2" scrollAnchor className="guide-turn guide-turn-user"><Message align="end" className="guide-message guide-user">{answers[1]}</Message></MessageScroller.Item>}
      {responseState==='thinking'?<div className="guide-thinking" role="status"><Spinner aria-hidden="true"/><span>Thinking...</span></div>:<Message className="guide-message guide-assistant guide-response" aria-live={responseState==='ready'?'polite':'off'}><p>{visibleText}{responseState==='streaming'&&<span className="guide-stream-cursor" aria-hidden="true"/>}</p></Message>}
      {questionStage===2&&responseState==='ready'&&<div className="guide-message guide-assistant guide-recommendations">{picks.length?<><div className="guide-discover-results">{picks.map(p=>{const listing=discoverProducts.find(item=>item.id===p.id)||p;return <CompactListing key={p.id} p={listing} onOpen={onOpen} showCompare={false}/>})}</div><RecommendationFeedback/></>:<button className="guide-browse" onClick={onBack}>Browse all solutions <ArrowRight size={15}/></button>}</div>}
      {followUps.map(({message,matches},index)=><Fragment key={index}><MessageScroller.Item messageId={`follow-up-${index}`} scrollAnchor className="guide-turn guide-turn-user"><Message align="end" className="guide-message guide-user">{message}</Message></MessageScroller.Item><Message className="guide-message guide-assistant"><p>{matches.length?'Here are some offerings you can explore for that.':'Could you tell me more about what you need? You can ask about payments, marketing, accounting, or delivery.'}</p>{matches.length>0&&<><div className="guide-discover-results">{matches.map(p=><CompactListing key={p.id} p={p} onOpen={onOpen} showCompare={false}/>)}</div><RecommendationFeedback/></>}</Message></Fragment>)}
      {questionStage===2&&responseState==='ready'&&<div className="guide-quick guide-goal-choices">{choosingGoal?goals.map(item=><button key={item.id} onClick={()=>selectAnotherGoal(item)}>{item.title} <img src={guideForward} alt=""/></button>):<button onClick={()=>setChoosingGoal(true)}>Select another business goal <img src={guideForward} alt=""/></button>}</div>}
      {questionStage<2&&responseState==='ready'&&<div className="guide-quick">{(questionStage===0?firstChoices:secondChoices).map(x=><button key={x} onClick={()=>choose(x)}>{x} <img src={guideForward} alt=""/></button>)}</div>}
    </MessageScroller.Content></MessageScroller.Viewport><MessageScroller.Button direction="end" className="guide-scroll-end" aria-label="Scroll to latest message"><ArrowDown size={16}/></MessageScroller.Button></MessageScroller.Root></MessageScroller.Provider>
    <form className="guide-composer" onSubmit={e=>{e.preventDefault();sendMessage()}}><label className="sr-only" htmlFor="guide-reply">Your message</label><textarea id="guide-reply" value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();sendMessage()}}} placeholder={questionStage<2?'Type your answer or choose an option above':'Ask a follow-up question'}/><div className="guide-composer-actions"><button type="button" className="guide-add" aria-label="Add attachment (not available)" disabled><img src={guidePlus} alt=""/></button><button className="guide-send" type="submit" aria-label="Send message" disabled={!draft.trim()||responseState!=='ready'}><img src={guideArrow} alt=""/></button></div></form>
  </div>
}
export function EnquiryRibbon({requestedAt,provider}) {
 const dialog=useRef(null),date=new Date(requestedAt)
 if(Number.isNaN(date.getTime()))return null
 const label=date.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'})
 return <><div className="enquiry-ribbon" role="status"><CheckCircle2 size={18}/><span>Your enquiry was raised on <strong>{label}</strong> · Provider: <strong>{provider}</strong></span><button type="button" className="enquiry-help-link" onClick={()=>dialog.current?.showModal()}>Need help?</button></div><dialog ref={dialog} className="enquiry-help-dialog" aria-labelledby="enquiry-help-title"><button type="button" className="enquiry-help-close" aria-label="Close" onClick={()=>dialog.current?.close()}><X size={18}/></button><h2 id="enquiry-help-title">Need help with your enquiry?</h2><p>For help with this enquiry, contact {provider} support.</p><button type="button" className="app-primary-action" onClick={()=>dialog.current?.close()}>Close</button></dialog></>
}
function Detail({product:p,onBack,onStart,onCompare,compared,onOpen,onGuide,onCallback,onViewRequests,openCallback,backLabel='Store'}) { if(p.partnerPage) return <PartnerProductDetail key={p.id+(openCallback?'-cb':'')} product={p} onBack={onBack} backLabel={backLabel} onGuide={onGuide} onCallback={onCallback} onViewRequests={onViewRequests} openCallback={openCallback}/>; if(p.id==='chargeback-agent') return <ChargebackDetail product={p} onBack={onBack} backLabel={backLabel} onStart={onStart} onGuide={onGuide}/>; if(p.id==='zoho-books') return <ZohoBooksDetail product={p} onBack={onBack} backLabel={backLabel} onGuide={onGuide} onCallback={onCallback} onViewRequests={onViewRequests} onOpen={onOpen} products={products}/>; if(p.id==='campaign-agent') return <CampaignAgentDetail product={p} onBack={onBack} backLabel={backLabel} onStart={onStart} onGuide={onGuide}/>; if(p.id==='smart-pos') return <PaymentDeviceDetail product={p} onCallback={onCallback} onViewRequests={onViewRequests} onBack={onBack} backLabel={backLabel} onStart={onStart} onCompare={onCompare} compared={compared} onOpen={onOpen} onGuide={onGuide} products={products}/>; if(p.id==='google-ads') return <PartnerOfferingDetail product={p} onCallback={onCallback} onViewRequests={onViewRequests} onBack={onBack} backLabel={backLabel} onStart={onStart} onCompare={onCompare} compared={compared} onOpen={onOpen} onGuide={onGuide} products={products}/>; return <div className="mp-detail"><button className="mp-back" onClick={onBack}><ArrowLeft size={16}/> Back to {backLabel}</button><div className="mp-detail-layout"><div><div className="mp-detail-intro"><IconTile product={p}/><div><span className="mp-eyebrow subtle">{p.type.toUpperCase()}</span><h1>{p.title}</h1><p>Provided by {p.provider}</p></div><Pill><BadgeCheck size={14}/> Listed on PineOne</Pill></div><h2 className="mp-detail-headline">{p.desc}</h2><p className="mp-detail-lead">Explore a solution designed to help you spend less time on the details and more time on your business.</p><div className="mp-detail-section"><h3>How this helps your business</h3><div className="mp-benefits">{p.benefits.map(x=><div key={x}><span><Check size={15}/></span>{x}</div>)}</div></div><div className="mp-detail-section"><div className="mp-detail-section-title"><div><span className="mp-eyebrow subtle">SIMPLE AND CLEAR</span><h3>What happens next</h3></div></div><div className="mp-steps">{p.steps.map((step,i)=><div key={step}><span>{i+1}</span><strong>{step}</strong>{i<2&&<ArrowRight size={15}/>}</div>)}</div></div><div className="mp-detail-section"><h3>Data and permissions</h3><div className="mp-privacy"><LockKeyhole size={19}/><div><strong>Your business data, in your control</strong><p>{p.data}</p></div></div></div></div><aside className="mp-decision"><span className="mp-eyebrow subtle">AT A GLANCE</span><h3>Ready to get started?</h3><p>Here’s what you need to know before you continue.</p><dl><div><dt>Pricing</dt><dd>{p.price}</dd></div><div><dt>How to start</dt><dd>{p.setup}</dd></div><div><dt>Provided by</dt><dd>{p.provider}</dd></div><div><dt>Support</dt><dd>Details to be confirmed</dd></div></dl><button className="mp-primary" onClick={()=>onStart(p)}>{p.action}<ArrowRight size={16}/></button><button className="mp-secondary" onClick={()=>onCompare(p)}>{compared?'Remove from comparison':'Add to compare'}</button><small><ShieldCheck size={15}/> Review the details before you commit</small></aside></div></div> }
function Flow({p,onBack,onComplete}) { const [step,setStep]=useState(0),[quantity,setQuantity]=useState(1),[name,setName]=useState('Krishnan'),[phone,setPhone]=useState(''),[consent,setConsent]=useState(false),[error,setError]=useState(''); const device=p.id==='smart-pos', agent=p.type.includes('agent')
 const submit=()=>{if(device&&(!name.trim()||!/^\d{10}$/.test(phone))){setError('Enter your name and a valid 10-digit mobile number.');return}if(!device&&!consent){setError('Please review and confirm before continuing.');return}setError('');onComplete(p,device?'Callback requested':agent?'Active':'Setup in progress', {quantity, phone})}
 return <div className="mp-flow"><button className="mp-back" onClick={onBack}><ArrowLeft size={16}/> Back to {p.title}</button><div className="mp-flow-wrap"><div className="mp-flow-main"><span className="mp-eyebrow subtle">{device?'REQUEST A CALLBACK':agent?'ACTIVATE AGENT':'PARTNER SETUP'}</span><h1>{device?'Tell us what you need':agent?'Review and activate':'Choose how to get started'}</h1><p className="mp-flow-sub">{device?'Share a few details and our team can help you find the right device.':agent?'You’re in control of what this agent can access and do.':'Review the offering and the next steps before continuing.'}</p><div className="mp-flow-card"><div className="mp-flow-product"><IconTile product={p} small/><div><strong>{p.title}</strong><span>Provided by {p.provider}</span></div></div>
 {device?<form onSubmit={e=>{e.preventDefault();submit()}}><div className="mp-fields"><label>Number of devices<input type="number" min="1" max="99" value={quantity} onChange={e=>setQuantity(e.target.value)} required/></label><label>Your name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Mobile number<input inputMode="numeric" value={phone} maxLength="10" onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="Enter 10-digit mobile number" required/></label></div><p className="mp-form-note">A Pine Labs advisor will contact you to understand your requirements. Pricing will be shared in your quote.</p>{error&&<p className="mp-error" role="alert">{error}</p>}<button className="mp-primary" type="submit">Request callback <ArrowRight size={16}/></button></form>:<><div className="mp-review"><div><span>{agent?'What this agent can do':'Plan and pricing'}</span><strong>{agent?p.benefits[0]:p.price}</strong><p>{agent?p.data:'Pricing and available plans will be confirmed during partner setup.'}</p></div><div><span>{agent?'Action control':'Next step'}</span><strong>{agent?'You stay in control':'Continue to partner setup'}</strong><p>{agent?'The agent provides insights; it will not take financial actions.':'You will be able to review any final charges before committing.'}</p></div></div><label className="mp-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>{agent?'I understand the agent’s capabilities and permissions.':'I understand that setup and final pricing will be confirmed by the partner.'}</span></label>{error&&<p className="mp-error" role="alert">{error}</p>}<button className="mp-primary" onClick={submit}>{agent?'Activate agent':'Continue to setup'} <ArrowRight size={16}/></button></>}
 </div><div className="mp-safe"><ShieldCheck size={17}/> This is a prototype. No information is sent and no purchase is made.</div></div><aside className="mp-flow-aside"><h3>What happens next</h3>{p.steps.map((x,i)=><div className="mp-flow-step" key={x}><span>{i+1}</span><p>{x}</p></div>)}<div className="mp-help"><Headphones size={19}/><strong>Need a hand?</strong><p>Support details will be available when this solution launches.</p></div></aside></div></div> }
function MyMarketplace({items,onOpen,onDiscover,onManage}) { const [filter,setFilter]=useState('All');const shown=items.filter(i=>filter==='All'||(filter==='Active'?i.status==='Active':i.status!=='Active')); return <div className="mp-content mp-my"><div className="mp-section-title"><div><span className="mp-eyebrow subtle">YOUR SOLUTIONS</span><h2>Everything in one place</h2><p>Track requests, continue setup and manage your active solutions.</p></div><button className="mp-outline" onClick={onDiscover}>Explore solutions <ArrowRight size={15}/></button></div><div className="mp-summary">{[['All solutions',items.length],['In progress',items.filter(x=>x.status!=='Active').length],['Active',items.filter(x=>x.status==='Active').length]].map(([label,n])=><div key={label}><span>{label}</span><strong>{n}</strong></div>)}</div><div className="mp-my-head"><div><h3>Your Store activity</h3><p>All your requests and solutions, together.</p></div><div className="mp-filters">{['All','In progress','Active'].map(x=><button key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div></div>{shown.length?<div className="mp-my-list">{shown.map(item=><div className="mp-my-item" key={item.id}><IconTile product={item} small/><div className="mp-my-copy"><strong>{item.title}</strong><span>by {item.provider} · {item.type}</span></div><div className="mp-my-status"><Pill tone={item.status==='Active'?'green':'amber'}>{item.status}</Pill><small>{item.status==='Callback requested'?'Awaiting advisor callback':item.status==='Active'?'Ready to use':'Next: complete partner setup'}</small></div><button onClick={()=>onManage(item)}>View status <ArrowRight size={15}/></button></div>)}</div>:<div className="mp-empty"><Package size={22}/><h3>Nothing here yet</h3><p>Your requests and active solutions will appear here.</p><button onClick={onDiscover}>Explore solutions</button></div>}</div> }
function Status({item,onBack,onDiscover,onRemove}) { const [confirm,setConfirm]=useState(false); return <div className="mp-flow"><button className="mp-back" onClick={onBack}><ArrowLeft size={16}/> Back to My products</button><div className="mp-status-layout"><div className="mp-status-main"><div className="mp-detail-intro"><IconTile product={item}/><div><span className="mp-eyebrow subtle">{item.type.toUpperCase()}</span><h1>{item.title}</h1><p>Provided by {item.provider}</p></div><Pill tone={item.status==='Active'?'green':'amber'}>{item.status}</Pill></div><div className="mp-detail-section"><h3>{item.status==='Active'?'Your solution is ready':'Your progress'}</h3><p className="mp-detail-lead">{item.status==='Callback requested'?'Your interest has been recorded in this demo. An advisor callback is the next step.':item.status==='Active'?'Your agent is active in this prototype. Try your first daily summary.':'Your setup is in progress. Partner handoff and pricing are not connected in this demo.'}</p><div className="mp-timeline"><div><Check size={14}/><span>{item.status==='Callback requested'?'Request received':'Details reviewed'}</span></div><div><Clock3 size={14}/><span>{item.status==='Callback requested'?'Advisor callback pending':item.status==='Active'?(item.id==='chargeback-agent'?'Ready to connect your tools':'Ready for first use'):'Partner setup pending'}</span></div></div>{item.status==='Active'&&<div className="mp-insight"><Sparkles size={18}/><div><strong>{item.id==='chargeback-agent'?'Connect your tools':'Your first insight'}</strong><p>{item.id==='chargeback-agent'?'Connect your payment, accounting and delivery tools to gather evidence.':'Your daily summary will appear here once business data is connected.'}</p></div></div>}</div><div className="mp-detail-section"><h3>Data and permissions</h3><p className="mp-detail-lead">{item.data}</p>{item.status==='Active'&&(!confirm?<button className="mp-outline" onClick={()=>setConfirm(true)}>Deactivate agent</button>:<div className="mp-confirm"><p>Deactivate this agent? Its summaries will no longer be available in this prototype.</p><button className="mp-outline" onClick={()=>setConfirm(false)}>Keep active</button><button className="mp-primary" onClick={()=>onRemove(item.id)}>Confirm deactivation</button></div>)}</div></div><aside className="mp-decision"><h3>Need help?</h3><p>Support ownership and contact details will be confirmed for each offering.</p><button className="mp-secondary" onClick={()=>onDiscover()}>Explore more solutions</button><small><ShieldCheck size={15}/> Sample prototype activity</small></aside></div></div> }
const comparisonCriteria = {
  payments: ['Payment methods and channels', 'Hardware and connectivity', 'Settlement and refunds', 'Processing fees'],
  growth: ['Reach and audience targeting', 'Campaign and loyalty tools', 'Campaign measurement', 'Ad spend and budget controls'],
  insights: ['Data sources and integrations', 'Reports and metrics', 'Refresh frequency', 'Exports and sharing'],
  operations: ['Expense capture and categorization', 'Approvals and spend controls', 'Supplier payments', 'Accounting integrations'],
  delivery: ['Order channels and integrations', 'Carrier coverage and tracking', 'Returns and exchanges', 'Shipping and return fees'],
  accounting: ['Invoicing and reconciliation', 'Tax and GST reporting', 'Bank feeds and integrations', 'Exports and accountant access'],
  'risk-management': ['Alerts and detection coverage', 'Dispute and evidence workflows', 'Review and approval controls', 'Audit trail and data access'],
  marketing: ['Supported channels and accounts', 'Campaign creation and targeting', 'Reporting and attribution', 'Ad spend and budget controls'],
  'customer-support': ['Supported channels', 'Inbox and assignment', 'Self-service and automation', 'Reporting and service levels'],
}

const knownComparisonDetails = {
  'smart-pos': { 'Payment methods and channels': 'In-store card, UPI and contactless payments' },
  'a910-pos': { 'Payment methods and channels': 'In-store card, UPI and contactless payments' },
  'online-checkout': { 'Payment methods and channels': 'Online checkout' },
  'payment-links': { 'Payment methods and channels': 'Shareable payment links' },
  'campaign-agent': { 'Data sources and integrations': 'One Meta Ads account', 'Reports and metrics': 'Campaign spend, leads and cost per lead', 'Reporting and attribution': 'Campaign spend, leads and cost per lead' },
  'zoho-books': { 'Invoicing and reconciliation': 'Create and track invoices', 'Expense capture and categorization': 'Track business expenses' },
  shipping: { 'Carrier coverage and tracking': 'Track delivery progress' },
  'chargeback-agent': { 'Dispute and evidence workflows': 'Gather supporting evidence and prepare dispute responses', 'Review and approval controls': 'Merchant approval before sending a response' },
  intercom: { 'Supported channels': 'Chat, email, voice and social', 'Self-service and automation': 'AI agent for customer questions' },
}

const comparisonCatalog = new Map([...discoverProducts, ...sampleOffers].map(product => [product.id, product]))

function CompareBar({ ids, onClear, onCompare }) {
  return <div className="mp-compare-bar pine-compare-floater">
    <ul className="pine-compare-thumbnails" aria-label="Selected products">
      {ids.map(id => {
        const product = comparisonCatalog.get(id)
        return <li key={id} title={product.listingTitle || product.title}>
          {product.logo ? <img src={product.logo} alt={product.listingTitle || product.title} />
            : <span role="img" aria-label={product.title}><IconTile product={product} small /></span>}
        </li>
      })}
    </ul>
    <div className="pine-compare-summary"><strong>{ids.length} of 3 selected</strong><span>Compare products from the same category.</span></div>
    <button type="button" onClick={onClear}>Clear</button>
    <button type="button" className="mp-primary" onClick={onCompare}>Compare solutions <ArrowRight size={15} /></button>
  </div>
}

function Compare({ ids, category, onBack, onOpen, onRemove }) {
  const selected = ids.map(id => comparisonCatalog.get(id)).filter(Boolean)
  const eligible = sharedStoreCategories(ids)
  const sharedCategory = eligible.includes(category) ? category : eligible[0]
  const categoryTitle = [...visualObjectives, ...additionalCategories].find(item => item.id === sharedCategory)?.title
  const attributes = [
    ['What it does', product => product.listingDesc || product.desc],
    ...(comparisonCriteria[sharedCategory] || []).map(label => [
      label, product => knownComparisonDetails[product.id]?.[label] || 'To be confirmed',
    ]),
    ['Provider', product => product.provider || 'Sample offering'],
    ['Pricing', product => product.price || 'To be confirmed'],
    ['Setup and requirements', product => product.setup || 'To be confirmed'],
    ['Time to go live', () => 'To be confirmed'],
    ['Support channels and hours', () => 'To be confirmed'],
    ['Active merchants', () => 'Not available'],
  ]

  return <section className="mp-detail pine-compare" aria-labelledby="pine-compare-title">
    <button className="mp-back" onClick={onBack}><ArrowLeft size={16} /> Back to Store</button>
    <h1 id="pine-compare-title">Compare solutions</h1>
    {selected.length > 0 && categoryTitle && <p>{categoryTitle}</p>}
    {selected.length ? <div className="pine-compare-scroll" role="region" aria-label="Product comparison" tabIndex={0}>
      <table className="pine-compare-table">
        <thead><tr>
          <th scope="col">Product</th>
          {selected.map(product => {
            const title = product.listingTitle || product.title
            return <th scope="col" key={product.id}>
              <div className="pine-compare-product">
                <button type="button" className="pine-compare-remove" aria-label={`Remove ${title}`} onClick={() => onRemove(product)}><X size={17} /></button>
                <div className="pine-compare-art">{product.logo ? <img src={product.logo} alt="" /> : <IconTile product={product} />}</div>
                <h2>{title}</h2>
                {!product.sampleOffer && <button className="mp-secondary" onClick={() => onOpen(product)}>View details <ArrowRight size={15} /></button>}
              </div>
            </th>
          })}
        </tr></thead>
        <tbody>{attributes.map(([label, value]) => <tr key={label}>
          <th scope="row">{label}</th>
          {selected.map(product => <td key={product.id}>{value(product)}</td>)}
        </tr>)}</tbody>
      </table>
    </div> : <div className="mp-empty"><h2>No solutions selected</h2><p>Add solutions from the Store to compare them.</p></div>}
  </section>
}

// What the merchant started or activated survives leaving the Store (Home, My products and back) for the session.
const keep={}
const readKeep=k=>{try{const v=JSON.parse(sessionStorage.getItem('pine-store-'+k));return v&&typeof v==='object'?v:{}}catch{return {}}}
const writeKeep=(k,v)=>{try{sessionStorage.setItem('pine-store-'+k,JSON.stringify(v))}catch{}}
export default function MarketplacePrototype({section='Marketplace',onSectionChange=()=>{},visual=false,lessIsMore=false,storeLanding='banner',separatePages=false,category,onCategoryChange,categoryNavigation}) { const [view,setView]=useState(section==='My products'?'my':'discover'),[product,setProduct]=useState(null),[items,setItems]=useState(()=>keep.items||[products[3],products[5],products[2],products[0]].map(item=>({...item,status:'Active',sample:true}))),[requests,setRequests]=useState([]),[enquiryHistory,setEnquiryHistory]=useState(()=>{try{const saved=JSON.parse(localStorage.getItem('pine-store-enquiry-history')||'{}');return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{}}catch{return {}}}),[compare,setCompare]=useState([]),[compareToast,setCompareToast]=useState(null),[notice,setNotice]=useState(''),[guideRequest,setGuideRequest]=useState(null),[detailOrigin,setDetailOrigin]=useState('discover'),[openCallback,setOpenCallback]=useState(false),[focusStarts,setFocusStarts]=useState(()=>keep.focusStarts||readKeep('focusStarts')),[startedAt,setStartedAt]=useState(()=>keep.startedAt||readKeep('startedAt')),[storeGuide,setStoreGuide]=useState({open:false,key:0,ctx:null});const focus=lessIsMore&&storeLanding==='focus';const addItem=(p,status,extra)=>{if(focus&&status!=='Active'){setFocusStarts(a=>({...a,[p.id]:status==='Callback requested'?'Requested':'Setup started'}));setStartedAt(a=>({...a,[p.id]:new Date().toISOString()}));return}setItems(a=>[...a.filter(x=>x.id!==p.id),{...p,status,...extra}])},[lessIsMoreOrigin,setLessIsMoreOrigin]=useState('Pine Store'); useEffect(()=>{setView(section==='My products'?'my':'discover')},[section,categoryNavigation]);useEffect(()=>{try{localStorage.setItem('pine-store-enquiry-history',JSON.stringify(enquiryHistory))}catch{}},[enquiryHistory]);useEffect(()=>{keep.items=items;keep.focusStarts=focusStarts;keep.startedAt=startedAt;writeKeep('focusStarts',focusStarts);writeKeep('startedAt',startedAt)},[items,focusStarts,startedAt]);useEffect(()=>{const openGuide=()=>{if(lessIsMore&&storeLanding==='focus'){const onStore=document.querySelector('.psk-focus-store')?.offsetParent;setStoreGuide(g=>({open:true,key:g.key+1,ctx:onStore?window.__pineStoreGuideContext?.()||null:null}));return}setGuideRequest({text:'Help me grow my restaurant'});setView('guide');document.querySelector('.main-panel')?.scrollTo(0,0)};window.addEventListener('guide:open',openGuide);return()=>window.removeEventListener('guide:open',openGuide)},[]);const navigate=v=>{setView(v);if(v==='discover')onSectionChange('Marketplace');if(v==='my')onSectionChange('My products');document.querySelector('.main-panel')?.scrollTo(0,0)};
useEffect(() => {
  if (!compareToast) return
  const timer = window.setTimeout(() => setCompareToast(null), 4200)
  return () => window.clearTimeout(timer)
}, [compareToast])
const toggle = product => {
  if (!compare.includes(product.id)) {
    if (!shareStoreCategory([...compare, product.id])) {
      setCompareToast({ text: 'You can only compare products from the same category.' })
      return
    }
    if (compare.length >= 3) {
      setCompareToast({ text: 'You can compare up to three products. Remove one to add another.' })
      return
    }
  }
  setCompare(current => current.includes(product.id) ? current.filter(id => id !== product.id)
    : current.length < 3 && shareStoreCategory([...current, product.id]) ? [...current, product.id] : current)
}
;
// Focus cards: what the merchant has started, from what we can actually see. A request or setup with nothing
// live after 14 days counts as stale: it leaves the store and the challenge is open again.
const STALE_DAYS=14
const focusStatuses=()=>{const fresh=id=>{const at=enquiryHistory[id]||startedAt[id];return !at||Date.now()-new Date(at)<STALE_DAYS*864e5}
  const base={...Object.fromEntries(Object.keys(enquiryHistory).map(id=>[id,'Requested'])),...focusStarts}
  const pending=Object.fromEntries(Object.entries(base).filter(([id])=>fresh(id)))
  return {...pending,...Object.fromEntries(items.filter(item=>!item.sample).map(item=>[item.id,item.status==='Active'?'Live':item.status==='Callback requested'?'Requested':'Setup started']))}}
const focusRequests=()=>Object.entries(focusStatuses()).filter(([,status])=>status!=='Live').map(([key,status])=>({key,status,at:enquiryHistory[key]||startedAt[key]||new Date().toISOString()})).sort((a,b)=>new Date(b.at)-new Date(a.at))
;const open=p=>{setOpenCallback(false);setDetailOrigin(view==='guide'?'guide':view==='compare'?'compare':'discover');setProduct(p);navigate('detail')};const complete=(p,status,extra)=>{addItem(p,status,extra);setNotice(status==='Callback requested'?'Callback request received':status==='Active'?'Your agent is active':'Setup started');navigate('success')};return <div className={`mp-shell${visual ? ' mp-shell--visual' : ''}`}>{focus&&<StoreGuidePanel open={storeGuide.open} launchKey={storeGuide.key} onClose={()=>setStoreGuide(g=>({...g,open:false}))} script={storeScript(storeGuide.ctx,focusRequests().map(r=>({name:(partnerProducts[r.key]||discoverProducts.find(x=>x.id===r.key))?.title||r.key,status:r.status,at:r.at})))} onAction={a=>{if(!a.to)return false;window.dispatchEvent(new CustomEvent('store:guide-go',{detail:{to:a.to,id:a.id}}));if(window.innerWidth<1024)setStoreGuide(g=>({...g,open:false}));return true}}/>}{view==='discover'&&!visual&&!lessIsMore&&<Top/>}{view==='discover'&&!lessIsMore&&<Discover visual={visual} separatePages={separatePages} category={category} categoryNavigation={categoryNavigation} onCategoryChange={onCategoryChange} onOpen={open} compare={compare} onCompare={toggle} onGuide={(text,goal)=>{setGuideRequest({text,goal});navigate('guide')}}/ >}{lessIsMore && section === 'Marketplace' && <div hidden={view !== 'discover'} style={{ minHeight: 'inherit' }}>
  <LessIsMoreStore
    onOpenProduct={(id, from) => {
      const match = discoverProducts.find(item => item.id === id) || partnerProducts[id]
      setLessIsMoreOrigin(from === 'plan' ? 'Growth plan' : from === 'compare' ? 'Comparison' : 'Pine Store')
      if (match) open(match)
    }}
    onGuide={text => {
      // Focus cards: Guide opens as PineOne's own Guide panel, beside the page.
      if (focus) { setStoreGuide(g => ({ open: true, key: g.key + 1, ctx: text && typeof text === 'object' ? text : null })); return }
      setGuideRequest({ text })
      navigate('guide')
    }}
    // Focus cards: the quick look's main button goes straight into the product's existing flow
    // (partner callback form, Google Ads setup, agent activation), the same ones the full page uses.
    onStartProduct={id => {
      const match = discoverProducts.find(item => item.id === id) || partnerProducts[id]
      if (!match) return
      setLessIsMoreOrigin('Growth plan')
      setDetailOrigin('discover')
      setProduct(match)
      if (match.partnerPage) { setOpenCallback(true); navigate('detail') } else { setOpenCallback(false); navigate('flow') }
    }}
    statuses={focusStatuses()}
    requests={focusRequests()}
    lookupProduct={id => discoverProducts.find(item => item.id === id) || partnerProducts[id]}
    startedIds={Object.keys(enquiryHistory)}
    key={storeLanding}
    landing={storeLanding}
  />
</div>}{guideRequest&&<div style={{display:view==='guide'?'block':'none'}}><Guide key={guideRequest.text} request={guideRequest} onBack={()=>navigate('discover')} onOpen={open}/></div>}{view==='detail'&&product&&<>{enquiryHistory[product.id]&&<EnquiryRibbon requestedAt={enquiryHistory[product.id]} provider={product.provider}/>}<Detail product={product} openCallback={openCallback} onCallback={details=>{const requestedAt=new Date().toISOString();setEnquiryHistory(history=>({...history,[product.id]:requestedAt}));if(!focus)setRequests(a=>[{...product,...details,requestId:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`,requestedAt,contactedAt:null,requestStatus:'Callback requested'},...a])}} onViewRequests={()=>navigate('discover')} onOpen={open} onGuide={()=>{setGuideRequest({text:`Tell me about ${product.title}`,goal:product.goal});navigate('guide')}} onBack={()=>navigate(detailOrigin)} backLabel={detailOrigin==='guide'?'Guide':detailOrigin==='compare'?'comparison':lessIsMore?lessIsMoreOrigin:'Store'} onStart={()=>navigate('flow')} onCompare={toggle} compared={compare.includes(product.id)}/ ></>}{view==='flow'&&product&&(product.id==='chargeback-agent'?<ChargebackSetup key={product.id} product={product} onBack={()=>navigate('detail')} onGuide={()=>{setGuideRequest({text:`Tell me about ${product.title}`,goal:product.goal});navigate('guide')}} onActivate={(p,extra)=>setItems(a=>[...a.filter(x=>x.id!==p.id),{...p,status:'Active',...extra}])} onFinish={()=>navigate('agent-workspace')}/>:product.id==='google-ads'?<GoogleAdsSetup key={product.id} product={product} onBack={()=>navigate('detail')} onGuide={()=>{setGuideRequest({text:`Tell me about ${product.title}`,goal:product.goal});navigate('guide')}} onFinish={(p,status,extra)=>{addItem(p,status,extra);navigate(focus&&status!=='Active'?'discover':'my')}}/>:<Flow key={product.id} p={product} onBack={()=>navigate('detail')} onComplete={complete}/>)}{view==='my'&&(()=>{const props={items,requests,onDiscover:()=>navigate('discover'),onOpen:x=>{setProduct(x);navigate(x.type?.includes('agent')?'agent-workspace':x.type==='Pine Labs device'?'device-configuration':'status')},onConfirm:request=>{setRequests(a=>a.map(x=>x.requestId===request.requestId?{...x,requestStatus:'Purchase confirmed'}:x));setItems(a=>[...a.filter(x=>x.id!==request.id),{...request,status:request.type==='Pine Labs device'?'Installation pending':'Activation pending',sample:false}])}};return <MyProductsOptionTwo {...props}/>})()}{view==='agent-workspace'&&product&&<AgentWorkspace key={product.id} item={product} onBack={()=>navigate('my')} onUninstall={id=>{setItems(a=>a.filter(x=>x.id!==id));navigate('my')}}/ >}{view==='device-configuration'&&product&&<DeviceConfiguration item={product} onBack={()=>navigate('my')}/ >}{view==='status'&&product&&<Status item={product} onBack={()=>navigate('my')} onDiscover={()=>navigate('discover')} onRemove={id=>{setItems(a=>a.filter(x=>x.id!==id));navigate('my')}}/>}{view==='compare'&&<Compare ids={compare} category={category} onBack={()=>navigate('discover')} onOpen={open} onRemove={toggle}/ >}{view==='success'&&<div className="mp-success"><div className="mp-success-icon"><CheckCircle2 size={30}/></div><span className="mp-eyebrow subtle">ALL SET</span><h1>{notice}</h1><p>{focus&&!product?.type.includes('agent')?'Your plan shows this tool as started. The partner takes you through the rest of setup.':product?.type.includes('device')?'Your request is saved in this demo. You can follow the next steps in My products.':product?.type.includes('agent')?'You can now view your agent and its permissions in My products.':'Your setup is recorded in this demo. Continue from My products.'}</p><div>{focus&&!product?.type.includes('agent')?<button className="mp-primary" onClick={()=>navigate('discover')}>Back to your plan <ArrowRight size={16}/></button>:<><button className="mp-primary" onClick={()=>navigate('my')}>Go to My products <ArrowRight size={16}/></button><button className="mp-secondary" onClick={()=>navigate('discover')}>{focus?'Back to your plan':'Explore more solutions'}</button></>}</div><small>No information was sent. This is sample activity for the prototype.</small></div>}{compare.length > 0 && ['discover','detail'].includes(view) &&
  <CompareBar ids={compare} onClear={() => setCompare([])} onCompare={() => navigate('compare')} />}
<div role="status" className={compareToast ? 'pine-compare-toast' : 'sr-only'}>{compareToast?.text}</div></div> }
