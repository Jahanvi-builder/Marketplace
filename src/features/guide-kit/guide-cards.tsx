
import * as React from "react"
import { CloseCircle, Cpu, Shuffle as ReiconShuffle, Ticket as ReiconTicket } from "reicon-react"
const toast = (_m: string) => {}

import type { GuideAction, GuideCard, GuideChip, HealthCheckKey, KvRow } from "./lib/guide-types"
import {
  adaptIcon,
  Battery,
  CheckCircle,
  ChevronRight,
  CreditCard,
  Download,
  Headphones,
  Printer,
  Wifi,
} from "./lib/reicon"
import { cn } from "./lib/utils"

// The reply cards from the Guide Figma ("Cards" section): key-value tables,
// option lists, device health, tickets, callback, VAS, charts. Each one is
// sized as in the design and sits inside a Guide message.

const Shuffle = adaptIcon(ReiconShuffle)
const TicketIcon = adaptIcon(ReiconTicket)
const XCircle = adaptIcon(CloseCircle)
const Software = adaptIcon(Cpu)

/** Phosphor's ArrowBendDownRight, the arrow on every follow-up chip. */
export function BendArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" className={cn("size-4 shrink-0", className)}>
      <path d="M229.66,173.66l-48,48a8,8,0,0,1-11.32-11.32L204.69,176H128A104.11,104.11,0,0,1,24,72V40a8,8,0,0,1,16,0V72a88.1,88.1,0,0,0,88,88h76.69l-34.35-34.34a8,8,0,0,1,11.32-11.32l48,48A8,8,0,0,1,229.66,173.66Z" />
    </svg>
  )
}

/** Text with **bold** spans and line breaks; a blank line starts a new paragraph. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split("\n\n")
  return (
    <div className={cn("flex flex-col gap-[22px]", className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split("\n").map((line, lineIndex) => (
            <React.Fragment key={lineIndex}>
              {lineIndex > 0 ? <br /> : null}
              {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) =>
                part.startsWith("**") && part.endsWith("**") ? (
                  <strong key={partIndex} className="font-bold">
                    {part.slice(2, -2)}
                  </strong>
                ) : (
                  <React.Fragment key={partIndex}>{part}</React.Fragment>
                )
              )}
            </React.Fragment>
          ))}
        </p>
      ))}
    </div>
  )
}

// ---- Chips and buttons ----------------------------------------------------

const CHIP = "flex w-fit items-center gap-3 rounded-3xl bg-muted px-3 py-1.5 text-left text-sm leading-5 text-foreground transition-colors hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_6%)] disabled:pointer-events-none disabled:opacity-60"

export function FollowUpChip({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" className={CHIP} onClick={onClick} disabled={disabled}>
      <span>{label}</span>
      <BendArrow />
    </button>
  )
}

/** Shuffle and Need support, under the starters and some replies. */
export function ExtraChips({
  onShuffle,
  onSupport,
  disabled,
}: {
  onShuffle: () => void
  onSupport: () => void
  disabled?: boolean
}) {
  const base =
    "flex items-center gap-1.5 rounded-3xl px-2 py-1.5 text-sm leading-5 text-foreground transition-colors disabled:pointer-events-none disabled:opacity-60"
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" className={cn(base, "bg-purple-600/10 hover:bg-purple-600/15")} onClick={onShuffle} disabled={disabled}>
        <Shuffle className="size-[18px]" />
        Shuffle
      </button>
      <button type="button" className={cn(base, "bg-green-600/10 hover:bg-green-600/15")} onClick={onSupport} disabled={disabled}>
        <Headphones className="size-[18px]" />
        Need support
      </button>
    </div>
  )
}

export function GuideChips({
  chips,
  onChip,
  disabled,
}: {
  chips: GuideChip[]
  onChip: (chip: GuideChip) => void
  disabled?: boolean
}) {
  return (
    <div className="flex flex-col gap-3">
      {chips.map((chip) => (
        <FollowUpChip key={chip.label} label={chip.label} onClick={() => onChip(chip)} disabled={disabled} />
      ))}
    </div>
  )
}

