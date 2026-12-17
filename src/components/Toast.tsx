import { useEffect, useRef } from 'react'

interface ToastProps {
  message: string
  visible: boolean
  onDismiss: () => void
}

export default function Toast({ message, visible, onDismiss }: ToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)

    if (!visible) return

    timerRef.current = setTimeout(() => {
      onDismiss()
    }, 4500)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [visible, onDismiss])

  if (!visible) return null

  return (
    <div
      className="fixed bottom-5 right-5 z-50 bg-charcoal text-white text-sm px-5 py-3.5 rounded-2xl shadow-xl border border-white/10 max-w-sm"
      role="status"
      aria-live="polite"
    >
      <p>{message}</p>
    </div>
  )
}
