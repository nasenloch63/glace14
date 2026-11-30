"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { dispatchStudioToast } from "@/components/dissolve-toast"

interface CopyButtonProps {
  value: string
  label: string
  toastText: string
}

export function CopyButton({ value, label, toastText }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = value
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }

    setCopied(true)
    dispatchStudioToast(toastText)
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      title={label}
      className={`relative inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-[border-color,background-color,color,transform] duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
        copied
          ? "border-[#0b0b0b] bg-[#0b0b0b] text-[#fafaf9]"
          : "border-black/[0.1] bg-white/80 text-[#555555] hover:border-black/30 hover:text-[#0b0b0b]"
      }`}
    >
      <Copy
        aria-hidden="true"
        className={`absolute size-3.5 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          copied ? "scale-50 opacity-0" : "scale-100 opacity-100"
        }`}
      />
      <Check
        aria-hidden="true"
        className={`absolute size-3.5 stroke-[2.5] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          copied ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      />
    </button>
  )
}
