import * as React from "react"
// Pulls in every stylesheet the real app loads, so the sheet shows Guide exactly as the Store renders it.
import "../../app/App.jsx"
import { ExtraChips, GuideActions, GuideCardView, GuideChips, RichText } from "./guide-cards"
import { cn } from "./lib/utils"
import { GALLERY } from "./gallery-data"

// ?sheet=guide: every Guide reply piece, built from PineOne's components, for checking against PineOne.
function Reply({ reply }: { reply: any }) {
  const actionsBelow = reply.actions && reply.actionsLayout !== "card"
  return (
    <div className="flex flex-col items-start">
      {reply.text ? (<div className={cn("px-3 py-2 text-base leading-6 lg:text-sm lg:leading-[22.75px]", reply.tone === "danger" ? "text-red-600" : "text-foreground")}><RichText text={reply.text} />{reply.note ? <p className="mt-[22px] text-muted-foreground">{reply.note}</p> : null}</div>) : null}
      {reply.card ? (<div className={cn("max-w-full px-2", reply.text && "pt-1")}><GuideCardView card={reply.card} active actions={reply.actionsLayout === "card" ? reply.actions : undefined} onAction={() => {}} onPick={() => {}} onDevices={() => {}} /></div>) : null}
      {(reply.chips?.length || actionsBelow || reply.extras) ? (<div className="flex flex-col gap-3 px-2 py-3">
        {actionsBelow ? <GuideActions actions={reply.actions} layout={reply.actionsLayout === "row" ? "row" : "stack"} onAction={() => {}} /> : null}
        {reply.chips?.length ? <GuideChips chips={reply.chips} onChip={() => {}} /> : null}
        {reply.extras ? <ExtraChips onShuffle={() => {}} onSupport={() => {}} /> : null}
      </div>) : null}
    </div>
  )
}

export default function GuideSheet() {
  return (
    <div className="mp-shell">
      <div className="pine-guide flex flex-wrap gap-4 bg-background p-4">
        {GALLERY.map((g) => (
          <section key={g.name} data-item={g.name} className="guide-scope w-[520px] rounded-xl bg-card p-2 text-foreground">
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