const ACTION_TONE: Record<NonNullable<GuideAction["tone"]>, string> = {
  neutral: "bg-muted text-foreground hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_6%)]",
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  support: "bg-green-600/10 text-foreground hover:bg-green-600/15",
  danger: "bg-red-600/10 text-red-600 hover:bg-red-600/15 dark:text-red-400",
}

/** Pill buttons under a reply, e.g. Create a ticket / Edit details / Cancel. */
export function GuideActions({
  actions,
  layout = "stack",
  onAction,
  disabled,
}: {
  actions: GuideAction[]
  layout?: "stack" | "row"
  onAction: (action: GuideAction) => void
  disabled?: boolean
}) {
  return (
    <div className={cn("flex gap-2", layout === "row" ? "flex-row flex-wrap gap-4" : "flex-col")}>
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          disabled={disabled}
          onClick={() => onAction(action)}
          className={cn(
            "flex h-8 items-center justify-center gap-2 rounded-full px-4 text-sm leading-5 whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-60",
            layout === "row" ? "min-w-[130px]" : "w-48",
            ACTION_TONE[action.tone ?? "neutral"]
          )}
        >
          {action.icon === "ticket" ? <TicketIcon className="size-4" /> : null}
          <RichText text={action.label} />
        </button>
      ))}
    </div>
  )
}

// ---- Cards ----------------------------------------------------------------

const CARD = "overflow-hidden rounded-lg border border-muted bg-card"
const ROW = "flex h-10 items-center gap-2.5 border-b border-muted px-2 text-sm leading-5 last:border-b-0"

function KvRows({ rows }: { rows: KvRow[] }) {
  return (
    <>
      {rows.map((row) => (
        <div key={row.label} className={ROW}>
          <span className="min-w-0 flex-1 font-medium text-foreground">{row.label}</span>
          <span
            className={cn(
              "shrink-0 text-right font-bold text-foreground tabular-nums",
              row.link && "underline underline-offset-2"
            )}
          >
            {row.value}
          </span>
        </div>
      ))}
    </>
  )
}

function DeviceImage() {
  return (
    <div className="flex h-[70px] items-center justify-center border-b border-muted p-2">
      <img src="/guide/pos-terminal.png" alt="PAX A910 terminal" width={56} height={42} className="h-[42px] w-[56px] object-contain" />
    </div>
  )
}

const HEALTH: Record<HealthCheckKey, { label: string; Icon: typeof Battery }> = {
  battery: { label: "Battery", Icon: Battery },
  printer: { label: "Printer", Icon: Printer },
  software: { label: "Software", Icon: Software },
  connectivity: { label: "Connectivity", Icon: Wifi },
}

function HealthCard({ checks }: { checks: { key: HealthCheckKey; ok: boolean }[] }) {
  return (
    <div className={cn(CARD, "w-[194px]")}>
      <DeviceImage />
      {checks.map(({ key, ok }) => {
        const { label, Icon } = HEALTH[key]
        return (
          <div key={key} className={cn(ROW, "pl-3")}>
            <Icon className="size-5 shrink-0 text-foreground" />
            <span className="flex-1 font-medium text-foreground">{label}</span>
            {ok ? (
              <CheckCircle weight="fill" className="size-5 text-green-600" aria-label="OK" />
            ) : (
              <XCircle weight="fill" className="size-5 text-red-600" aria-label="Needs attention" />
            )}
          </div>
        )
      })}
      <div className="p-2">
        <button
          type="button"
          onClick={() => toast("Health report downloaded", { description: "POS 4287664 · 25 Sept, 12:36 PM" })}
          className="flex h-9 w-full items-center justify-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <Download className="size-4" />
          Download report
        </button>
      </div>
    </div>
  )
}

