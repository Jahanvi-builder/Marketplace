import * as React from "react"

import { ExtraChips, FollowUpChip, GuideActions, GuideCardView, GuideChips, RichText } from "./guide-cards"
import { GuideComposer } from "./guide-composer"
import { STARTER_POOL, SUPPORT_OPENER, type GuideAction, type GuideChip, type GuideReply } from "./lib/guide-types"
import { ArrowLeft, PanelLeft, Plus, X } from "./lib/reicon"
import { cn } from "./lib/utils"

// Guide for Pine Store. The panel, header, empty state, messages, chips, cards
// and composer are copied from PineOne (Pine-one repo: components/guide/*) so
// Guide looks the same here as everywhere else in PineOne, landing included.
// Only the script belongs to the Store: like PineOne's page launches, Ask Guide
// on a Store page sends one question that fits that page, and Guide answers it.

export type StoreGuideScript = {
  /** Sent for the merchant when Guide is opened from a Store page. None: PineOne's normal landing. */
  opener?: string
  reply: (text: string) => GuideReply
}

type GuideMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "guide"; reply: GuideReply }
  | { id: string; role: "thinking" }

const MERCHANT_FIRST_NAME = "Krishnan"
let messageCount = 0
const nextId = () => `g${(messageCount += 1)}`

export function StoreGuidePanel({
  open,
  script,
  launchKey,
  onClose,
  onAction,
}: {
  open: boolean
  script: StoreGuideScript
  /** Changes on every open, so each open starts from the screen it came from. */
  launchKey: number
  onClose: () => void
  /** Returns true when the Store handled the button (it moves the page). */
  onAction?: (action: GuideAction) => boolean
}) {
  const [hasOpened, setHasOpened] = React.useState(false)
  if (open && !hasOpened) setHasOpened(true)

  React.useEffect(() => {
    document.documentElement.dataset.guideOpen = open ? "true" : "false"
    return () => {
      delete document.documentElement.dataset.guideOpen
    }
  }, [open])

  if (!hasOpened) return null
  return (
    <aside
      aria-label="Guide"
      hidden={!open}
      className="pine-guide fixed inset-0 z-50 flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-card animate-in slide-in-from-right-8 duration-200 lg:inset-y-auto lg:top-3 lg:right-3 lg:bottom-3 lg:left-auto lg:h-auto lg:w-[480px] lg:rounded-xl xl:w-[520px]"
    >
      {/* Gradient edge in place of the plain border. */}
      <span aria-hidden="true" className="guide-panel-edge hidden lg:block" />
      <StoreGuideChat key={launchKey} script={script} onClose={onClose} onAction={onAction} />
    </aside>
  )
}

