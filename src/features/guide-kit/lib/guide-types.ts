export type HealthCheckKey = "battery" | "printer" | "software" | "connectivity"

export type GuideCard =
  | { kind: "kv"; rows: KvRow[]; footer?: { logo: string; label: string } }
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
