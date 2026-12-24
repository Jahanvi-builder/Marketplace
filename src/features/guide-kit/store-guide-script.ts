import type { GuideReply, KvRow } from "./lib/guide-types"
import type { StoreGuideScript } from "./guide-panel"

// What Guide says in Pine Store. Guide keeps PineOne's landing; a Store page only adds
// the first question (sent for the merchant) and answers that know the plan.
// Answers point back to the page (Open, Compare, In progress) so the page stays the
// place to decide; Guide never runs the whole journey in chat.

type Facts = { start?: string; time?: string; pos?: string; price?: string; support?: string }
type Tool = { key: string; name: string; pitch: string; about?: string; logo: string; how: string; status: string; offer?: string; users?: string; facts?: Facts }
export type StoreGuideContext = {
  screen: string
  plan: { id: string; name: string; short?: string; progress: string }[]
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
    ["Works with POS", pos],
    ["Support", support],
  ]
  return rows.filter((r): r is [string, string] => !!r[1]).map(([label, value]) => ({ label, value }))
}

// Table cells are narrow, so facts shrink: "From ₹1,500 a month" → "₹1,500/mo", "3 to 5 days" → "3–5 days".
const shortPrice = (price = "") => price
  .replace(/^From /, "").replace(/ a month$/, "/mo").replace(/ a year$/, "/yr")
  .replace("You set a daily budget", "Your budget").replace("Free plan available", "Free plan").replace("Pay per delivery", "Per delivery") || "–"
const shortTime = (time = "") => time
  .replace(/^(About|Under) /, "").replace(/(\d+) to (\d+)/, "$1–$2").replace(" minutes", " min").replace(" weeks", " wks") || "–"
const shortStart = (tool: Tool) => (/^callback/i.test(tool.facts?.start || "") ? "Callback" : /^self setup/i.test(tool.facts?.start || "") ? "Setup" : /^activate/i.test(tool.facts?.start || "") ? "Activate" : shortHow(tool.how))
const shortSupport = (tool: Tool) => (factRows(tool).find((r) => r.label === "Support")?.value || "–").replace(" and ", " & ")
// In a table, a two-word name keeps its first word when no other tool shares it ("LimeTray Merge" → "LimeTray").
const tableNames = (names: string[]) => {
  const short = shortNames(names)
  const first = short.map((n) => n.split(" ")[0])
  return short.map((n, i) => (first.filter((f) => f === first[i]).length === 1 ? first[i] : n))
}

