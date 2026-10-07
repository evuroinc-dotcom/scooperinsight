import { MetadataRoute } from 'next'

/**
 * ScooperInsight ® — Web App Manifest
 * Replaces generic provider logos with platform signature hardware imagery
 * for a native "app" feel when added to home screen.
 */
export default function manifest(): MetadataRoute.Manifest {
  const LOGO_URL = "https://firebasestorage.googleapis.com/v0/b/studio-9843037033-ce692.firebasestorage.app/o/Screenshot_20251002-162912.png?alt=media&token=e5c5b276-dca3-41df-9cb4-8a28bbd427e2";

  return {
    name: 'ScooperInsight ®',
    short_name: 'ScooperInsight',
    description: 'Health Insights in Every Scoop - Daily Wellness Index',
    start_url: '/',
    display: 'standalone',
    background_color: '#060b0d',
    theme_color: '#060b0d',
    icons: [
      {
        src: LOGO_URL,
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: LOGO_URL,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