function OptionsCard({ options, onPick, disabled }: { options: string[]; onPick: (option: string) => void; disabled?: boolean }) {
  return (
    <div className="flex w-[194px] flex-col overflow-hidden rounded-lg bg-muted">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          disabled={disabled}
          onClick={() => onPick(option)}
          className="flex h-[35px] items-center justify-between gap-2 border-b border-card px-3 text-left text-sm leading-5 text-foreground transition-colors last:border-b-0 hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_6%)] disabled:pointer-events-none"
        >
          <span className="truncate">{option}</span>
          <ChevronRight className="size-4 shrink-0" />
        </button>
      ))}
    </div>
  )
}

// Store: any status other than Resolved shows in the yellow "open" chip (e.g. Requested, Setup started).
function TicketCard({ status, title, when }: { status: string; title: string; when: string }) {
  return (
    <a
      href="/support/issues"
      className="flex w-[274px] max-w-full flex-col gap-2 rounded-lg border border-muted bg-card p-3 transition-colors hover:bg-muted/40"
    >
      <span className="flex items-center justify-between">
        <span
          className={cn(
            "rounded-full px-2 text-xs leading-5",
            status !== "Resolved"
              ? "bg-yellow-300/70 text-yellow-900 dark:bg-yellow-400/20 dark:text-yellow-200"
              : "bg-green-600/10 text-green-700 dark:text-green-400"
          )}
        >
          {status}
        </span>
        <ChevronRight className="size-4 text-foreground" />
      </span>
      <span className="text-sm leading-5 text-foreground">{title}</span>
      <span className="text-xs leading-4 text-muted-foreground">{when}</span>
    </a>
  )
}

function CallbackCard() {
  return (
    <div className="flex w-[317px] max-w-full items-center gap-2.5 rounded-xl border border-muted bg-card p-4">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
        <img src="/guide/support-agent.png" alt="" fill sizes="64px" className="object-cover object-top" />
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-sm leading-5 font-medium text-foreground">Callback request created</p>
        <p className="text-xs leading-4 text-muted-foreground">
          Support team will follow up through the available support channel within 1-2 hrs
        </p>
      </div>
    </div>
  )
}