function StoreGuideChat({ script, onClose, onAction }: { script: StoreGuideScript; onClose: () => void; onAction?: (action: GuideAction) => boolean }) {
  const [messages, setMessages] = React.useState<GuideMessage[]>([])
  const [busy, setBusy] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const empty = messages.length === 0

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  const send = (text: string) => {
    if (busy || !text.trim()) return
    const thinking = nextId()
    setMessages((current) => [...current, { id: nextId(), role: "user", text }, { id: thinking, role: "thinking" }])
    setBusy(true)
    window.setTimeout(() => {
      setMessages((current) => current.map((m) => (m.id === thinking ? { id: thinking, role: "guide", reply: script.reply(text) } : m)))
      setBusy(false)
    }, 900)
  }
  const onChip = (chip: GuideChip) => send(chip.label)
  const isLatest = (index: number) => index === messages.length - 1
  const support = SUPPORT_OPENER
  const [starterOffset, setStarterOffset] = React.useState(0)
  const shuffle = () => setStarterOffset((current) => (current + 3) % STARTER_POOL.length)
  const starters = [0, 1, 2].map((index) => STARTER_POOL[(starterOffset + index) % STARTER_POOL.length])

  const shuffleInChat = () => {
    if (busy) return
    const offset = (starterOffset + 3) % STARTER_POOL.length
    setStarterOffset(offset)
    setMessages((current) => [...current, { id: nextId(), role: "guide", reply: { text: "Here are a few things you can ask me", chips: [0, 1, 2].map((index) => ({ label: STARTER_POOL[(offset + index) % STARTER_POOL.length] })), extras: true } }])
  }

  // Opened from a Store page: ask that page's question straight away (PineOne does the same from Support pages).
  React.useEffect(() => {
    if (!script.opener) return
    const timer = window.setTimeout(() => send(script.opener as string), 250)
    return () => window.clearTimeout(timer)
    // Runs once per launch; the chat remounts on every launch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="guide-scope relative flex h-full min-h-0 flex-col bg-card text-foreground">
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-muted px-2 py-3 lg:border-b-0 lg:p-4">
        <div className="flex w-[76px] items-center gap-1 lg:w-20 lg:gap-2">
          <button type="button" aria-label="Back" onClick={onClose} className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-muted lg:hidden">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" aria-label="Open history" className="hidden size-9 items-center justify-center rounded-full transition-colors hover:bg-muted lg:flex">
            <PanelLeft className="size-4" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <img src={`${import.meta.env.BASE_URL}guide/guide-logo.svg`} alt="" width={30} height={30} className="-my-1 -ml-1 size-7 lg:size-[30px]" aria-hidden="true" />
          <h1 className="text-xl leading-7 font-medium tracking-[-0.4px] text-[#003434] lg:text-2xl lg:leading-8 lg:tracking-[-0.6px]">Guide</h1>
        </div>
        <div className="flex w-[76px] items-center justify-end gap-1 lg:w-20 lg:gap-2">
          <button type="button" aria-label="Open history" className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-muted lg:hidden">
            <PanelLeft className="size-4" />
          </button>
          <button type="button" aria-label="New chat" onClick={() => setMessages([])} className="flex size-9 items-center justify-center rounded-md transition-colors hover:bg-muted">
            <Plus className="size-4" />
          </button>
          <button type="button" aria-label="Close Guide" onClick={onClose} className="hidden size-9 items-center justify-center rounded-md transition-colors hover:bg-muted lg:flex">
            <X className="size-4" />
          </button>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <div ref={scrollRef} className="h-full overflow-y-auto overscroll-contain">
          {empty ? (
            <div className="flex h-full flex-col items-center justify-center gap-2.5 px-4 text-center">
              <p className="text-4xl leading-10 font-semibold tracking-tight">Hi {MERCHANT_FIRST_NAME} 👋</p>
              <p className="text-lg leading-none">How can I help with your business today?</p>
            </div>
          ) : (
            <div className="flex min-h-full flex-col justify-end gap-6 px-2 py-6">
              {messages.map((message, index) => {
                if (message.role === "user") return <UserMessage key={message.id} text={message.text} />
                if (message.role === "thinking") return <Thinking key={message.id} />
                const active = isLatest(index) && !busy
                return (
                  <GuideReplyView
                    key={message.id}
                    reply={message.reply}
                    latest={isLatest(index)}
                    active={active}
                    onChip={onChip}
                    onAction={(action) => { if (!onAction?.(action)) send(action.label) }}
                    onPick={(option) => !busy && send(option)}
                    onShuffle={shuffleInChat}
                    onSupport={() => !busy && send(support)}
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-4 p-4">
        {empty ? (
          <div className="flex flex-col gap-3">
            {starters.map((starter) => (
              <FollowUpChip key={starter} label={starter} onClick={() => send(starter)} />
            ))}
            <ExtraChips onShuffle={shuffle} onSupport={() => send(support)} />
          </div>
        ) : null}
        <GuideComposer disabled={busy} onSend={(text) => send(text)} onSendAudio={({ transcript }) => send(transcript)} />
      </div>
    </div>
  )
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-[14px] bg-muted px-3 py-2 text-base leading-6 whitespace-pre-wrap text-foreground lg:text-sm lg:leading-5">{text}</p>
    </div>
  )
}

function Thinking() {
  return (
    <div className="flex items-center gap-1 px-3 py-3" role="status" aria-label="Guide is thinking">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70" style={{ animationDelay: `${dot * 140}ms` }} />
      ))}
    </div>
  )
}

function GuideReplyView({
  reply,
  latest,
  active,
  onChip,
  onAction,
  onPick,
  onShuffle,
  onSupport,
}: {
  reply: GuideReply
  latest: boolean
  active: boolean
  onChip: (chip: GuideChip) => void
  onAction: (action: GuideAction) => void
  onPick: (option: string) => void
  onShuffle: () => void
  onSupport: () => void
}) {
  const showCard = reply.card && (!reply.ephemeralCard || latest)
  const actionsBelow = reply.actions && reply.actionsLayout !== "card"
  const hasFollowUps = latest && (reply.chips?.length || actionsBelow || reply.extras)

  return (
    <div className="flex flex-col items-start animate-in fade-in-0 slide-in-from-bottom-1 duration-200">
      {reply.text ? (
        <div className={cn("px-3 py-2 text-base leading-6 lg:text-sm lg:leading-[22.75px]", reply.tone === "danger" ? "text-red-600" : "text-foreground")}>
          <RichText text={reply.text} />
          {reply.note ? <p className="mt-[22px] text-muted-foreground">{reply.note}</p> : null}
        </div>
      ) : null}
      {showCard && reply.card ? (
        <div className={cn("max-w-full px-2", reply.text && "pt-1")}>
          <GuideCardView
            card={reply.card}
            active={active}
            actions={reply.actionsLayout === "card" ? reply.actions : undefined}
            onAction={onAction}
            onPick={onPick}
            onDevices={() => {}}
          />
        </div>
      ) : null}
      {hasFollowUps ? (
        <div className="flex flex-col gap-3 px-2 py-3">
          {actionsBelow && reply.actions ? (
            <GuideActions actions={reply.actions} layout={reply.actionsLayout === "row" ? "row" : "stack"} onAction={onAction} disabled={!active} />
          ) : null}
          {reply.chips?.length ? <GuideChips chips={reply.chips} onChip={onChip} disabled={!active} /> : null}
          {reply.extras ? <ExtraChips onShuffle={onShuffle} onSupport={onSupport} disabled={!active} /> : null}
        </div>
      ) : null}
    </div>
  )
}
