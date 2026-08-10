import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'Free Best Man Speech Generator'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Best Man Speech',
    accentTitle: 'Generator',
    subtitle: 'Seven questions. A full speech. Free, no signup.',
  })
}
