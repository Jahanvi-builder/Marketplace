// Sample content for the focus-plan prototype. Situations, approaches, trade-offs,
// offers and product details are illustrative and still need checking with partners.
import googleLogo from '../../assets/figma/growth-plan/9c031.png'
import petpoojaLogo from '../../assets/figma/growth-plan/0c6f1.png'
import pagarbookLogo from '../../assets/figma/growth-plan/e6d42.png'
import restroworksLogo from '../../assets/figma/growth-plan/b7d8f.png'
import urbanpiperLogo from '../../assets/figma/growth-plan/9e9fc.png'
import limetrayLogo from '../../assets/figma/growth-plan/64929.png'
import metaLogo from '../../assets/figma/visual-store/096de.png'

export const groups = [
  {
    id: 'customers', title: 'Getting customers in',
    situations: [
      { id: 'c-lunch', text: "Weekday lunches are quieter than I'd like", challenge: 'found' },
      { id: 'c-nearby', text: "New people nearby don't seem to know we exist", challenge: 'found' },
      { id: 'c-return', text: "Customers come once and don't come back", challenge: 'return' },
      { id: 'c-offers', text: "I'm not sure my offers reach anyone", challenge: 'found' },
    ],
  },
  {
    id: 'kitchen', title: 'In the kitchen',
    situations: [
      { id: 'k-orders', text: 'Orders get missed or mixed up at rush hour', challenge: 'kitchen' },
      { id: 'k-stock', text: 'We run out of ingredients without warning', challenge: 'kitchen' },
      { id: 'k-waste', text: 'Too much food gets thrown away at closing', challenge: 'kitchen' },
      { id: 'k-shifts', text: 'Shifts and attendance are hard to keep track of', challenge: 'staff' },
    ],
  },
  {
    id: 'delivery', title: 'Orders and delivery',
    situations: [
      { id: 'd-tablets', text: 'I juggle a separate tablet for each delivery app', challenge: 'delivery' },
      { id: 'd-riders', text: "Riders wait because orders aren't ready", challenge: 'delivery' },
      { id: 'd-menu', text: 'Menu changes take ages to update everywhere', challenge: 'delivery' },
      { id: 'd-clash', text: 'Delivery orders and dine-in clash in the kitchen', challenge: 'delivery' },
    ],
  },
]

export const situations = Object.fromEntries(groups.flatMap(group => group.situations.map(item => [item.id, { ...item, group: group.id }])))

export const challenges = {
  found: {
    title: 'Being found by new customers',
    short: 'new customers',
    meaning: "People who would enjoy your food don't see you at the moment they decide where to eat. That moment is usually a search on their phone, or something they scroll past.",
    compare: ['search', 'social'],
    approaches: ['search', 'social', 'regulars'],
  },
  return: {
    title: 'Bringing customers back',
    short: 'returning customers',
    meaning: 'First-time diners leave without a reason or reminder to come again. Regulars usually come back because of a habit, an offer or a personal touch.',
    approaches: ['regulars', 'social'],
  },
  kitchen: {
    title: 'Kitchen orders and stock',
    short: 'the kitchen',
    meaning: 'When orders and ingredients are tracked on paper or from memory, the rush exposes the gaps: tickets go missing and stock runs out before anyone notices.',
    approaches: ['kot', 'stock', 'prep'],
  },
  staff: {
    title: 'Staff shifts and attendance',
    short: 'staff shifts',
    meaning: 'Shifts planned in a notebook or a chat group are hard to check against who actually came in, and that makes payroll slow and disputes common.',
    approaches: ['shifts'],
  },
  delivery: {
    title: 'Delivery orders in one place',
    short: 'delivery orders',
    meaning: 'Each delivery app brings its own tablet, menu and alerts. Staff switch between them during the rush, and orders slip.',
    approaches: ['aggregate'],
  },
}

