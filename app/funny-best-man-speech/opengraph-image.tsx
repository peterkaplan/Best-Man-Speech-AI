import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'How to Write a Funny Best Man Speech'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'How to Write a',
    accentTitle: 'Funny Best Man Speech',
    subtitle: 'Where the laughs come from, and how far you can go.',
  })
}
