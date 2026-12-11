import { CheckCircle2, XCircle } from 'lucide-react'
import useToastStore from '../store/useToastStore.js'

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  const dismiss = useToastStore((s) => s.dismiss)
  return (
    <div className="toaster" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`} onClick={() => dismiss(t.id)}>
          {t.type === 'success' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  )
}
