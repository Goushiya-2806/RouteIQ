/** Loading, empty and error messages share one look. kind: 'empty' | 'error' */
export default function StateMessage({ icon: Icon, title, text, kind = 'empty', action }) {
  return (
    <div className={`state-msg ${kind}`}>
      {Icon && <Icon size={28} />}
      <strong>{title}</strong>
      {text && <p>{text}</p>}
      {action}
    </div>
  )
}

export function SkeletonList({ rows = 5 }) {
  return (
    <div>
      {Array.from({ length: rows }, (_, i) => <div key={i} className="skeleton" />)}
    </div>
  )
}
