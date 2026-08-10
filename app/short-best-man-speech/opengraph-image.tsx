import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'How to Write a Short Best Man Speech'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'How to Write a',
    accentTitle: 'Short Best Man Speech',
    subtitle: 'Word counts, the cut list, and a 90-second example.',
  })
}
