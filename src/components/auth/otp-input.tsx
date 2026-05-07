"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils/cn"

function isDigit(char: string) {
  return /^[0-9]$/.test(char)
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled,
  invalid,
}: {
  length?: number
  value: string
  onChange: (value: string) => void
  onComplete?: (value: string) => void
  disabled?: boolean
  invalid?: boolean
}) {
  const refs = React.useRef<Array<HTMLInputElement | null>>([])
  const digits = React.useMemo(() => {
    const clean = value.replace(/\D/g, "").slice(0, length)
    return Array.from({ length }, (_, i) => clean[i] ?? "")
  }, [value, length])

  React.useEffect(() => {
    // autofocus first empty
    const idx = digits.findIndex((d) => d === "")
    const toFocus = idx === -1 ? length - 1 : idx
    refs.current[toFocus]?.focus()
  }, []) // run once on mount

  React.useEffect(() => {
    const clean = value.replace(/\D/g, "").slice(0, length)
    if (clean.length === length) onComplete?.(clean)
  }, [value, length, onComplete])

  const setAt = (index: number, char: string) => {
    const next = digits.slice()
    next[index] = char
    const joined = next.join("")
    onChange(joined)
  }

  const handleChange = (index: number, nextValue: string) => {
    if (!nextValue) {
      setAt(index, "")
      return
    }

    // If user pastes multiple chars into a single input (mobile autofill or paste)
    const chars = nextValue.split("").filter(isDigit)
    if (chars.length === 0) return

    const nextDigits = digits.slice()
    let writeIndex = index
    for (const c of chars) {
      if (writeIndex >= length) break
      nextDigits[writeIndex] = c
      writeIndex += 1
    }
    const joined = nextDigits.join("")
    onChange(joined)

    const focusIndex = Math.min(writeIndex, length - 1)
    refs.current[focusIndex]?.focus()
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    const key = e.key

    if (key === "ArrowLeft") {
      e.preventDefault()
      refs.current[Math.max(0, index - 1)]?.focus()
      return
    }
    if (key === "ArrowRight") {
      e.preventDefault()
      refs.current[Math.min(length - 1, index + 1)]?.focus()
      return
    }

    if (key === "Backspace") {
      if (digits[index]) {
        setAt(index, "")
      } else {
        const prev = Math.max(0, index - 1)
        setAt(prev, "")
        refs.current[prev]?.focus()
      }
      e.preventDefault()
      return
    }

    if (key === "Enter") {
      const clean = digits.join("")
      if (clean.length === length) onComplete?.(clean)
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text") ?? ""
    const clean = text.replace(/\D/g, "").slice(0, length)
    if (!clean) return
    e.preventDefault()
    onChange(clean)
    refs.current[Math.min(clean.length, length - 1)]?.focus()
  }

  return (
    <div className="relative">
      <motion.div
        className="flex items-center justify-between gap-2"
        animate={invalid ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
        transition={invalid ? { duration: 0.35, ease: "easeInOut" } : undefined}
      >
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`OTP digit ${i + 1}`}
            className={cn(
              "h-12 w-11 rounded-xl border border-border/70 bg-background/40 text-center text-lg font-semibold tabular-nums shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              invalid ? "border-destructive/70 focus-visible:ring-destructive" : "",
            )}
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            disabled={disabled}
            maxLength={length}
          />
        ))}
      </motion.div>

      <AnimatePresence>
        {invalid ? (
          <motion.p
            className="mt-2 text-sm text-destructive"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            role="alert"
          >
            Invalid or expired code. Please try again.
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

