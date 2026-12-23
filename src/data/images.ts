import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  alt: string
}

export const images = {
  letters: {
    src: asset('/images/letters.webp'),
    srcSet: `${asset('/images/letters-640.webp')} 640w, ${asset('/images/letters.webp')} 1200w`,
    alt: 'A pile of painted wooden letters and numbers in blue, orange, pink and yellow',
  },
} satisfies Record<string, SiteImage>
