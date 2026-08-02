import { COMPANY } from '../data/site'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

/** True once a Web3Forms access key is configured in .env */
export const isEmailConfigured = () =>
  Boolean(ACCESS_KEY && !ACCESS_KEY.startsWith('your-'))

/**
 * Delivers a form straight to COMPANY.email via Web3Forms.
 *
 * Until an access key is set we fall back to opening the visitor's mail client,
 * so the form never silently swallows an enquiry.
 *
 * @returns {Promise<{ ok: boolean, fallback?: boolean, error?: string }>}
 */
export async function sendForm({ subject, fields }) {
  const body = Object.entries(fields)
    .filter(([, v]) => v !== '' && v != null)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

  if (!isEmailConfigured()) {
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    return { ok: true, fallback: true }
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: `${COMPANY.name} website`,
        ...fields
      })
    })

    const data = await res.json().catch(() => ({}))
    if (res.ok && data.success) return { ok: true }
    return { ok: false, error: data.message || `Request failed (${res.status})` }
  } catch (err) {
    return { ok: false, error: err?.message || 'Network error' }
  }
}
