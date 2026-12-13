import * as React from "react"

import { cn } from "@/lib/utils"
import { formatPhone } from "@/lib/formatPhone"

const TEXT_TYPES = new Set([undefined, "text", "email", "tel", "number", "url", "password"])
const FIELDS = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]):not([type=submit]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly])'

/** Keyboard "Next": Enter moves to the following text field in the same form or pop-up; on the last one Enter keeps its normal (submit) behaviour. */
function focusNextField(e: React.KeyboardEvent<HTMLInputElement>) {
  if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return
  const scope = e.currentTarget.closest("form, [role=dialog]")
  if (!scope) return
  const fields = Array.from(scope.querySelectorAll<HTMLElement>(FIELDS)).filter((el) => el.offsetParent !== null)
  const next = fields[fields.indexOf(e.currentTarget) + 1]
  if (next) { e.preventDefault(); next.focus() }
}

function Input({ className, type, value, onChange, onKeyDown, enterKeyHint, ...props }: React.ComponentProps<"input">) {
  const tel = type === "tel"
  const hint = enterKeyHint ?? (TEXT_TYPES.has(type) ? "next" : undefined)
  return (
    <input
      type={type}
      value={tel && typeof value === "string" ? formatPhone(value) : value}
      onChange={tel && onChange ? (e) => { e.target.value = formatPhone(e.target.value); onChange(e) } : onChange}
      enterKeyHint={hint}
      onKeyDown={onKeyDown ?? (enterKeyHint ? undefined : focusNextField)}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base text-foreground transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
