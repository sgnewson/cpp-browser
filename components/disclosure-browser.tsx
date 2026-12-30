'use client'

import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { HoldingsDirectory, type Holding } from './holdings-directory'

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

  return (
    <>
      <main className="shell py-5 sm:py-8">
        <section aria-labelledby="report-title" className="report-cover rounded-2xl">
          <div className="report-intro">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="report-kicker font-mono"><span aria-hidden="true" /> CPP INVESTMENTS</p>
              <div className="report-years-wrap">
                <div className="report-years font-mono" role="group" aria-label="Fiscal year">
                  {disclosures.map((disclosure) => (
                    <button key={disclosure.year} type="button" aria-pressed={selected.year === disclosure.year} disabled={!ready} onClick={() => setSelected(disclosure)}>
                      FY{disclosure.year}
                    </button>
                  ))}
                </div>
                <a href={selected.source} target="_blank" rel="noreferrer" className="source-link-green">
                  Original disclosure <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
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
        <HoldingsDirectory holdings={selected.holdings} year={selected.year} disclosureDate={date} />
        <footer className="border-t py-5 text-sm text-muted-foreground">
          <p>Source: CPP Investments, FY{selected.year}.</p>
        </footer>
      </main>
    </>
  )
}
