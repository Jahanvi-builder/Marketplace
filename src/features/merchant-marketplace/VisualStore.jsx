import { useLayoutEffect, useRef, useState } from 'react'
import { BarChart3, Check, ClipboardList, CreditCard, Headphones, Megaphone, ShieldCheck, Wallet } from 'lucide-react'
import './visual-store.css'

const assetUrls = import.meta.glob('../../assets/figma/visual-store/*', {
  eager: true, query: '?url', import: 'default',
})

export function StoreAsset({ name, alt = '', ...props }) {
  return <img src={assetUrls[`../../assets/figma/visual-store/${name}`]} alt={alt} {...props} />
}

export const visualObjectives = [
  { id: 'payments', title: 'Accept payments', icon: 'f2a9f.svg' },
  { id: 'growth', title: 'Get more customers', icon: 'd7d18.svg' },
  { id: 'insights', title: 'Get business insights', icon: '7ff6c.svg' },
  { id: 'operations', title: 'Manage business expenses', icon: '9db69.svg' },
  { id: 'delivery', title: 'Manage orders', icon: '0b8a7.svg' },
]

const recommendations = ['smart-pos', 'campaign-agent', 'shipping', 'apple-tap-to-pay', 'a910-pos', 'meta-ads', 'intercom', 'zoho-books', 'google-ads']
const listingImages = {
  'smart-pos': 'a9a78.png', 'campaign-agent': '8290d.svg', shipping: '1779f.png',
  'apple-tap-to-pay': '61e87.png', 'a910-pos': '8b852.png', 'meta-ads': '096de.png', intercom: 'a1a50.png',
}
function GrowthPlanBanner({ onStart }) {
  return <section className="visual-growth-plan" aria-labelledby="visual-growth-plan-title">
    <div className="visual-growth-art">
      <div className="visual-growth-illustration">
        <StoreAsset name="78998.png" />
      </div>
      <span className="visual-growth-badge visual-growth-badge--ai">
        <StoreAsset name="ea8ee.png" />Powered by Ai
      </span>
      <span className="visual-growth-badge visual-growth-badge--merchants">
        <StoreAsset name="81426.svg" />Used by 12,000 restaurant owners
      </span>
    </div>
    <div className="visual-growth-copy">
      <div>
        <h2 id="visual-growth-plan-title">Build a <span>growth plan for your business</span></h2>
        <p>Grow your current monthly sales of ₹25,000 by 15% in the next 3 months</p>
      </div>
      <div className="visual-growth-actions">
        <button className="visual-growth-cta" onClick={onStart}>
          Let’s get started <StoreAsset name="44a30.svg" />
        </button>
        <small>*Terms and conditions applied</small>
      </div>
    </div>
  </section>
}

const categoryProducts = {
  payments: ['smart-pos', 'a910-pos', 'apple-tap-to-pay', 'online-checkout'],
  growth: ['google-ads', 'meta-ads', 'loyalty'],
  insights: ['campaign-agent', 'sales-dashboard', 'product-performance'],
  operations: ['zoho-books', 'expense-tracker', 'supplier-payments'],
  delivery: ['shipping', 'order-tracker', 'returns-desk'],
  accounting: ['zoho-books', 'cash-flow', 'reconciliation'],
  'risk-management': ['chargeback-agent', 'transaction-alerts', 'risk-review'],
  'customer-support': ['intercom', 'shared-inbox', 'self-service'],
}

