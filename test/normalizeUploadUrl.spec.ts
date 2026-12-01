import { describe, expect, it } from 'vitest'
import {
  normalizeUploadUrl,
  normalizeUploadUrls,
  toStoredUploadPath,
} from '../utils/normalizeUploadUrl'

const API = 'https://api.example.com'
const SIGNED = '/uploads/property-images/abc.jpg?exp=1767225600&sig=deadbeef'

describe('normalizeUploadUrl', () => {
  it('prefixes a relative signed upload path with apiBase', () => {
    expect(normalizeUploadUrl(SIGNED, API)).toBe(`${API}${SIGNED}`)
  })

  it('prefixes a relative /files/ path with apiBase', () => {
    expect(normalizeUploadUrl('/files/documents/a.pdf?u=1&exp=2&sig=3', API)).toBe(
      `${API}/files/documents/a.pdf?u=1&exp=2&sig=3`,
    )
  })

  it('re-roots an upload URL the backend built with the wrong host, keeping the signature', () => {
    expect(normalizeUploadUrl(`https://internal-host.azurecontainerapps.io${SIGNED}`, API)).toBe(
      `${API}${SIGNED}`,
    )
  })

  it('re-roots legacy localhost upload URLs', () => {
    expect(normalizeUploadUrl(`http://localhost:3002${SIGNED}`, API)).toBe(`${API}${SIGNED}`)
  })

  it('works with the dev same-origin proxy base', () => {
    expect(normalizeUploadUrl(`http://localhost:3001${SIGNED}`, '/__backend')).toBe(
      `/__backend${SIGNED}`,
    )
  })

  it('leaves cloud storage and unrelated URLs alone', () => {
    const s3 = 'https://bucket.s3.eu-west-2.amazonaws.com/uploads/x.jpg?X-Amz-Signature=1'
    const blob = 'https://acct.blob.core.windows.net/uploads/x.jpg'
    const other = 'https://images.pexels.com/photos/1.jpg'
    expect(normalizeUploadUrl(s3, API)).toBe(s3)
    expect(normalizeUploadUrl(blob, API)).toBe(blob)
    expect(normalizeUploadUrl(other, API)).toBe(other)
  })

  it('handles empty input and drops empties from arrays', () => {
    expect(normalizeUploadUrl(null, API)).toBe('')
    expect(normalizeUploadUrls([SIGNED, '', null], API)).toEqual([`${API}${SIGNED}`])
  })
})

describe('toStoredUploadPath', () => {
  const BARE = '/uploads/property-images/abc.jpg'

  it('strips an absolute apiBase and the signature', () => {
    expect(toStoredUploadPath(`${API}${SIGNED}`, API)).toBe(BARE)
  })

  it('strips the dev /__backend proxy prefix', () => {
    expect(toStoredUploadPath(`/__backend${SIGNED}`, '/__backend')).toBe(BARE)
  })

  it('strips any other host', () => {
    expect(toStoredUploadPath(`https://other.host${SIGNED}`, API)).toBe(BARE)
  })

  it('leaves non-upload and cloud URLs unchanged', () => {
    const s3 = 'https://bucket.s3.amazonaws.com/uploads/x.jpg?X-Amz-Signature=1'
    expect(toStoredUploadPath(s3, API)).toBe(s3)
    expect(toStoredUploadPath('https://images.pexels.com/1.jpg', API)).toBe(
      'https://images.pexels.com/1.jpg',
    )
  })
})
