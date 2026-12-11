/** One summary number. "tone" is a CSS colour used for the icon and the small caption. */
export default function KpiCard({ icon: Icon, label, value, caption, tone = 'var(--cyan)' }) {
  return (
    <div className="kpi">
      <div className="kpi-icon" style={{ color: tone, borderColor: `${tone}55`, background: `${tone}18` }}>
        <Icon size={24} />
      </div>
      <div className="kpi-body">
        <span>{label}</span>
        <strong>{value}</strong>
        {caption && <small style={{ color: tone }}>{caption}</small>}
      </div>
    </div>
  )
}
