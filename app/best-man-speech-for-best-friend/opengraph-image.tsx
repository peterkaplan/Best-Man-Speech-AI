import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'Best Man Speech for Your Best Friend'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Best Man Speech for',
    accentTitle: 'Your Best Friend',
    subtitle: 'One story out of twenty years — plus a full example.',
  })
}
