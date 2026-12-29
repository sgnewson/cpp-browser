import { ArrowUpRight, CalendarDays, Layers3 } from 'lucide-react'
import { HoldingsDirectory, type Holding } from '@/components/holdings-directory'
import disclosure from '@/lib/holdings.json'

const source = 'https://www.cppinvestments.com/wp-content/uploads/2026/05/Foreign-Publicly-Traded-Equity-Holdings_ibfs-Q4F26.html'
const rows = disclosure.rows as Holding[]
const number = new Intl.NumberFormat('en-CA')
const markets = new Set(rows.map((row) => row[3])).size

export default function Page() {
  return (
    <>
      <header className="border-b bg-card">
        <div className="shell flex min-h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-5" aria-hidden="true" />
            </span>
            <span className="font-semibold tracking-tight">Equity Ledger</span>
          </div>
          <a href={source} target="_blank" rel="noreferrer" className="source-link inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium">
            Original disclosure <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>
      <main className="shell py-5 sm:py-8">
        <section aria-labelledby="report-title" className="report-cover rounded-2xl">
          <div className="report-intro">
            <p className="report-kicker font-mono"><span aria-hidden="true" /> CPP INVESTMENTS <span className="report-separator" aria-hidden="true">/</span> FY2026</p>
            <h1 id="report-title" className="text-balance">Foreign Publicly<br className="hidden lg:block" /> Traded Equities</h1>
            <p className="report-description text-pretty">Explore CPP Investments&apos; disclosed exposure to publicly traded equities outside Canada.</p>
            <p className="report-date"><CalendarDays className="size-4 shrink-0" aria-hidden="true" /> As at March 31, 2026</p>
          </div>
          <dl className="report-stats">
            <div><dt>Disclosed holdings</dt><dd>{number.format(rows.length)}</dd></div>
            <div><dt>Countries and markets</dt><dd>{number.format(markets)}</dd></div>
            <div><dt>Total equity exposure</dt><dd>C${(disclosure.reportedMarketValue / 1000).toFixed(2)}B</dd></div>
          </dl>
        </section>
        <HoldingsDirectory holdings={rows} />
        <footer className="flex flex-col gap-1 border-t py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Source: CPP Investments, fiscal year ended March 31, 2026.</p>
          <p>Share counts and market values are shown as reported.</p>
        </footer>
      </main>
    </>
  )
}
