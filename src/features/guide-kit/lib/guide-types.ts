export type HealthCheckKey = "battery" | "printer" | "software" | "connectivity"

export type GuideCard =
  | { kind: "kv"; rows: KvRow[]; footer?: { logo: string; label: string }; footerTop?: boolean }
  | { kind: "options"; options: string[] }
  | { kind: "health"; checks: { key: HealthCheckKey; ok: boolean }[] }
  | { kind: "device"; rows: KvRow[] }
  | { kind: "ticket-draft"; title: string; rows: KvRow[] }
  | { kind: "ticket"; status: string; title: string; when: string }
  | { kind: "callback" }
  | { kind: "vas" }
  | { kind: "success"; text: string }
  | { kind: "devices"; devices: string[]; selected: string[] }
  | { kind: "methods"; rows: { method: string; count: number; amount: string }[] }
  /** Same look as the methods table, with any headers: first column left, the rest right. */
  | { kind: "table"; head: string[]; rows: string[][]; /** PineOne agent output table, for comparisons. */ output?: boolean }
  | { kind: "txn"; lines: string[] }
  | { kind: "donut" }
  | { kind: "trend" }

export type KvRow = { label: string; value: string; link?: boolean }

/** A follow-up the merchant can tap; it's sent as their next message. */
export type GuideChip = {
  label: string
  /** Handled by the chat surface instead of being answered. */
  effect?: "resolved" | "new-topic" | "shuffle" | "support"
}

export type GuideAction = {
  label: string
  tone?: "neutral" | "primary" | "support" | "danger"
  icon?: "ticket"
  /** Pine Store only: the page this button moves to (a challenge, compare, In progress, a tool). */
  to?: "challenge" | "compare" | "requests" | "plan" | "tool"
  id?: string
}

export type GuideReply = {
  text?: string
  /** Secondary line under the text, in muted grey. */
  note?: string
  tone?: "danger"
  card?: GuideCard
  /** Option lists and pickers disappear once the merchant moves on. */
  ephemeralCard?: boolean
  chips?: GuideChip[]
  actions?: GuideAction[]
  actionsLayout?: "stack" | "row" | "card"
  /** The Shuffle and Need support row under the chips. */
  extras?: boolean
}

// PineOne's empty-state starters and support opener (Pine-one lib/guide/guide-script.ts), unchanged.
export const STARTER_POOL = [
  "What’s my total sales today",
  "How many transactions failed today",
  "Where is my last settlement",
  "Give me transaction trends",
  "Show my payment method split",
  "Check my payment failures for the past 3 hours",
  "Find a transaction by ID",
  "Show today’s sales by payment method",
  "Aaj ka total collection kitna hai?",
  "How am I doing in comparison to other business",
]
export const SUPPORT_OPENER = "I need support assistance on a Pine product or service"
