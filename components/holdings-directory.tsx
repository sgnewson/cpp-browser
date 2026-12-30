'use client'

import { ArrowDown, ArrowDownUp, ArrowUp, ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { getExposure } from '@/lib/holding-exposure'
import { HoldingValueHistory } from './holding-value-history'

export type Holding = [company: string, shares: number, marketValue: number, country: string]

const pageSize = 12
const number = new Intl.NumberFormat('en-CA')
const collator = new Intl.Collator('en-CA', { sensitivity: 'base' })
const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ')
const subscribe = () => () => {}
const countryName = (name: string) => name.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase()).replace(' Of ', ' of ')
const columns = [
  { key: 0, name: 'Company name', unit: '' },
  { key: 3, name: 'Country of exposure', unit: '' },
  { key: 2, name: 'Market value', unit: '(CAD)' },
] as const

type Sort = { key: 0 | 2 | 3; direction: 1 | -1 }

export const holdingKey = ([company, , , country]: Holding) => `${company.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')}|${country}`

export function HoldingsDirectory({ holdings, year, disclosureDate, history }: { holdings: Holding[]; year: number; disclosureDate: string; history: ReadonlyMap<string, readonly [number, number]> }) {
  const [query, setQuery] = useState('')
  const [pagination, setPagination] = useState({ year, page: 0 })
  if (pagination.year !== year) setPagination({ year, page: 0 })
  const page = pagination.year === year ? pagination.page : 0
  const setPage = (page: number) => setPagination({ year, page })
  const [sort, setSort] = useState<Sort | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const ready = useSyncExternalStore(subscribe, () => true, () => false)
  const indexed = useMemo(() => holdings.map((holding, index) => ({ holding, index, search: normalize(holding[0]) })), [holdings])
  const term = normalize(query)
  const matches = useMemo(() => {
    const results = term ? indexed.filter((entry) => entry.search.includes(term)) : [...indexed]
    if (sort) {
      results.sort((a, b) => {
        const left = a.holding[sort.key]
        const right = b.holding[sort.key]
        return sort.direction * (typeof left === 'number' && typeof right === 'number' ? left - right : collator.compare(String(left), String(right)))
      })
    }
    return results
  }, [indexed, sort, term])
  const pageCount = Math.ceil(matches.length / pageSize)
  const start = page * pageSize
  const visible = matches.slice(start, start + pageSize)

  function updateQuery(value: string) {
    setQuery(value)
    setPage(0)
  }

  function clearQuery() {
    updateQuery('')
    searchInput.current?.focus()
  }

  function sortBy(key: Sort['key']) {
    setSort((current) => ({ key, direction: current?.key === key ? (current.direction === 1 ? -1 : 1) : (key === 2 ? -1 : 1) }))
    setPage(0)
  }

  return (
    <section aria-labelledby="holdings-title" className="directory">
      <div className="directory-heading">
        <div>
          <h2 id="holdings-title">Equity holdings</h2>
          <p id="match-count" role="status" className="text-sm text-muted-foreground">
            {term ? `${number.format(matches.length)} of ${number.format(holdings.length)} holdings` : `${number.format(holdings.length)} holdings`}
          </p>
        </div>
        <div role="search" aria-label="Equity holdings" className="search-field">
          <Search className="size-5 shrink-0" aria-hidden="true" />
          <label htmlFor="company-search" className="sr-only">Search by company name</label>
          <input id="company-search" ref={searchInput} type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search by company name…" autoComplete="off" aria-controls="holdings-table" disabled={!ready} />
          {query && <button type="button" onClick={clearQuery} aria-label="Clear search"><X className="size-4" aria-hidden="true" /></button>}
        </div>
      </div>
      <p id="history-note" className="text-sm text-muted-foreground">Value trend: FY2025 → FY2026</p>
      <div className="holdings-panel">
        <table id="holdings-table" className="holdings-table" role="table" aria-describedby="history-note exposure-note">
          <caption className="sr-only">Foreign publicly traded equity holdings as at {disclosureDate}</caption>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map(({ key, name, unit }) => {
                const active = sort?.key === key
                const Icon = active ? (sort.direction === 1 ? ArrowUp : ArrowDown) : ArrowDownUp
                return (
                  <th key={key} scope="col" aria-sort={active ? (sort.direction === 1 ? 'ascending' : 'descending') : undefined}>
                    <span className="mobile-value">{name}{key === 2 ? ' (CAD)' : ''}</span>
                    <button type="button" onClick={() => sortBy(key)} disabled={!ready}>{name} {unit && <span>{unit}</span>}<Icon className="size-3.5 shrink-0" aria-hidden="true" /></button>
                  </th>
                )
              })}
              <th scope="col">FY2025 → FY2026</th>
              <th scope="col">Exposure %</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {visible.map(({ holding, index }) => {
              const [company, shares, value, country] = holding
              const exposure = getExposure(company, country, shares, year)
              return (
                <tr key={index} role="row">
                  <th scope="row">{company}</th>
                  <td className="country-cell"><span>{countryName(country)}</span></td>
                  <td className="numeric value-cell">C${number.format(value)}M</td>
                  <td className="history-cell"><HoldingValueHistory values={history.get(holdingKey(holding))} /></td>
                  <td className="exposure-cell">
                    {exposure ? (
                      <a href={exposure.source} target="_blank" rel="noreferrer" className="exposure-link" aria-label={`${company}: ${exposure.label} exposure. SEC filing, share count as of ${exposure.date}`}>
                        {exposure.label}<span className="mobile-value"> exposure</span>
                      </a>
                    ) : <span className="text-muted-foreground">Exposure unavailable</span>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {matches.length === 0 && (
          <div className="empty-state">
            <Search className="size-6 text-primary" aria-hidden="true" />
            <p className="font-semibold">No matching companies</p>
            <p className="text-sm text-muted-foreground">Try a shorter name or check the spelling.</p>
            <button type="button" className="page-button" onClick={clearQuery}>Clear search</button>
          </div>
        )}
        {matches.length > 0 && (
          <nav className="table-pagination" aria-label="Holdings pages">
            <p className="text-sm text-muted-foreground" aria-live="polite">Showing {number.format(start + 1)}–{number.format(start + visible.length)} of {number.format(matches.length)}</p>
            {pageCount > 1 && <div className="flex items-center gap-2">
              <button className="page-button" type="button" aria-label="Previous page" disabled={!ready || page === 0} onClick={() => setPage(page - 1)}><ChevronLeft className="size-4" aria-hidden="true" /></button>
              <span className="text-sm tabular-nums">{page + 1} / {pageCount}</span>
              <button className="page-button" type="button" aria-label="Next page" disabled={!ready || page + 1 >= pageCount} onClick={() => setPage(page + 1)}><ChevronRight className="size-4" aria-hidden="true" /></button>
            </div>}
          </nav>
        )}
      </div>
    </section>
  )
}
