const number = new Intl.NumberFormat('en-CA')

export function HoldingValueHistory({ values }: { values: readonly [number, number] | undefined }) {
  if (!values) return <span className="history-unavailable">No comparison</span>

  const [previous, current] = values
  const max = Math.max(previous, current, 1)
  const y = (value: number) => 19 - (value / max) * 15
  const description = `FY2025 C$${number.format(previous)}M to FY2026 C$${number.format(current)}M`

  return (
    <svg className="holding-sparkline" width="64" height="23" viewBox="0 0 64 23" role="img" aria-label={description}>
      <title>{description}</title>
      <path d="M4 19H60" stroke="currentColor" opacity=".22" />
      <line x1="4" y1={y(previous)} x2="60" y2={y(current)} stroke="currentColor" strokeWidth="1.5" />
      <circle cx="4" cy={y(previous)} r="2" fill="currentColor" />
      <circle cx="60" cy={y(current)} r="2" fill="currentColor" />
    </svg>
  )
}
