import { DisclosureBrowser, type Disclosure } from '@/components/disclosure-browser'
import type { Holding } from '@/components/holdings-directory'
import currentDisclosure from '@/lib/holdings.json'
import previousHoldings from '@/lib/holdings-2025.json'
import holdings2024 from '@/lib/holdings-2024.json'

function marketCount(holdings: Holding[]) {
  return new Set(holdings.map((holding) => holding[3])).size
}

const current = currentDisclosure.rows as Holding[]
const previous = previousHoldings as Holding[]
const fy2024 = holdings2024 as Holding[]
const disclosures: [Disclosure, ...Disclosure[]] = [
  {
    year: 2026,
    source: 'https://www.cppinvestments.com/wp-content/uploads/2026/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F26.html',
    holdings: current,
    markets: marketCount(current),
    marketValue: currentDisclosure.reportedMarketValue,
    valueLabel: 'Total value',
  },
  {
    year: 2025,
    source: 'https://www.cppinvestments.com/wp-content/uploads/2025/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F25.html',
    holdings: previous,
    markets: marketCount(previous),
    marketValue: previous.reduce((total, holding) => total + holding[2], 0),
    valueLabel: 'Disclosed value',
  },
  {
    year: 2024,
    source: 'https://www.cppinvestments.com/wp-content/uploads/2024/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F24.html',
    holdings: fy2024,
    markets: marketCount(fy2024),
    marketValue: fy2024.reduce((total, holding) => total + holding[2], 0),
    valueLabel: 'Disclosed value',
  },
]

export default function Page() {
  return <DisclosureBrowser disclosures={disclosures} />
}
