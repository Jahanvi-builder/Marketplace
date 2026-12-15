# Marketplace design decisions

This file records the decisions made for the Marketplace prototype. Update it when a significant product or interaction decision is made.

## Marketplace and merchant experience

- The marketplace combines Pine Labs payment devices, partner products and agents in one discovery experience organised around merchant needs.
- Guide helps merchants refine a business objective and recommends relevant offerings.
- My products has separate **Products** and **Requests** tabs. Products include purchased or activated devices, partner products and agents. Requests track enquiries, including the request date, contact date and status.
- The merchant confirms an external purchase. External providers own support for their products; Pine Labs owns support for its products. The prototype assumes partner activation status can be shared with PineOne.
- From My products, an agent opens its workspace, a partner product opens its provider's portal, and a Pine Labs device opens its configuration and pricing details.

## Agent activation, management and runs

- Agent journeys are adapted from the Osmosis prototype to run inside the Marketplace React app. The marketplace discovery and offering detail layouts remain unchanged.
- Chargeback Agent setup uses the Osmosis plan, permission, optional payment and activation sequence. Pay as you go has no upfront payment; Growth includes a simulated checkout. After activation, the merchant enters the agent workspace.
- The Chargeback Agent workspace offers connection setup, open cases, evidence collection, rebuttal review, merchant approval, submission, deadline reminders, monthly results and run history with run details. The case and run records are examples from Osmosis and are not live bank data.
- Agent management provides status controls, behaviour and approval settings, letters and reminders, connections, access, a configuration preview and uninstall. Settings and sample connection selections persist in the browser; uninstall removes the agent from the current My products session.
- A merchant explicitly reviews a connection before enabling it and approves a chargeback response before submission. These actions are prototype simulations: no accounts are connected, bank submissions made or payments processed.
- Osmosis does not contain a matching Campaign Analyzer flow. Its workspace uses the same management and activity structure and a sample Meta Ads connection, without presenting Chargeback Agent cases or inventing live campaign results.

### Osmosis visual alignment

- The Chargeback workspace follows the Osmosis waiting-on-you list, compact message composer and horizontal management tabs. Agent activity uses an audit-log and runs side panel, consistent with the source.
- Chargeback management exposes the source's trigger, approval, evidence, outlet, limit, reminder, signature, access and connection controls. These remain browser-local prototype settings, not real permissions or automated submissions.
- Source agent artwork and Pine Labs, DHL, Zoho Books and Intercom logos are stored within the Marketplace agent-flow assets so the prototype does not depend on the Osmosis folder at runtime.

### My products overview

- Products and Requests use inline tabs. The summary below counts products and live products, plus the actions waiting in the Chargeback Agent's existing sample queue.
- Product cards open directly when selected; provider cards open the partner portal. Cards do not have separate action buttons.
- Search is paired with a category filter for Products and a status filter for Requests. Chargeback's waiting chip reflects the existing three-item demo queue; other card chips describe the product rather than inventing performance data.

- The My Products overview follows the revised Figma layout: summary and controls share a row, and the product cards appear without a separate section heading. The sample campaign alert contributes one to the waiting-action total, so the total reflects both visible agent alerts.

### My Products layout options

- Option 1 keeps the existing marketplace-based My Products experience. Option 2 adds My products to the main navigation and separates Terminals and Services using inline tabs.
- Services keeps the existing product cards and request tracking for partner products and agents; payment devices appear under Terminals instead.
- The terminal table uses illustrative rows and the layout from the referenced terminal-device prototype. Terminal mode and search filters operate on those sample rows. The option switcher supports comparison between the two concepts.

- The design-option switcher sits in the side navigation. Requests are no longer shown as a My Products section in either option; existing lead-capture data remains available to the prototype's underlying flows.

- In Option 2, Terminals, Services (agents), and Partner apps are separate tabs. The My Products header links to Store, the merchant-facing name for marketplace discovery.
- My Products uses the original Figma bag icon as transparent vector layers. No CTA in the current source used the specified #2F4A12 colour at the time of the change; the new Store CTA uses #015a59.

- CTAs previously using #365314 use #015a59; non-CTA status and selection colours retain their existing styling.

- My Products filters offerings by business category rather than offering type. In Option 2, selecting a partner-app card opens a left-aligned purchase-details dialog with a link to the partner; the card shows its purchase date.
- Example purchase details are explicitly marked in the prototype. New Google Ads setup records its illustrative offer, total and simulated payment time; missing order data is shown as unavailable rather than assumed.
- Primary actions share a teal button style across screens, and dialog contents are left-aligned.

- Banner CTAs retain their original visual treatment. In success dialogs, the primary action fills the available content width.
- Option 2 places My products immediately below Manage business in the side navigation.
- Success popups use centred content, with full-width primary actions; other dialogs remain left-aligned.

- After a merchant submits an enquiry, that offering's detail page shows the latest enquiry date. The prototype keeps only the offering ID and timestamp in browser storage so the ribbon remains visible on return; contact details are not stored for this indicator.
- The enquiry ribbon shows the latest request date and the offering's provider, with a Need help action that identifies the provider's support as the contact for that enquiry.

- Store header omits section tabs; discovery suggestion chips use tighter horizontal spacing. Enquiry ribbons use a pale amber background with regular-weight muted text and actions.

- My products now uses the former Option 2 as the sole experience, with direct sidebar navigation and no design switcher.

- Sidebar navigation uses Phosphor icons with regular outlines by default and filled icons for the active section, alongside the existing selected background.

- Agent cards consistently use the Store’s blue shield artwork for Automate chargeback and green agent artwork for Campaign Analyser, including My products and related offerings.

## Focus plan layout (prototype for testing)

- A new **Focus plan** Store layout tests the direction in the journey rethink: merchants mark situations from their week (with "Sometimes" and "None of these"), choose one area to start with, and get a plan. There is no limit on how many situations they mark; other areas stay in the plan as "next up".
- The plan shows what we heard, what it usually means and what we can't tell, then ways to tackle it with plain trade-offs before products. An approach without a Pine Store product says so. "Not for me" moves an approach to a recoverable "Set aside" list.
- The growth snapshot and the "120 restaurant owners" claim are left out. The claim is a planned trust indicator once live data exists.
- Every partner product opens a Pine Store detail page instead of the partner's website. Google Ads reuses the existing page and setup flow; other products use a shared page template with unconfirmed details marked.
- Guide opens beside the Store, keeps its conversation, and changes the plan only through an explicit "Add to my plan".
- The plan is kept in the browser so a returning merchant sees "Welcome back". Situations, approaches, trade-offs and offers are samples to validate with partners.
