import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'Best Man Speech for Your Cousin'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Best Man Speech for',
    accentTitle: 'Your Cousin',
    subtitle: 'The family angle, close or not — plus a full example.',
  })
}
