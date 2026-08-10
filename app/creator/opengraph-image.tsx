import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

// Kept off the "generator" head term to match the page metadata — that term
// belongs to /best-man-speech-generator now.
export const alt = 'Write Your Best Man Speech'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Write Your',
    accentTitle: 'Best Man Speech',
    subtitle: '7 quick questions. A personalized speech in under 5 minutes.',
  })
}
