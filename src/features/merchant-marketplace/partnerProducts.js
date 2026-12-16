// Sample detail content for partner products in the Less is More growth plan.
// Offers, pricing and support details are illustrative and still need confirming.
import petpooja from '../../assets/figma/growth-plan/0c6f1.png'
import pagarbook from '../../assets/figma/growth-plan/e6d42.png'
import restroworks from '../../assets/figma/growth-plan/b7d8f.png'
import urbanpiper from '../../assets/figma/growth-plan/9e9fc.png'
import limetray from '../../assets/figma/growth-plan/64929.png'

const commonFaqs = provider => [
  ['How much will it cost?', `Pricing, fees and billing terms for ${provider} in Pine Store are yet to be confirmed.`],
  ['Who supports me after setup?', `${provider} supports its own product. Pine Labs support responsibilities are yet to be confirmed.`],
  ['What information will be shared?', 'You review exactly what is shared before anything is sent to the provider.'],
]

const make = (id, title, provider, logo, offer, summary, what, benefits, steps, audience, faqs = []) => ({
  id, title, provider, logo, offer, summary, what, benefits, steps, audience,
  type: 'Partner solution', partnerPage: true, faqs: [...faqs, ...commonFaqs(provider)],
})

export const partnerProducts = {
  'petpooja-pos': make('petpooja-pos', 'Petpooja - Restaurant manager', 'Petpooja', petpooja, 'First month free',
    'Send orders straight to the kitchen and track ingredient stock from your POS.',
    'Petpooja is a restaurant billing and management system. Orders reach the kitchen as printed or on-screen tickets, and each sale can reduce ingredient stock.',
    [['Kitchen order tickets', 'Orders go from billing to the kitchen without handwritten slips.'], ['Live ingredient stock', 'Stock reduces as dishes are sold.'], ['Low-stock alerts', 'Know before an ingredient runs out.']],
    ['Request a callback', 'Share your menu and recipes', 'Set up billing and kitchen printing', 'Start taking orders'],
    ['Restaurants', 'Cafés', 'Cloud kitchens'],
    [['Will it work with my current billing machine?', 'Compatibility is confirmed on the setup call.']]),
  pagarbook: make('pagarbook', 'PagarBook', 'PagarBook', pagarbook, 'Free',
    'Plan shifts, track attendance, and use staff hours to run payroll.',
    'PagarBook is a staff management app. Owners plan shifts, staff mark attendance from their phones, and hours feed into payroll.',
    [['Shift planning', 'Share the week’s shifts with your team.'], ['Attendance from phones', 'Staff mark themselves in and out.'], ['Payroll from hours', 'Salaries calculated from attendance.']],
    ['Request a callback', 'Add your staff', 'Plan the week’s shifts', 'Staff start marking attendance'],
    ['Restaurants', 'Retail stores', 'Service businesses'],
    [['Do my staff need smartphones?', 'Staff need a phone to mark attendance; alternatives are yet to be confirmed.']]),
  restroworks: make('restroworks', 'Restroworks', 'Restroworks', restroworks, 'Paid',
    'Manage recipes, ingredient stock, and kitchen orders in one system.',
    'Restroworks is a restaurant management system for recipes, inventory and kitchen operations, with reports on what sells.',
    [['Recipe management', 'Link dishes to ingredient quantities.'], ['Inventory tracking', 'Stock updates as dishes sell.'], ['Kitchen screens', 'Orders shown at each kitchen station.']],
    ['Request a callback', 'Share recipes and stock levels', 'Connect kitchen screens', 'Go live'],
    ['Restaurants', 'Multi-outlet chains'],
    [['Is it suitable for a single restaurant?', 'Suitability for smaller restaurants is yet to be confirmed.']]),
  urbanpiper: make('urbanpiper', 'UrbanPiper', 'UrbanPiper', urbanpiper, 'First month free',
    'Send delivery orders straight into your existing POS.',
    'UrbanPiper connects delivery apps such as Swiggy and Zomato to your POS, so orders arrive in one place and menus update everywhere.',
    [['One order screen', 'Orders from every delivery app in one place.'], ['Menu sync', 'Change a price once, update every app.'], ['Fewer tablets', 'No more switching between devices.']],
    ['Request a callback', 'Connect your delivery apps', 'Connect your POS', 'Start receiving orders'],
    ['Restaurants', 'Cloud kitchens'],
    [['Does it work with my POS?', 'Compatibility is confirmed on the setup call.']]),
  'petpooja-orders': make('petpooja-orders', 'Petpooja - Online Order Management', 'Petpooja', petpooja, 'Free',
    'Handle Swiggy and Zomato orders from the same POS you use for billing.',
    'An add-on to Petpooja billing that brings delivery app orders into the same screen as dine-in orders.',
    [['Dine-in and delivery together', 'All orders in one POS.'], ['Kitchen tickets', 'Every delivery order reaches the kitchen.'], ['Menu updates', 'Manage delivery menus from one place.']],
    ['Request a callback', 'Connect your delivery apps', 'Match your menu', 'Start receiving orders'],
    ['Petpooja users', 'Restaurants'],
    [['Do I need Petpooja billing?', 'Yes, this works with Petpooja billing.']]),
  limetray: make('limetray', 'LimeTray Merge', 'LimeTray', limetray, 'Free',
    'Bring delivery orders into your POS and update menus from one place.',
    'LimeTray Merge combines orders from delivery apps and lets you manage menus for all of them in one place.',
    [['Combined orders', 'Every app’s orders in your POS.'], ['One menu', 'Update all apps at once.'], ['Order history', 'See orders across apps together.']],
    ['Request a callback', 'Connect your delivery apps', 'Connect your POS', 'Start receiving orders'],
    ['Restaurants', 'Cloud kitchens'],
    [['Does it work with my POS?', 'Compatibility is confirmed on the setup call.']]),
}
