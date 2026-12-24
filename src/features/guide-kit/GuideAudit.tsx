import * as React from "react"
import "../../app/App.jsx"
import { ExtraChips, GuideActions, GuideCardView, GuideChips, RichText } from "./guide-cards"
import { cn } from "./lib/utils"
import { storeScript } from "./store-guide-script"
// @ts-ignore
import { productsFor, compareFacts, logoUrl, activeUsers } from "../merchant-marketplace/BusinessGrowthPlan"
// @ts-ignore
import { partnerProducts } from "../merchant-marketplace/partnerProducts"
// @ts-ignore
import { focusOrder, focusTitles, focusEyebrow, shelfLines } from "../pine-store/focusData"

// ?sheet=guide-audit: every Store reply with real data (all challenges, tools and comparisons), to catch overflow.
const howOf = (key: string) => { const s = compareFacts[key]?.start || ""; return /^callback/i.test(s) ? "Request a callback" : /^activate/i.test(s) ? "Activate" : "Start setup" }
const toolsOf = (id: string) => productsFor(id).map((p: any, i: number) => ({ key: p[0], name: p[1], pitch: shelfLines[p[0]] || p[2], about: partnerProducts[p[0]]?.what, logo: logoUrl(p[3]), how: howOf(p[0]), status: i === 1 ? "Requested" : "", offer: p[4], users: activeUsers(p[0]), facts: compareFacts[p[0]] }))
const plan = focusOrder.map((id: string, i: number) => ({ id, name: focusTitles[id][0], short: focusEyebrow[id], progress: ["", "1 requested", "1 live"][i % 3] }))

function Reply({ reply }: { reply: any }) {
  return (
    <div className="flex flex-col items-start">
      {reply.text ? <div className="px-3 py-2 text-base leading-6 lg:text-sm lg:leading-[22.75px] text-foreground"><RichText text={reply.text} />{reply.note ? <p className="mt-[22px] text-muted-foreground">{reply.note}</p> : null}</div> : null}
      {reply.card ? <div className={cn("max-w-full px-2", reply.text && "pt-1")} data-card><GuideCardView card={reply.card} active onAction={() => {}} onPick={() => {}} onDevices={() => {}} /></div> : null}
      {(reply.chips?.length || reply.actions || reply.extras) ? <div className="flex flex-col gap-3 px-2 py-3">
        {reply.actions ? <GuideActions actions={reply.actions} layout={reply.actionsLayout === "row" ? "row" : "stack"} onAction={() => {}} /> : null}
        {reply.chips?.length ? <GuideChips chips={reply.chips} onChip={() => {}} /> : null}
        {reply.extras ? <ExtraChips onShuffle={() => {}} onSupport={() => {}} /> : null}
      </div> : null}
    </div>
  )
}

export default function GuideAudit() {
  const items: { name: string; user: string; reply: any }[] = []
  const reqs = [{ name: "UrbanPiper", status: "Open", at: new Date().toISOString() }]
  const planCtx = { screen: "plan", plan: plan.slice(0, 3), startHere: { id: "kitchen", name: focusTitles.kitchen[0] }, challenge: null }
  for (const q of ["Which challenge should I start with?", "Where does each challenge stand?", "What’s happening with my requests?", "How do I change a challenge?"]) items.push({ name: `plan: ${q}`, user: q, reply: storeScript(planCtx as any, reqs).reply(q) })
  const allPlan = { ...planCtx, plan }
  items.push({ name: "plan all 9: stand", user: "Where does each challenge stand?", reply: storeScript(allPlan as any, reqs).reply("Where does each challenge stand?") })
  for (const id of focusOrder) {
    const tools = toolsOf(id)
    const ctx = { screen: "challenge", plan: plan.slice(0, 3), startHere: null, challenge: { id, name: focusTitles[id][0], tools } }
    const s = storeScript(ctx as any, reqs)
    items.push({ name: `${id}: opener`, user: s.opener || "", reply: s.reply(s.opener || "") })
    for (const t of tools) {
      const r = s.reply(`Tell me about ${t.name}`)
      items.push({ name: `${id}: about ${t.key}`, user: `Tell me about ${t.name}`, reply: r })
      if (r.chips?.[0]) items.push({ name: `${id}: ${r.chips[0].label}`, user: r.chips[0].label, reply: s.reply(r.chips[0].label) })
    }
    items.push({ name: `${id}: pick`, user: "Which one should I pick?", reply: s.reply("Which one should I pick?") })
  }
  return (
    <div className="mp-shell">
      <div className="pine-guide flex flex-wrap gap-4 bg-background p-4">
        {items.map((g) => (
          <section key={g.name} data-item={g.name} className="guide-scope rounded-xl bg-card p-2 text-foreground" style={{ width: "var(--audit-w, 480px)" }}>
            <div className="flex flex-col gap-6 px-2 py-4">
              {g.user ? <div className="flex justify-end"><p className="max-w-[85%] rounded-[14px] bg-muted px-3 py-2 text-base leading-6 text-foreground lg:text-sm lg:leading-5">{g.user}</p></div> : null}
              <Reply reply={g.reply} />
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