export function storeScript(ctx: StoreGuideContext, requests: Request[]): StoreGuideScript {
  const challenge = ctx?.challenge
  const tools = challenge?.tools ?? []

  const startWith = (): GuideReply => ctx?.startHere
    ? {
        text: `Start with **${ctx.startHere.name}**. It’s the first challenge in your plan you haven’t started yet.`,
        actions: [{ label: "Open challenge", tone: "primary", to: "challenge", id: ctx.startHere.id }],
        chips: [{ label: "Where does each challenge stand?" }, { label: "How do I change a challenge?" }],
      }
    : {
        text: "You’ve started something for every challenge in your plan.",
        note: "When you’re ready for more, Start a new plan is at the top of your plan.",
        actions: [{ label: "Show in progress", to: "requests" }],
      }

  const toolsFor = (): GuideReply => ({
    text: `**${tools.length}** tools can help you ${lower(challenge!.name)}. Here’s what each costs and how soon you can be live:`,
    card: { kind: "table", head: ["Tool", "Pricing", "Live in"], rows: tableNames(tools.map((tool) => tool.name)).map((name, i) => [name, shortPrice(tools[i].facts?.price), shortTime(tools[i].facts?.time)]) },
    actions: tools.length > 1 ? [{ label: "Compare them", tone: "primary", to: "compare" }] : [{ label: "View tool", to: "tool", id: tools[0].key }],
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
        card: { kind: "kv", rows: ctx.plan.map((c) => ({ label: c.short || c.name, value: c.progress ? c.progress.charAt(0).toUpperCase() + c.progress.slice(1) : "Not started" })) },
      }
      // "Compare UrbanPiper with LimeTray Merge": the two tools side by side.
      const short = shortNames(tools.map((x) => x.name))
      const full = tools.filter((_, i) => t.toLowerCase().includes(short[i].toLowerCase()))
      const named = full.length >= 2 ? full : tools.filter((x) => t.toLowerCase().includes(x.name.toLowerCase().split(/[ -]/)[0]))
      if (/compare/.test(t) && named.length >= 2) {
        const at = (x: Tool) => { const i = t.toLowerCase().indexOf(short[tools.indexOf(x)].toLowerCase()); return i < 0 ? t.toLowerCase().indexOf(x.name.toLowerCase().split(/[ -]/)[0]) : i }
        const pair = [...named].sort((x, y) => at(x) - at(y)).slice(0, 2)
        const [a, b] = tableNames(pair.map((x) => x.name))
        const facts: [string, (x: Tool) => string][] = [
          ["Pricing", (x) => shortPrice(x.facts?.price)],
          ["Offer", (x) => (x.offer && /free|trial/i.test(x.offer) && x.offer !== "Free" ? x.offer.replace(/^First month/, "1st month") : "–")],
          ["How you start", shortStart],
          ["Live in", (x) => shortTime(x.facts?.time)],
          ["Works with POS", (x) => factRows(x).find((r) => r.label === "Works with POS")?.value || "–"],
          ["Active users", (x) => x.users || "–"],
          ["Support", shortSupport],
        ]
        const rows = facts.map(([label, get]) => [label, get(pair[0]), get(pair[1])])
        const differ = rows.filter((r) => r[1] !== r[2])
        // What both share goes in the message, so the table only holds what differs.
        const same = rows.filter((r) => r[1] === r[2] && r[1] !== "–")
        const shared = same.map(([label, value]) => {
          const start = pair[0].facts?.start || ""
          if (label === "How you start") return /^callback/i.test(start) ? "the partner calls you" : /^self setup/i.test(start) ? "you set it up yourself in PineOne" : `you ${lower(value)}`
          if (label === "Live in") return `you can be live in ${lower(pair[0].facts?.time || value)}`
          if (label === "Works with POS" && value === "Yes") return "it connects to your Pine Labs POS"
          return ""
        }).filter(Boolean)
        const list = shared.length > 1 ? `${shared.slice(0, -1).join(", ")} and ${shared[shared.length - 1]}` : shared[0]
        const intro = list ? `With both, ${list}.\n\n` : ""
        return {
          text: differ.length ? `${intro}Here’s where ${a} and ${b} differ:` : `${intro}${a} and ${b} match on everything I know about them.`,
          card: differ.length ? { kind: "table", output: true, head: ["", a, b], rows: differ } : undefined,
          actions: [{ label: "Compare them", tone: "primary", to: "compare" }],
          chips: [{ label: "Which one should I pick?" }],
        }
      }
      const match = tool(t)
      const other = match && tools.find((x) => x.key !== match.key)
      if (match) return {
        text: `${match.about || match.pitch}\n\nHere’s ${shortNames([match.name])[0]} at a glance:`,
        card: { kind: "kv", rows: factRows(match), footer: { logo: match.logo, label: match.name }, footerTop: true },
        actions: [{ label: "View tool", tone: "primary", to: "tool", id: match.key }],
        chips: other ? [{ label: `Compare ${short[tools.indexOf(match)]} with ${short[tools.indexOf(other)]}` }] : undefined,
      }
      return {
        text: "I can help with your growth plan: where to start, what the tools do, or where your requests are.",
        chips: [{ label: "Which challenge should I start with?" }, { label: "What’s happening with my requests?" }],
        extras: true,
      }
    },
  }
}