// effort, weekly, pay and needs are plain-language placeholders to validate with each partner.
export const approaches = {
  search: {
    title: 'Be found when people nearby search',
    matches: ['c-lunch', 'c-nearby'],
    effort: 'About an hour', weekly: 'A quick weekly check', pay: 'A budget you set', needs: 'Photos, menu, opening hours',
    involves: 'Set up an ad that appears when people nearby search for food like yours on Google Search and Maps. You choose a budget and can pause at any time.',
    bestWhen: 'People already search for food like yours nearby',
    products: ['google-ads'],
  },
  social: {
    title: 'Reach people scrolling nearby',
    matches: ['c-nearby', 'c-offers'],
    effort: 'An hour or two', weekly: 'Fresh posts or offers', pay: 'A budget you set', needs: 'Good food photos, an offer',
    involves: 'Show your dishes and offers to people near your restaurant while they scroll Instagram and Facebook. You choose who sees it and how much to spend.',
    bestWhen: 'Your dishes photograph well and you have an offer to show',
    products: ['meta-ads'],
  },
  regulars: {
    title: 'Bring past customers back',
    matches: ['c-return'],
    effort: 'Varies', weekly: 'Varies', pay: 'Varies', needs: 'A way to reach regulars',
    involves: 'Give first-time diners a reason to return, such as an offer for their next visit printed on the bill.',
    bestWhen: 'Customers like you but have no reason to come back soon',
    products: [],
    noProduct: "We don't have a product for this in Pine Store yet. Merchants often start with a simple returning-customer offer printed on the bill.",
  },
  kot: {
    title: 'Send every order straight to the kitchen',
    matches: ['k-orders', 'd-clash'],
    effort: 'Half a day with setup help', weekly: 'Little once set up', pay: 'Monthly subscription', needs: 'Your menu and a kitchen screen or printer',
    involves: 'Orders taken at the counter or table go straight to a kitchen screen or printer, so nothing depends on handwritten tickets.',
    bestWhen: 'Tickets go missing or get misread during the rush',
    products: ['petpooja-pos', 'restroworks'],
  },
  stock: {
    title: 'Track ingredient stock as you sell',
    matches: ['k-stock', 'k-waste'],
    effort: 'A day to enter recipes', weekly: 'A stock count each week', pay: 'Monthly subscription', needs: 'Recipes and current stock levels',
    involves: 'Link each dish to its ingredients, so every sale reduces stock automatically and low-stock alerts arrive before you run out.',
    bestWhen: 'You find out you are out of something only when a dish is ordered',
    products: ['petpooja-pos', 'restroworks'],
  },
  prep: {
    title: 'Plan prep from what actually sells',
    matches: ['k-waste'],
    effort: 'Needs a few weeks of sales records', weekly: 'Review sales before prep', pay: 'Part of a restaurant system', needs: 'Your sales recorded by dish',
    involves: 'Use your sales by dish and day to decide how much to prepare, instead of preparing the same amount every day.',
    bestWhen: 'Food is thrown away at closing on most days',
    products: ['restroworks'],
  },
  shifts: {
    title: 'Track shifts and attendance digitally',
    matches: ['k-shifts'],
    effort: 'About an hour', weekly: 'Staff mark attendance', pay: 'Free to start', needs: 'Staff names and phone numbers',
    involves: 'Plan shifts in an app and let staff mark attendance from their phones, so hours are ready when payroll is due.',
    bestWhen: 'Shifts and hours are tracked on paper or in chat',
    products: ['pagarbook'],
  },
  aggregate: {
    title: 'Bring delivery apps into one screen',
    matches: ['d-tablets', 'd-riders', 'd-menu', 'd-clash'],
    effort: 'Half a day with setup help', weekly: 'Little once set up', pay: 'Monthly subscription', needs: 'Your delivery app accounts and your billing system',
    involves: 'Receive Swiggy and Zomato orders in the system you already use for billing, and update menus for every app from one place.',
    bestWhen: 'Staff switch between tablets during the rush',
    products: ['urbanpiper', 'petpooja-orders', 'limetray'],
  },
}