function NoticeCard({
  tone,
  text,
  actions,
  onAction,
  disabled,
}: {
  tone: "vas" | "success"
  text: string
  actions?: GuideAction[]
  onAction?: (action: GuideAction) => void
  disabled?: boolean
}) {
  return (
    <div className="flex w-[298px] max-w-full flex-col gap-3 rounded-xl border border-muted bg-card p-3">
      {tone === "vas" ? (
        <span className="flex size-8 items-center justify-center rounded-md bg-indigo-600/10 text-indigo-600 dark:text-indigo-300">
          <CreditCard weight="fill" className="size-4" />
        </span>
      ) : (
        <CheckCircle weight="fill" className="size-5 text-green-600" />
      )}
      <RichText text={text} className="text-sm leading-5 text-foreground lg:leading-[19px]" />
      {actions?.length ? (
        <div className="flex gap-4">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              disabled={disabled}
              onClick={() => onAction?.(action)}
              className={cn(
                "h-8 flex-1 rounded-md text-sm leading-5 transition-colors disabled:pointer-events-none disabled:opacity-60",
                ACTION_TONE[action.tone ?? "neutral"]
              )}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function MethodsTable({ rows }: { rows: { method: string; count: number; amount: string }[] }) {
  return (
    <div className={cn(CARD, "w-[276px]")}>
      <div className="grid h-10 grid-cols-[1fr_auto_auto] items-center gap-4 bg-muted px-2 text-sm leading-5 text-foreground">
        <span>Method</span>
        <span className="text-right">Transaction</span>
        <span className="w-[60px] text-right">Amount</span>
      </div>
      {rows.map((row) => (
        <div key={row.method} className="grid h-10 grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-muted px-2 text-sm leading-5 text-foreground tabular-nums last:border-b-0">
          <span>{row.method}</span>
          <span className="text-right">{row.count}</span>
          <span className="w-[60px] text-right">{row.amount}</span>
        </div>
      ))}
    </div>
  )
}

function GridTable({ head, rows }: { head: string[]; rows: string[][] }) {
  const cols = { gridTemplateColumns: `minmax(0,1fr) repeat(${head.length - 1}, auto)` }
  return (
    <div className={cn(CARD, "w-[304px] max-w-full")}>
      <div className="grid h-10 items-center gap-4 bg-muted px-2 text-sm leading-5 text-foreground" style={cols}>
        {head.map((h, i) => <span key={i} className={i ? "text-right" : "truncate"}>{h}</span>)}
      </div>
      {rows.map((row) => (
        <div key={row[0]} className="grid min-h-10 items-center gap-4 border-b border-muted px-2 py-2.5 text-sm leading-5 text-foreground tabular-nums last:border-b-0" style={cols}>
          {row.map((c, i) => <span key={i} className={i ? "text-right whitespace-nowrap" : "min-w-0"}>{c}</span>)}
        </div>
      ))}
    </div>
  )
}

// PineOne's agent output table (components/outputs/blocks/table-block.tsx): small caps
// headers, left aligned cells, the first column in medium weight.
const SECTION_LABEL = "text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase"
function OutputTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-muted">{head.map((h, i) => <th key={i} className={cn(SECTION_LABEL, "border-b border-border px-3 py-2.5 sm:px-4")}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-border last:border-0">
              {row.map((c, i) => <td key={i} className={cn("px-3 py-3 text-foreground sm:px-4", i === 0 && "font-medium")}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- One card, by kind ----------------------------------------------------

export function GuideCardView({
  card,
  active,
  actions,
  onAction,
  onPick,
  onDevices,
}: {
  card: GuideCard
  /** Only the latest reply can still be acted on. */
  active: boolean
  actions?: GuideAction[]
  onAction: (action: GuideAction) => void
  onPick: (option: string) => void
  onDevices: (selected: string[]) => void
}) {
  switch (card.kind) {
    case "kv":
      return (
        <div className={cn(CARD, "w-[304px] max-w-full")}>
          {/* Store tool facts name the tool first, so its logo row sits on top. */}
          {card.footer && card.footerTop ? (
            <div className="flex items-center gap-2.5 border-b border-muted py-3 pr-2 pl-2.5 text-sm leading-5 font-medium text-foreground">
              <img src={card.footer.logo} alt="" width={16} height={16} className="size-4" />
              {card.footer.label}
            </div>
          ) : null}
          <KvRows rows={card.rows} />
          {card.footer && !card.footerTop ? (
            <div className="flex items-center gap-2.5 border-t border-muted py-3 pr-2 pl-2.5 text-sm leading-5 font-medium text-foreground">
              <img src={card.footer.logo} alt="" width={16} height={16} className="size-4" />
              {card.footer.label}
            </div>
          ) : null}
        </div>
      )
    case "options":
      return <OptionsCard options={card.options} onPick={onPick} disabled={!active} />
    case "health":
      return <HealthCard checks={card.checks} />
    case "device":
      return (
        <div className={cn(CARD, "w-[194px]")}>
          <DeviceImage />
          <KvRows rows={card.rows} />
        </div>
      )
    case "ticket-draft":
      return (
        <div className={cn(CARD, "w-[304px] max-w-full")}>
          <DeviceImage />
          <p className="border-b border-muted px-2 py-2.5 text-sm leading-5 text-foreground">{card.title}</p>
          <KvRows rows={card.rows} />
        </div>
      )
    case "ticket":
      return <TicketCard status={card.status} title={card.title} when={card.when} />
    case "callback":
      return <CallbackCard />
    case "vas":
      return (
        <NoticeCard
          tone="vas"
          text="To accept payments from international cards you need to enable the “**International Card**” value aided service (VAS)."
          actions={active ? actions : undefined}
          onAction={onAction}
        />
      )
    case "success":
      return <NoticeCard tone="success" text={card.text} />
    case "methods":
      return <MethodsTable rows={card.rows} />
    case "table":
      return card.output ? <OutputTable head={card.head} rows={card.rows} /> : <GridTable head={card.head} rows={card.rows} />
    case "txn":
      return (
        <div className="flex w-fit flex-col gap-3 rounded-lg bg-muted px-3 py-3 text-sm leading-5 text-foreground">
          {card.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      )
  }
}
