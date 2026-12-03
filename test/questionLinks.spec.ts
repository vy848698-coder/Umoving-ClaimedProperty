import { describe, expect, it } from 'vitest'
import { withRealLinks } from '../utils/questionLinks'

const label = 'Find out your council tax band'
const GOV = 'https://www.gov.uk/council-tax-bands'

describe('withRealLinks', () => {
  it.each(['https://www.google.com', '', undefined, '#'])(
    'replaces the placeholder %s',
    (url) => {
      expect(withRealLinks({ externalLink: { label, url } }).externalLink.url).toBe(GOV)
    },
  )

  it('keeps a real address from the backend', () => {
    const q = { externalLink: { label, url: 'https://example.org/bands' } }
    expect(withRealLinks(q)).toEqual(q)
  })

  it('fixes links on question parts', () => {
    const q = {
      parts: [
        { externalLink: { label: 'Find out more about service charges', url: 'https://www.google.com' } },
        { title: 'no link' },
      ],
    }
    const { parts } = withRealLinks(q)
    expect(parts[0].externalLink.url).toContain('gov.uk/leasehold-property')
    expect(parts[1]).toEqual({ title: 'no link' })
  })

  it('leaves questions without a link alone', () => {
    expect(withRealLinks({ id: '1', externalLink: null })).toEqual({ id: '1', externalLink: null })
  })
})