const extraPageOffers = {
  payments: [['payment-links', 'Payment links', 'Share a payment link with a customer to collect an order payment.', CreditCard]],
  growth: [
    ['referral-rewards', 'Referral rewards', 'Organize customer referrals and track rewards.', Megaphone],
    ['local-campaigns', 'Local campaigns', 'Plan promotions for customers near your store.', Megaphone],
  ],
  insights: [
    ['location-insights', 'Location insights', 'Compare sales trends across your business locations.', BarChart3],
    ['customer-insights', 'Customer insights', 'Explore repeat purchases and customer spending patterns.', BarChart3],
  ],
  operations: [
    ['spend-budgets', 'Spending budgets', 'Set category budgets and review expenses against them.', Wallet],
    ['expense-approvals', 'Expense approvals', 'Review staff expenses and supporting receipts.', ClipboardList],
  ],
  delivery: [
    ['pickup-scheduler', 'Pickup scheduler', 'Organize courier pickups and handover time slots.', ClipboardList],
    ['delivery-notifications', 'Delivery notifications', 'Share order status updates with customers.', ClipboardList],
  ],
  accounting: [
    ['invoice-manager', 'Invoice manager', 'Track open invoices and upcoming due dates.', ClipboardList],
    ['bookkeeping-export', 'Bookkeeping export', 'Prepare transaction records for your accountant.', ClipboardList],
  ],
  'risk-management': [
    ['dispute-monitor', 'Dispute monitor', 'Keep track of open disputes and response deadlines.', ShieldCheck],
    ['refund-review', 'Refund review', 'Review unusual refund requests before processing them.', ShieldCheck],
  ],
  marketing: [
    ['campaign-planner', 'Campaign planner', 'Organize campaigns, audiences and launch dates.', Megaphone],
    ['promotion-builder', 'Promotion builder', 'Plan offers for seasonal and repeat shoppers.', Megaphone],
  ],
  'customer-support': [
    ['support-templates', 'Support templates', 'Create reusable replies for common customer questions.', Headphones],
    ['support-insights', 'Support insights', 'Review response times and recurring customer issues.', BarChart3],
  ],
}

export function sharedStoreCategories(productIds) {
  return Object.entries(categoryProducts).filter(([category, ids]) => {
    const members = [...ids, ...extraPageOffers[category].map(([id]) => id)]
    return productIds.every(id => members.includes(id))
  }).map(([category]) => category)
}

export function shareStoreCategory(productIds) {
  return sharedStoreCategories(productIds).length > 0
}

export const sampleOffers = [
  ['online-checkout', 'Online checkout', 'Collect online payments through a checkout page for your store.', CreditCard],
  ['loyalty', 'Customer loyalty', 'Set up rewards and track repeat visits from your customers.', Megaphone],
  ['sales-dashboard', 'Sales dashboard', 'Review sales trends across locations and payment channels.', BarChart3],
  ['product-performance', 'Product performance', 'See which products drive sales and which are gaining demand.', BarChart3],
  ['expense-tracker', 'Expense tracker', 'Capture receipts and organize business spending by category.', Wallet],
  ['supplier-payments', 'Supplier payments', 'Track supplier bills and see which payments are due.', Wallet],
  ['order-tracker', 'Order tracker', 'Follow open orders from confirmation through fulfilment.', ClipboardList],
  ['returns-desk', 'Returns desk', 'Keep return requests, exchanges and refund status in one place.', ClipboardList],
  ['cash-flow', 'Cash flow planner', 'Compare money coming in and going out to plan for upcoming bills.', Wallet],
  ['reconciliation', 'Settlement reconciliation', 'Match settlements to transactions and flag unmatched entries.', Wallet],
  ['transaction-alerts', 'Transaction alerts', 'Review unusual transaction activity in a single queue.', ShieldCheck],
  ['risk-review', 'Payment risk review', 'Organize flagged payments and supporting information for review.', ShieldCheck],
  ['shared-inbox', 'Shared support inbox', 'Assign customer conversations and keep track of replies.', Headphones],
  ['self-service', 'Customer help centre', 'Publish answers to common questions about orders and returns.', Headphones],
  ...Object.values(extraPageOffers).flat(),
].map(([id, title, desc, icon]) => ({ id, title, desc, icon, sampleOffer: true }))

const topFree = ['smart-pos', 'campaign-agent', 'shipping', 'intercom']
const guidePrompt = 'Help me find tools for my business'

function ListingArt({ product }) {
  const image = listingImages[product.id]
  const Icon = product.icon
  return <span className={`visual-listing-art visual-listing-art--${product.id}`}>
    {product.id === 'meta-ads'
      ? <span className="visual-meta-crop"><StoreAsset name={image} /></span>
      : image ? <StoreAsset name={image} /> : product.logo ? <img src={product.logo} alt="" />
        : <Icon size={32} strokeWidth={1.5} aria-hidden="true" />}
  </span>
}

