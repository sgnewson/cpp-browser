type ShareCount = readonly [shares: number, date: string, accession: string]

const issuers: Readonly<Record<string, { cik: number; [year: number]: ShareCount }>> = {
  '3m co': {
    cik: 66740,
    2025: [538181362, 'March 31, 2025', '0000066740-25-000039'],
    2026: [521567261, 'March 31, 2026', '0000066740-26-000175'],
  },
  'apple inc': {
    cik: 320193,
    2025: [14939315000, 'March 29, 2025', '0000320193-25-000057'],
    2026: [14667688000, 'March 28, 2026', '0000320193-26-000013'],
  },
  'microsoft corp': {
    cik: 789019,
    2025: [7434000000, 'March 31, 2025', '0000950170-25-061046'],
    2026: [7429000000, 'March 31, 2026', '0001193125-26-191507'],
  },
  'amazon.com inc': {
    cik: 1018724,
    2025: [10613000000, 'March 31, 2025', '0001018724-25-000036'],
    2026: [10754000000, 'March 31, 2026', '0001018724-26-000014'],
  },
  'bank of america corp': {
    cik: 70858,
    2025: [7560084716, 'March 31, 2025', '0000070858-25-000200'],
    2026: [7129908032, 'March 31, 2026', '0000070858-26-000249'],
  },
}

const percent = new Intl.NumberFormat('en-CA', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function getExposure(company: string, country: string, sharesInThousands: number, year: number) {
  if (country !== 'UNITED STATES' || sharesInThousands <= 0) return

  const issuerKey = company.toLowerCase().replace(/,/g, '').trim()
  const issuer = Object.hasOwn(issuers, issuerKey) ? issuers[issuerKey] : undefined
  const record = issuer?.[year]
  if (!issuer || !record) return

  const [outstanding, date, accession] = record
  const ratio = (sharesInThousands * 1_000) / outstanding

  return {
    label: ratio < 0.0001 ? '<0.01%' : `~${percent.format(ratio)}`,
    date,
    source: `https://www.sec.gov/Archives/edgar/data/${issuer.cik}/${accession.replace(/-/g, '')}/${accession}-index.htm`,
  }
}
