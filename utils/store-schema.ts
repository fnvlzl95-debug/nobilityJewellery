import type { SiteConfig } from '../config/site'

// The posted holiday is the third Tuesday of each calendar month in Seoul.
// Build dates from the first of the month in UTC to avoid rollover on the 31st.
export function thirdTuesdays(now = new Date()) {
  const local = new Date(now.getTime() + 9 * 60 * 60 * 1000)
  return Array.from({ length: 12 }, (_, offset) => {
    const date = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + offset, 1))
    date.setUTCDate(15 + (2 - date.getUTCDay() + 7) % 7)
    return date.toISOString().slice(0, 10)
  })
}

// Keep the existing store ID. The brand is the same named Organization that
// publishes the guides. The three pages refer to a single location.
export function storeDetails(site: SiteConfig, now = new Date()) {
  return {
    '@id': site.url,
    url: site.url,
    brand: {
      '@type': 'Organization',
      '@id': site.url + '/#organization',
      name: site.name,
      url: site.url,
      logo: { '@type': 'ImageObject', url: site.url + '/favicon.svg' },
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.hours.days,
      opens: site.hours.open,
      closes: site.hours.close,
    }],
    specialOpeningHoursSpecification: thirdTuesdays(now).map(day => ({
      '@type': 'OpeningHoursSpecification',
      validFrom: day,
      validThrough: day,
      opens: '00:00',
      closes: '00:00',
    })),
  }
}
