import { DisclosureBrowser, type Disclosure } from '@/components/disclosure-browser'
import type { Holding } from '@/components/holdings-directory'
import currentDisclosure from '@/lib/holdings.json'
import previousHoldings from '@/lib/holdings-2025.json'

function marketCount(holdings: Holding[]) {
  return new Set(holdings.map((holding) => holding[3])).size
}

const current = currentDisclosure.rows as Holding[]
const previous = previousHoldings as Holding[]
const disclosures: [Disclosure, Disclosure] = [
  {
    year: 2026,
    source: 'https://www.cppinvestments.com/wp-content/uploads/2026/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F26.html',
    holdings: current,
    markets: marketCount(current),
    marketValue: currentDisclosure.reportedMarketValue,
    valueLabel: 'Total exposure',
  },
  {
    year: 2025,
    source: 'https://www.cppinvestments.com/wp-content/uploads/2025/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F25.html',
    holdings: previous,
    markets: marketCount(previous),
    marketValue: previous.reduce((total, holding) => total + holding[2], 0),
    valueLabel: 'Disclosed value',
  },
]

export default function Page() {
  return <DisclosureBrowser disclosures={disclosures} />
}