const tbc = 'To be confirmed'
const page = ({ what, helps, steps, faqs }) => ({
  what, helps, steps,
  faqs: [
    ...faqs,
    ['How much will it cost?', 'Pricing, fees and billing terms for this offering in Pine Store are yet to be confirmed. The offer shown is a sample.'],
    ['Who supports me after setup?', 'Support responsibilities between Pine Labs and the provider are yet to be confirmed.'],
  ],
})

export const products = {
  'google-ads': {
    title: 'Google Ads for business', provider: 'Google', logo: googleLogo, type: 'Partner solution',
    summary: 'Shows your restaurant to people searching on Google Search and Maps.',
    offer: 'First month free', setup: 'In Pine Store, then finish in Google Ads', pricing: tbc,
    rich: true,
  },
  'meta-ads': {
    title: 'Meta Ads', provider: 'Meta', logo: metaLogo, type: 'Partner solution',
    summary: 'Promotes your dishes and offers to nearby people on Instagram and Facebook.',
    offer: 'Free to start', setup: 'In Pine Store, then finish in Meta', pricing: tbc,
    ...page({
      what: 'Meta Ads lets a business promote posts, photos and short videos to people on Instagram and Facebook. You choose the area, the audience and how much to spend.',
      helps: ['Show your dishes to people near your restaurant', 'Promote a specific offer, such as a weekday lunch deal', 'Choose a budget and pause whenever you like', 'See how many people saw and responded to your ad in Meta'],
      steps: ['Choose an offer in Pine Store', 'Review what is shared with Meta', 'Sign in to Meta and connect your business page', 'Pick photos or a video and write your offer', 'Choose your area and budget, then launch'],
      faqs: [['Do I need an Instagram or Facebook page?', 'You will need a Facebook business page, and an Instagram account if you want ads to appear there.'], ['What information will be shared?', 'The exact information and permissions are yet to be confirmed. You would review them before continuing to Meta.']],
    }),
  },
  'petpooja-pos': {
    title: 'Petpooja Restaurant Manager', provider: 'Petpooja', logo: petpoojaLogo, type: 'Partner solution',
    summary: 'Sends orders straight to the kitchen and tracks ingredient stock from your billing system.',
    offer: 'First month free', setup: 'Setup call with Petpooja', pricing: tbc, bestWhen: 'You want billing, kitchen orders and stock in one system', needsShort: 'Menu, recipes, a kitchen printer or screen',
    ...page({
      what: 'Petpooja is a restaurant billing and management system. Orders taken at billing reach the kitchen as printed or on-screen tickets, and each sale can reduce ingredient stock.',
      helps: ['Kitchen order tickets printed or shown on a screen', 'Ingredient stock reduced as dishes are sold', 'Low-stock alerts before you run out', 'Delivery app orders in the same system (separate add-on)'],
      steps: ['Ask for a call from Petpooja in Pine Store', 'Share your menu and recipes', 'Set up billing and the kitchen printer or screen', 'Enter current stock levels', 'Start taking orders'],
      faqs: [['Will it work with my current billing machine?', 'This depends on your current setup and will be confirmed on the setup call.'], ['Do I need new hardware?', 'You may need a kitchen printer or screen. Requirements are yet to be confirmed.']],
    }),
  },
  restroworks: {
    title: 'Restroworks', provider: 'Restroworks', logo: restroworksLogo, type: 'Partner solution',
    summary: 'Manages recipes, ingredient stock and kitchen orders in one system.',
    offer: 'Paid', setup: 'Setup call with Restroworks', pricing: tbc, bestWhen: 'You want detailed recipe costing and prep planning', needsShort: 'Recipes with quantities, stock levels',
    ...page({
      what: 'Restroworks is a restaurant management system focused on recipes, inventory and kitchen operations, with reports on what sells and what is wasted.',
      helps: ['Recipes linked to ingredient quantities', 'Stock tracked as dishes are sold', 'Reports on sales by dish to plan prep', 'Kitchen order screens for each station'],
      steps: ['Ask for a call from Restroworks in Pine Store', 'Share recipes with quantities', 'Set up stock and suppliers', 'Connect kitchen screens', 'Review reports after a few weeks'],
      faqs: [['Is this suitable for a single restaurant?', 'Suitability for smaller restaurants is yet to be confirmed with Restroworks.']],
    }),
  },
  pagarbook: {
    title: 'PagarBook', provider: 'PagarBook', logo: pagarbookLogo, type: 'Partner solution',
    summary: 'Plans shifts, tracks attendance and uses staff hours to run payroll.',
    offer: 'Free', setup: 'Download the app and add staff', pricing: tbc,
    ...page({
      what: 'PagarBook is a staff management app. Owners plan shifts and staff mark attendance from their phones, and hours feed into payroll.',
      helps: ['Shift plans shared with staff', 'Attendance marked from staff phones', 'Hours ready when payroll is due'],
      steps: ['Download PagarBook', 'Add staff names and numbers', 'Plan shifts for the week', 'Staff mark attendance'],
      faqs: [['Do my staff need smartphones?', 'Staff need a phone to mark attendance themselves; alternatives are yet to be confirmed.']],
    }),
  },
  urbanpiper: {
    title: 'UrbanPiper', provider: 'UrbanPiper', logo: urbanpiperLogo, type: 'Partner solution',
    summary: 'Sends delivery orders from every app straight into your existing billing system.',
    offer: 'First month free', setup: 'Setup call with UrbanPiper', pricing: tbc, bestWhen: 'You want to keep your current billing system', needsShort: 'Delivery app accounts, your billing system',
    ...page({
      what: 'UrbanPiper connects delivery apps such as Swiggy and Zomato to your billing system, so orders arrive in one place and menus update everywhere at once.',
      helps: ['Orders from every delivery app on one screen', 'Menu and price changes sent to all apps at once', 'Fewer tablets on the counter'],
      steps: ['Ask for a call from UrbanPiper', 'Connect your delivery app accounts', 'Connect your billing system', 'Check menus match', 'Start receiving orders'],
      faqs: [['Does it work with my billing system?', 'Compatibility is confirmed on the setup call.']],
    }),
  },
  'petpooja-orders': {
    title: 'Petpooja Online Order Management', provider: 'Petpooja', logo: petpoojaLogo, type: 'Partner solution',
    summary: 'Handles Swiggy and Zomato orders from the same system you use for billing.',
    offer: 'Free', setup: 'Add-on to Petpooja billing', pricing: tbc, bestWhen: 'You already use Petpooja for billing', needsShort: 'Petpooja billing, delivery app accounts',
    ...page({
      what: 'An add-on to Petpooja billing that brings delivery app orders into the same screen as dine-in orders.',
      helps: ['Delivery and dine-in orders in one system', 'Kitchen tickets for every order', 'Menu updates from one place'],
      steps: ['Ask for a call from Petpooja', 'Connect delivery app accounts', 'Match your menu', 'Start receiving orders'],
      faqs: [['Do I need Petpooja billing?', 'Yes, this works with Petpooja billing.']],
    }),
  },
  limetray: {
    title: 'LimeTray Merge', provider: 'LimeTray', logo: limetrayLogo, type: 'Partner solution',
    summary: 'Brings delivery orders into your billing system and updates menus from one place.',
    offer: 'Free', setup: 'Setup call with LimeTray', pricing: tbc, bestWhen: 'You want one place to manage menus across apps', needsShort: 'Delivery app accounts, your billing system',
    ...page({
      what: 'LimeTray Merge combines orders from delivery apps and lets you manage menus for all of them in one place.',
      helps: ['Orders from every app in one place', 'Menu changes sent to all apps', 'Order history across apps'],
      steps: ['Ask for a call from LimeTray', 'Connect your delivery apps', 'Connect your billing system', 'Start receiving orders'],
      faqs: [['Does it work with my billing system?', 'Compatibility is confirmed on the setup call.']],
    }),
  },
}

export const setAsideReasons = ['Too expensive', 'Already doing this', 'Not relevant', 'Not now']
