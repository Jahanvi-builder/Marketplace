import type { GuideReply } from "./lib/guide-types"
import type { StoreGuideScript } from "./guide-panel"

// What Guide says in Pine Store. Placeholder replies for the parity check; the
// six workflows are written here in the next step.
export type StoreGuideContext = { picked: string[]; requests: { name: string; status: string; at: string }[] }

const when = (at: string) => new Date(at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true })

export function planScript(ctx: StoreGuideContext): StoreGuideScript {
  return {
    // One line, like PineOne's "How can I help with your business today?"
    intro: ctx.picked.length ? "How can I help with your growth plan?" : "What’s slowing your restaurant down?",
    starters: ["Which should I start with?", "Where are my requests?", "Change a challenge"],
    reply: (text): GuideReply => {
      if (/request/i.test(text) && ctx.requests.length) {
        const [first] = ctx.requests
        return {
          text: ctx.requests.length === 1 ? "You have **1** tool in progress." : `You have **${ctx.requests.length}** tools in progress. Here’s the latest one.`,
          card: { kind: "ticket", status: first.status, title: first.name, when: when(first.at) },
          chips: [{ label: "Show all in progress" }, { label: "Try another tool for orders" }],
        }
      }
      return { text: "I can help you pick a tool, check a request or change your plan.", chips: [{ label: "Where are my requests?" }, { label: "Change a challenge" }], extras: true }
    },
  }
}