function ListingGrid({ products, onOpen, compare, onCompare, featured = false }) {
  return <div className={`visual-recommendation-grid${featured ? ' visual-top-free-grid' : ''}`}>
    {products.map(product => {
      const selected = compare.includes(product.id)
      const title = product.listingTitle || product.title
      const compatible = selected || shareStoreCategory([...compare, product.id])
      return <article className="visual-product-card" key={product.id}>
        <button type="button" className="visual-recommendation" onClick={() => onOpen(product)}>
      <ListingArt product={product} />
      <span className="visual-listing-copy">
        <strong>{product.listingTitle || product.title}</strong>
        <span>{product.id === 'intercom'
          ? featured ? 'AI-first customer service platform with a help desk built around Fin'
            : 'AI-first customer service platform with a help desk built around Fin, an AI agent that resolves questions across chat, email, voice, and social channels.'
          : product.listingDesc || product.desc}</span>
      </span>
        </button>
        <button type="button" className="discover-compare"
          aria-label={`${selected ? 'Remove' : 'Add'} ${title} ${selected ? 'from' : 'to'} compare`}
          aria-pressed={selected} aria-disabled={!compatible || (!selected && compare.length >= 3)} onClick={() => onCompare(product)}>
          <span className="discover-compare-indicator" aria-hidden="true">{selected && <Check size={11} />}</span>
          {selected ? 'Added to compare' : 'Add to compare'}
        </button>
      </article>
    })}
  </div>
}

function PaymentsBanner({ categoryPage = false }) {
  const details = useRef(null)
  return <section className={`visual-growth-plan visual-payment-banner${categoryPage ? ' visual-category-page-banner' : ''}`} aria-labelledby="pine-store-payments-promotion">
    <div className="visual-growth-art">
      <div className="visual-payment-illustration"><StoreAsset name="3ac4a.png" /></div>
      <span className="visual-growth-badge visual-growth-badge--ai">
        <StoreAsset name="ea8ee.png" />Powered by Ai
      </span>
      <span className="visual-growth-badge visual-growth-badge--merchants">
        <StoreAsset name={categoryPage ? "09260.svg" : "edc1b.svg"} />Built for Startups and Enterprise
      </span>
    </div>
    <div className="visual-growth-copy">
      <div className="visual-payment-kicker"><StoreAsset name={categoryPage ? "7b827.svg" : "86bce.svg"} />Product of the week</div>
      <h2 id="pine-store-payments-promotion">Accept online payments for <span>zero platform fees</span></h2>
      <p>Collect payments via UPI, cards, netbanking, EMI and more</p>
      <button type="button" className="visual-growth-cta" onClick={() => details.current.showModal()}>
        Learn more <StoreAsset name={categoryPage ? "eefbb.svg" : "44a30.svg"} />
      </button>
    </div>
    <dialog ref={details} className="visual-offer-dialog" aria-labelledby="pine-store-payment-offer">
      <h2 id="pine-store-payment-offer">Online payments</h2>
      <p>Collect payments via UPI, cards, netbanking and EMI.</p>
      <p>The zero platform fees offer is sample promotional copy in this prototype.</p>
      <form method="dialog"><button className="visual-growth-cta">Close</button></form>
    </dialog>
  </section>
}

function CategorySection({ category, products, onOpen, compare, onCompare }) {
  const heading = `pine-store-${category.id}-heading`
  return <section className="visual-category-section" data-store-category={category.id} tabIndex={-1} aria-labelledby={heading}>
    {category.id === 'payments' && <PaymentsBanner />}
    <h2 id={heading}>{category.title}</h2>
    <ListingGrid products={products} onOpen={onOpen} compare={compare} onCompare={onCompare} />
  </section>
}

