'use server'

import { sanityWrite } from '@/lib/sanity'

export type EnquiryState = {
  ok: boolean
  message: string
  errors?: Record<string, string>
  values?: Record<string, string>
}

const TYPES = { distributor: 'Distributor application', wholesale: 'Wholesale order enquiry', contact: 'General enquiry' } as const
type EnquiryType = keyof typeof TYPES

const LABELS: Record<string, string> = {
  name: 'Full name',
  company: 'Business name',
  phone: 'Phone',
  email: 'Email',
  location: 'State / city',
  businessType: 'Type of business',
  products: 'Products of interest',
  volume: 'Expected volume',
  subject: 'Subject',
  message: 'Message',
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: real people never fill this hidden field.
  if (String(form.get('website') ?? '').trim()) return { ok: true, message: 'Thank you.' }

  const type = (String(form.get('type') ?? 'contact') in TYPES ? String(form.get('type')) : 'contact') as EnquiryType
  const v: Record<string, string> = {}
  for (const key of Object.keys(LABELS)) {
    const all = form.getAll(key).map((x) => String(x).trim()).filter(Boolean)
    if (all.length) v[key] = all.join(', ').slice(0, 4000)
  }

  const errors: Record<string, string> = {}
  if (!v.name || v.name.length < 2) errors.name = 'Please enter your name.'
  if (!v.phone || v.phone.replace(/\D/g, '').length < 7) errors.phone = 'Please enter a phone number we can call.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Please check this email address.'
  if (type !== 'contact' && !v.company) errors.company = 'Please enter your business name.'
  if (type !== 'contact' && !v.location) errors.location = 'Please tell us where you are based.'
  if (type === 'contact' && !v.message) errors.message = 'Please write a short message.'
  if (Object.keys(errors).length) {
    return { ok: false, message: 'Please fix the highlighted fields.', errors, values: { ...v, type } }
  }

  const title = `${TYPES[type]} from ${v.name}${v.company ? ` (${v.company})` : ''}`
  const rows = Object.entries(v).map(([k, val]) => `<tr><td style="padding:6px 12px;color:#136b33;font-weight:bold">${LABELS[k]}</td><td style="padding:6px 12px">${esc(val)}</td></tr>`)
  const html = `<h2 style="font-family:Georgia,serif;color:#0b3d1f">${esc(title)}</h2><table>${rows.join('')}</table><p style="color:#666;font-size:12px">Sent from the HSM International website.</p>`
  const text = `${title}\n\n${Object.entries(v).map(([k, val]) => `${LABELS[k]}: ${val}`).join('\n')}`

  let delivered = false

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO_EMAIL
  if (apiKey && to) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL ?? 'HSM Website <website@resend.dev>',
          to: to.split(',').map((s) => s.trim()),
          reply_to: v.email || undefined,
          subject: title,
          html,
          text,
        }),
      })
      delivered = res.ok
      if (!res.ok) console.error('Enquiry email failed', res.status, await res.text())
    } catch (e) {
      console.error('Enquiry email failed', e)
    }
  }

  if (sanityWrite) {
    try {
      await sanityWrite.create({ _type: 'enquiry', enquiryType: type, title, receivedAt: new Date().toISOString(), status: 'new', ...v })
      delivered = true
    } catch (e) {
      console.error('Saving enquiry to Sanity failed', e)
    }
  }

  if (!delivered) {
    if (process.env.NODE_ENV !== 'production' || process.env.ENQUIRY_DEMO_MODE === 'true') {
      console.info('[enquiry: preview mode, not delivered]\n' + text)
    } else {
      return {
        ok: false,
        message: 'Sorry, we could not send your message just now. Please call us on 09-292081 or email hsmoffice@yahoo.com.',
        values: { ...v, type },
      }
    }
  }

  const firstName = v.name.split(' ')[0]
  return {
    ok: true,
    message:
      type === 'contact'
        ? `Thank you, ${firstName}. We have received your message and will reply soon.`
        : `Thank you, ${firstName}. Our sales team will call you within two working days.`,
  }
}
