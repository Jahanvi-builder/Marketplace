import type { GuideReply, KvRow } from "./lib/guide-types"
import type { StoreGuideScript } from "./guide-panel"

// What Guide says in Pine Store. Guide keeps PineOne's landing; a Store page only adds
// the first question (sent for the merchant) and answers that know the plan.
// Answers point back to the page (Open, Compare, In progress) so the page stays the
// place to decide; Guide never runs the whole journey in chat.

type Facts = { start?: string; time?: string; pos?: string; price?: string; support?: string }
type Tool = { key: string; name: string; pitch: string; about?: string; logo: string; how: string; status: string; offer?: string; facts?: Facts }
export type StoreGuideContext = {
  screen: string
  plan: { id: string; name: string; progress: string }[]
  startHere: { id: string; name: string } | null
  challenge: { id: string; name: string; tools: Tool[] } | null
} | null
type Request = { name: string; status: string; at: string }

const when = (at: string) => new Date(at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true })
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
// Guide's facts card fits short labels, so long partner names lose their tagline ("Petpooja - Restaurant manager" → "Petpooja Restaurant").
const shortNames = (names: string[]) => {
  const base = names.map((n) => n.split(" - ")[0])
  return names.map((n, i) => (base.filter((b) => b === base[i]).length > 1 ? `${base[i]} ${(n.split(" - ")[1] || "").split(" ")[0]}`.trim() : base[i]))
}
const shortHow = (how: string) => (/callback/i.test(how) ? "Callback" : /setup/i.test(how) ? "Setup" : how)

const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
// "Tell me about <tool>": the description is the message, and the facts table holds only short values.
const factRows = (tool: Tool): KvRow[] => {
  const f = tool.facts || {}
  const start = f.start ? (/^callback/i.test(f.start) ? "Partner calls you" : /^self setup/i.test(f.start) ? "Set up in PineOne" : f.start) : ""
  const pos = f.pos ? (/^connects/i.test(f.pos) ? "Yes" : /^imports/i.test(f.pos) ? "Imports settlements" : f.pos) : ""
  const support = f.support ? cap(f.support.includes(",") ? f.support.split(",").slice(1).join(",").trim() : f.support.replace(/ support$/i, "")) : ""
  const rows: [string, string | undefined][] = [
    ["Status", tool.status],
    ["Pricing", f.price],
    ["Offer", tool.offer && /free|trial/i.test(tool.offer) && tool.offer !== "Free" ? tool.offer : ""],
    ["How you start", tool.status ? "" : start],
    ["Live in", f.time],
    ["Works with your POS", pos],
    ["Support", support],
  ]
  return rows.filter((r): r is [string, string] => !!r[1]).map(([label, value]) => ({ label, value }))
}

export function storeScript(ctx: StoreGuideContext, requests: Request[]): StoreGuideScript {
  const challenge = ctx?.challenge
  const tools = challenge?.tools ?? []

  const startWith = (): GuideReply => ctx?.startHere
    ? {
        text: `Start with **${ctx.startHere.name}**. It’s the first challenge in your plan you haven’t started yet.`,
        actions: [{ label: `Open ${ctx.startHere.name}`, tone: "primary", to: "challenge", id: ctx.startHere.id }],
        chips: [{ label: "Where does each challenge stand?" }, { label: "How do I change a challenge?" }],
      }
    : {
        text: "You’ve started something for every challenge in your plan.",
        note: "When you’re ready for more, Start a new plan is at the top of your plan.",
        actions: [{ label: "Show in progress", to: "requests" }],
      }

  const toolsFor = (): GuideReply => ({
    text: `**${tools.length}** tools can help you ${lower(challenge!.name)}. The main difference is how you get started:`,
    card: { kind: "kv", rows: shortNames(tools.map((tool) => tool.name)).map((label, i): KvRow => ({ label, value: tools[i].status || shortHow(tools[i].how) })) },
    actions: tools.length > 1 ? [{ label: "Compare them", tone: "primary", to: "compare" }] : [{ label: `View ${tools[0].name}`, to: "tool", id: tools[0].key }],
    chips: [{ label: "Which one should I pick?" }, { label: "What happens after a callback request?" }],
  })

  const inProgress = (): GuideReply => {
    if (!requests.length) return { text: "Nothing is in progress yet. Requests and setups you start show up under **In progress** on your plan." }
    const [latest] = requests
    return {
      text: requests.length === 1 ? "You have **1** tool in progress." : `You have **${requests.length}** tools in progress. Here’s the latest one.`,
      card: { kind: "ticket", status: latest.status, title: latest.name, when: when(latest.at) },
      note: "For a request, the partner calls you. A setup continues from your side.",
      actions: [{ label: "Show in progress", tone: "primary", to: "requests" }],
    }
  }

  const tool = (text: string) => tools.find((t) => text.toLowerCase().includes(t.name.toLowerCase().split(/[ -]/)[0]))

  const opener =
    ctx?.screen === "plan" ? "Which challenge should I start with?"
    : (ctx?.screen === "challenge" || ctx?.screen === "compare") && challenge ? `How can these tools help me ${lower(challenge.name)}?`
    : ctx?.screen === "requests" ? "What’s happening with my requests?"
    : undefined

  return {
    opener,
    reply: (text): GuideReply => {
      const t = text.toLowerCase()
      if (/start with|which challenge/.test(t)) return startWith()
      if (/these tools|help me/.test(t) && challenge) return toolsFor()
      if (/request|in progress|status|called/.test(t)) return inProgress()
      if (/pick|which one|best/.test(t) && challenge) return {
        text: "Pick the one that fits how you work today. Compare puts pricing, setup and support side by side.",
        actions: [{ label: "Compare them", tone: "primary", to: "compare" }],
      }
      if (/callback/.test(t)) return { text: "The partner calls you to take it forward. You don’t need to fill anything else in.", note: "It shows under In progress until the tool is live." }
      if (/change|edit|remove/.test(t)) return {
        text: "You can change your challenges from **Edit challenges** at the top of your plan. Anything you’ve started stays in In progress.",
        actions: [{ label: "Open your plan", to: "plan" }],
      }
      if (/each challenge|stand/.test(t) && ctx?.plan.length) return {
        text: "Here’s where your plan stands.",
        card: { kind: "kv", rows: ctx.plan.map((c) => ({ label: c.name, value: c.progress ? c.progress.charAt(0).toUpperCase() + c.progress.slice(1) : "Not started" })) },
      }
      const match = tool(t)
      if (match) return {
        text: `${match.about || match.pitch}\n\nHere’s ${shortNames([match.name])[0]} at a glance:`,
        card: { kind: "kv", rows: factRows(match), footer: { logo: match.logo, label: match.name }, footerTop: true },
        actions: [{ label: `View ${match.name}`, tone: "primary", to: "tool", id: match.key }],
      }
      return {
        text: "I can help with your growth plan: where to start, what the tools do, or where your requests are.",
        chips: [{ label: "Which challenge should I start with?" }, { label: "What’s happening with my requests?" }],
        extras: true,
      }
    },
  }
}
