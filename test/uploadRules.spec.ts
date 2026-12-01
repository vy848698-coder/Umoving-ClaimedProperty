import { describe, it, expect } from 'vitest'
import {
  validateUploadFile,
  isPdfUpload,
  uploadFileName,
  UPLOAD_MAX_BYTES,
} from '../utils/uploadRules'

function fakeFile(name: string, type: string, size: number): File {
  return { name, type, size } as File
}

describe('validateUploadFile', () => {
  it('accepts JPG, PNG, WEBP and PDF within the limit', () => {
    expect(validateUploadFile(fakeFile('a.jpg', 'image/jpeg', 1000))).toBeNull()
    expect(validateUploadFile(fakeFile('a.png', 'image/png', 1000))).toBeNull()
    expect(validateUploadFile(fakeFile('a.webp', 'image/webp', 1000))).toBeNull()
    expect(validateUploadFile(fakeFile('plan.pdf', 'application/pdf', 1000))).toBeNull()
  })

  it('falls back to the extension when the browser leaves type empty', () => {
    expect(validateUploadFile(fakeFile('plan.PDF', '', 1000))).toBeNull()
  })

  it('rejects files over the size limit with the limit in the message', () => {
    const msg = validateUploadFile(fakeFile('big.jpg', 'image/jpeg', UPLOAD_MAX_BYTES + 1))
    expect(msg).toMatch(/10 MB/)
  })

  it('rejects HEIC with a specific hint', () => {
    expect(validateUploadFile(fakeFile('IMG_1.HEIC', 'image/heic', 1000))).toMatch(/HEIC/)
  })

  it('rejects unsupported types', () => {
    expect(validateUploadFile(fakeFile('notes.docx', 'application/msword', 1000))).toMatch(/isn't a supported/)
  })

  it('rejects empty files', () => {
    expect(validateUploadFile(fakeFile('a.png', 'image/png', 0))).toMatch(/empty/)
  })
})

describe('isPdfUpload / uploadFileName', () => {
  it('detects PDFs by URL, ignoring query strings', () => {
    expect(isPdfUpload('https://api.x/uploads/abc/floor%20plan.pdf?sig=1')).toBe(true)
    expect(isPdfUpload('https://api.x/uploads/abc/photo.jpg')).toBe(false)
  })

  it('extracts a readable file name', () => {
    expect(uploadFileName('https://api.x/uploads/abc/floor%20plan.pdf')).toBe('floor plan.pdf')
  })
})
