import { NextResponse, type NextRequest } from 'next/server'

/**
 * Vanity redirect for Instagram carousels.
 *
 * Instagram allows no clickable links in captions, so carousel traffic arrives
 * as someone typing a URL they read off a slide. Without this it lands in the
 * Direct bucket and is indistinguishable from everything else. Routing through
 * /ig stamps UTMs on the way past, so the channel becomes measurable.
 *
 * Keep the path short — every extra character is people giving up mid-type.
 */

export const dynamic = 'force-dynamic'

const DESTINATIONS: Record<string, string> = {
  // Bare /ig — the hub guide, which links out to every other guide.
  '': '/how-to-write-a-speech',
  jokes: '/funny-best-man-speech',
  funny: '/funny-best-man-speech',
  short: '/short-best-man-speech',
  brother: '/best-man-speech-for-brother',
  friend: '/best-man-speech-for-best-friend',
  write: '/best-man-speech-generator',
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ target?: string[] }> }) {
  const { target } = await params
  const key = (target?.[0] ?? '').toLowerCase()
  const path = DESTINATIONS[key] ?? DESTINATIONS['']

  const url = new URL(path, request.nextUrl.origin)
  url.searchParams.set('utm_source', 'instagram')
  url.searchParams.set('utm_medium', 'carousel')
  if (key) url.searchParams.set('utm_content', key)

  // 302: the destination for a given deck may change, and this must never be
  // cached as permanent by a browser or picked up as a canonical by a crawler.
  return NextResponse.redirect(url, 302)
}
