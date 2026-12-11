const STEPS = ['CREATED', 'ASSIGNED', 'PICKED_UP', 'OUT_FOR_DELIVERY', 'ARRIVED', 'DELIVERED']

export default function StatusTimeline({ status }) {
  const current = STEPS.indexOf(status)
  return (
    <ol style={{ listStyle: 'none', padding: 0 }}>
      {STEPS.map((s, i) => (
        <li key={s} style={{ opacity: i <= current ? 1 : 0.4, margin: '6px 0' }}>
          {i <= current ? '●' : '○'} {s.replaceAll('_', ' ')}
        </li>
      ))}
    </ol>
  )
}