export default function VisualStore({ products, extraCategories, categoryNavigation, onActiveCategory, onOpen, onGuide, separatePages, category, compare, onCompare }) {
  const store = useRef(null)
  const sampleDialog = useRef(null)
  const [sample, setSample] = useState(null)
  const productsById = new Map([...products, ...sampleOffers].map(product => [product.id, product]))
  function openOffering(product) {
    if (product.sampleOffer) {
      setSample(product)
      sampleDialog.current.showModal()
    } else {
      onOpen(product)
    }
  }
  const selectProducts = ids => ids.map(id => productsById.get(id)).filter(Boolean)
  const categories = [
    ...visualObjectives.map(category => ({ ...category, productIds: categoryProducts[category.id] })),
    ...extraCategories.map(category => ({ ...category, productIds: categoryProducts[category.id] || category.productIds })),
  ]

  const currentCategory = separatePages && categories.find(item => item.id === category)
  const pageProducts = currentCategory
    ? selectProducts([...currentCategory.productIds, ...extraPageOffers[currentCategory.id].map(([id]) => id)])
    : []

  useLayoutEffect(() => {
    const panel = store.current.closest('.main-panel')
    if (separatePages) {
      panel.scrollTo({ top: 0 })
      if (categoryNavigation && currentCategory) {
        store.current.querySelector('h1').focus({ preventScroll: true })
      }
      return
    }
    const sections = [...store.current.querySelectorAll('[data-store-category]')]
    function updateActiveSection() {
      const top = panel.getBoundingClientRect().top
      const active = sections.findLast(section => section.getBoundingClientRect().top <= top + 48)
      onActiveCategory?.(active?.dataset.storeCategory || 'all')
    }

    if (categoryNavigation) {
      const target = sections.find(section => section.dataset.storeCategory === categoryNavigation.id)
      if (target) {
        panel.scrollTo({ top: panel.scrollTop + target.getBoundingClientRect().top - panel.getBoundingClientRect().top - 16 })
        target.focus({ preventScroll: true })
      } else {
        panel.scrollTo({ top: 0 })
      }
    }
    updateActiveSection()
    panel.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => panel.removeEventListener('scroll', updateActiveSection)
  }, [categoryNavigation, onActiveCategory, separatePages, currentCategory?.id])

  return <div ref={store}>
    <dialog ref={sampleDialog} className="visual-offer-dialog" aria-labelledby="pine-store-sample-title">
      <h2 id="pine-store-sample-title">{sample?.title}</h2>
      <p>{sample?.desc}</p>
      <p>Sample offering for this prototype.</p>
      <form method="dialog"><button className="visual-growth-cta">Close</button></form>
    </dialog>
    <header className="mp-header visual-store-header">
      <h1 tabIndex={currentCategory ? -1 : undefined}>{currentCategory ? currentCategory.title : 'Pine Store'}</h1>
      <button className="guide" onClick={() => onGuide(guidePrompt)}><StoreAsset name="ea8ee.png" />Ask Guide</button>
    </header>
    <div className={`visual-store-content${separatePages ? ' visual-store-content--separate' : ''}`}>
      {currentCategory ? <>
        <PaymentsBanner categoryPage />
        <section className="visual-recommendations" aria-labelledby="pine-category-products">
          <h2 id="pine-category-products">All products</h2>
          <ListingGrid compare={compare} onCompare={onCompare} products={pageProducts} onOpen={openOffering} />
        </section>
      </> : <>
      <GrowthPlanBanner onStart={() => onGuide('Help me build a growth plan for my business', 'growth')} />
      <section className="visual-recommendations" aria-labelledby="visual-recommendations-title">
        <h2 id="visual-recommendations-title">Our recommendation for your business</h2>
        <ListingGrid compare={compare} onCompare={onCompare} products={selectProducts(recommendations)} onOpen={onOpen} />
      </section>
      <section className="visual-top-free" aria-labelledby="visual-top-free-title">
        <h2 id="visual-top-free-title">Top Free</h2>
        <ListingGrid compare={compare} onCompare={onCompare} products={selectProducts(topFree)} onOpen={onOpen} featured />
      </section>
      {!separatePages && categories.map(category => <CategorySection compare={compare} onCompare={onCompare} key={category.id} category={category}
        products={selectProducts(category.productIds)} onOpen={openOffering} />)}
      </>}
      <section className="visual-guide-banner" aria-labelledby="pine-store-guide-title">
        <h2 id="pine-store-guide-title">Find the <span>right solution</span> for your business</h2>
        <button className="visual-growth-cta" onClick={() => onGuide(guidePrompt)}>Ask Guide</button>
      </section>
    </div>
  </div>
}
