'use client'

import { ArrowUpRight, CalendarDays, Layers3 } from 'lucide-react'
import { useMemo, useState, useSyncExternalStore } from 'react'
import { HoldingsDirectory, holdingKey, type Holding } from './holdings-directory'

export type Disclosure = {
  year: number
  source: string
  holdings: Holding[]
  markets: number
  marketValue: number
  valueLabel: string
}

const number = new Intl.NumberFormat('en-CA')
const subscribe = () => () => {}

export function DisclosureBrowser({ disclosures }: { disclosures: [Disclosure, ...Disclosure[]] }) {
  const [selected, setSelected] = useState(disclosures[0])
  const ready = useSyncExternalStore(subscribe, () => true, () => false)
  const date = `March 31, ${selected.year}`
  const history = useMemo(() => {
    const previous = new Map(disclosures.find(({ year }) => year === 2025)?.holdings.map((row) => [holdingKey(row), row[2]]))
    const comparisons = new Map<string, readonly [number, number]>()
    for (const row of disclosures.find(({ year }) => year === 2026)?.holdings ?? []) {
      const key = holdingKey(row)
      const prior = previous.get(key)
      if (prior !== undefined) comparisons.set(key, [prior, row[2]])
    }
    return comparisons
  }, [disclosures])

  return (
    <>
      <header className="border-b bg-card">
        <div className="shell flex min-h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-5" aria-hidden="true" />
            </span>
            <span className="font-semibold tracking-tight">CPP Browser</span>
          </div>
          <a href={selected.source} target="_blank" rel="noreferrer" className="source-link inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium">
            Original disclosure <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>
      <main className="shell py-5 sm:py-8">
        <section aria-labelledby="report-title" className="report-cover rounded-2xl">
          <div className="report-intro">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="report-kicker font-mono"><span aria-hidden="true" /> CPP INVESTMENTS</p>
              <div className="report-years font-mono" role="group" aria-label="Fiscal year">
                {disclosures.map((disclosure) => (
                  <button key={disclosure.year} type="button" aria-pressed={selected.year === disclosure.year} disabled={!ready} onClick={() => setSelected(disclosure)}>
                    FY{disclosure.year}
                  </button>
                ))}
              </div>
            </div>
            <h1 id="report-title" className="text-balance">Foreign Publicly<br className="hidden lg:block" /> Traded Equities</h1>
            <p className="report-date"><CalendarDays className="size-4 shrink-0" aria-hidden="true" /> {date}</p>
          </div>
          <dl className="report-stats">
            <div><dt>Holdings</dt><dd>{number.format(selected.holdings.length)}</dd></div>
            <div><dt>Markets</dt><dd>{number.format(selected.markets)}</dd></div>
            <div><dt>{selected.valueLabel}</dt><dd>C${(selected.marketValue / 1000).toFixed(2)}B</dd></div>
          </dl>
        </section>
        <HoldingsDirectory holdings={selected.holdings} year={selected.year} disclosureDate={date} history={history} />
        <footer className="border-t py-5 text-sm text-muted-foreground">
          <p id="exposure-note">Exposure % compares CPP&apos;s reported share exposure with issuer-reported shares outstanding near year-end. It can include derivatives and does not measure direct ownership. Estimates are shown only where a share count was verified.</p>
          <p className="mt-2">Source: CPP Investments, FY{selected.year}.</p>
        </footer>
      </main>
    </>
  )
}
