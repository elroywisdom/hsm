import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'

/**
 * Sanity webhook target. In Sanity > API > Webhooks, point a webhook at
 * https://<site>/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>
 * so edits in the CMS show on the site within seconds.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret || req.nextUrl.searchParams.get('secret') !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  revalidateTag('sanity', 'max')
  return NextResponse.json({ ok: true, revalidated: true })
}
