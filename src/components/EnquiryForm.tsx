'use client'

import { useActionState, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { submitEnquiry, type EnquiryState } from '@/app/actions/enquiry'

type Props = {
  mode: 'trade' | 'contact'
  products: { slug: string; name: string }[]
  initialType?: 'distributor' | 'wholesale'
  preselect?: string | null
}

const initial: EnquiryState = { ok: false, message: '' }

const BUSINESS = ['Distributor', 'Supermarket / retail store', 'Kiosk / provision shop', 'Hotel / restaurant / caterer', 'School / institution', 'Other']
const VOLUME = ['Under 50 cartons a month', '50 to 200 cartons a month', '200 to 500 cartons a month', 'Over 500 cartons a month', 'Not sure yet']

function Field({ name, label, error, children, hint }: { name: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-ink/70">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1 text-sm font-semibold text-berry">{error}</p>}
    </div>
  )
}

/** Trade form that picks up ?type=wholesale&product=... from the URL. */
export function TradeEnquiryForm({ products }: { products: Props['products'] }) {
  const params = useSearchParams()
  const initialType = params.get('type') === 'wholesale' ? 'wholesale' : 'distributor'
  const preselect = params.get('product')
  return <EnquiryForm key={`${initialType}-${preselect}`} mode="trade" products={products} initialType={initialType} preselect={preselect} />
}

export function EnquiryForm({ mode, products, initialType = 'distributor', preselect }: Props) {
  const [type, setType] = useState<'distributor' | 'wholesale' | 'contact'>(mode === 'contact' ? 'contact' : initialType)
  const [state, action, pending] = useActionState(submitEnquiry, initial)
  const e = state.errors ?? {}
  const val = (k: string) => state.values?.[k] ?? ''
  const aria = (k: string) => (e[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  if (state.ok) {
    return (
      <div role="status" className="rounded-3xl bg-leaf-700 p-10 text-center text-white">
        <p className="font-script text-5xl text-sun-300">Thank you!</p>
        <p className="mx-auto mt-4 max-w-md text-lg">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} className="space-y-6" noValidate>
      {mode === 'trade' && (
        <div role="radiogroup" aria-label="Enquiry type" className="grid grid-cols-2 gap-2 rounded-full bg-leaf-100 p-1.5">
          {(['distributor', 'wholesale'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={type === t}
              onClick={() => setType(t)}
              className={`rounded-full px-4 py-3 text-sm font-bold transition ${type === t ? 'bg-leaf-700 text-white shadow' : 'text-leaf-800 hover:bg-white/60'}`}
            >
              {t === 'distributor' ? 'Become a distributor' : 'Wholesale order'}
            </button>
          ))}
        </div>
      )}
      <input type="hidden" name="type" value={type} />
      <div aria-hidden className="hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name *" error={e.name}>
          <input id="name" name="name" className="field" autoComplete="name" defaultValue={val('name')} required {...aria('name')} />
        </Field>
        {mode === 'trade' ? (
          <Field name="company" label="Business name *" error={e.company}>
            <input id="company" name="company" className="field" autoComplete="organization" defaultValue={val('company')} required {...aria('company')} />
          </Field>
        ) : (
          <Field name="company" label="Company (optional)">
            <input id="company" name="company" className="field" autoComplete="organization" defaultValue={val('company')} />
          </Field>
        )}
        <Field name="phone" label="Phone number *" error={e.phone} hint="We usually call back on this number.">
          <input id="phone" name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="0803 000 0000" defaultValue={val('phone')} required {...aria('phone')} />
        </Field>
        <Field name="email" label="Email" error={e.email}>
          <input id="email" name="email" type="email" className="field" autoComplete="email" defaultValue={val('email')} {...aria('email')} />
        </Field>
        {mode === 'trade' && (
          <>
            <Field name="location" label="State / city *" error={e.location}>
              <input id="location" name="location" className="field" placeholder="e.g. Abuja, Wuse" defaultValue={val('location')} {...aria('location')} />
            </Field>
            <Field name="businessType" label="Type of business">
              <select id="businessType" name="businessType" className="field" defaultValue={val('businessType') || (type === 'distributor' ? 'Distributor' : '')}>
                <option value="">Select one</option>
                {BUSINESS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
          </>
        )}
        {mode === 'contact' && (
          <div className="sm:col-span-2">
            <Field name="subject" label="Subject">
              <input id="subject" name="subject" className="field" defaultValue={val('subject')} />
            </Field>
          </div>
        )}
      </div>

      {mode === 'trade' && (
        <>
          <fieldset>
            <legend className="label">Products of interest</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {products.map((p) => (
                <label key={p.slug} className="flex cursor-pointer items-center gap-3 rounded-xl border border-leaf-900/10 bg-white px-4 py-3 text-sm font-medium has-[:checked]:border-leaf-600 has-[:checked]:bg-leaf-100">
                  <input type="checkbox" name="products" value={p.name} defaultChecked={preselect === p.slug || val('products').includes(p.name)} className="size-4 accent-leaf-700" />
                  {p.name}
                </label>
              ))}
            </div>
          </fieldset>
          <Field name="volume" label={type === 'distributor' ? 'Expected monthly volume' : 'Order size'}>
            <select id="volume" name="volume" className="field" defaultValue={val('volume')}>
              <option value="">Select one</option>
              {VOLUME.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
        </>
      )}

      <Field name="message" label={mode === 'contact' ? 'Message *' : 'Anything else we should know?'} error={e.message}>
        <textarea id="message" name="message" rows={5} className="field" defaultValue={val('message')} {...aria('message')} />
      </Field>

      {state.message && !state.ok && (
        <p role="alert" className="rounded-xl bg-berry/10 px-4 py-3 text-sm font-semibold text-berry">{state.message}</p>
      )}

      <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto disabled:opacity-60">
        {pending ? 'Sending…' : mode === 'contact' ? 'Send message' : type === 'distributor' ? 'Send distributor application' : 'Send wholesale enquiry'}
      </button>
      <p className="text-xs text-ink/70">We only use your details to reply to this enquiry.</p>
    </form>
  )
}
