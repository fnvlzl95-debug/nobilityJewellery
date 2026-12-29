import { siteConfig } from '~/config/site'

const mainPages = new Set([
  '/', '/contact', '/baby-gold', '/buy-gold', '/couple-ring',
  '/custom', '/repair', '/wedding', '/wholesale',
])

export function usePagePhoneEnabled() {
  const route = useRoute()
  return computed(() => {
    const path = route.path.replace(/\/+$/, '') || '/'
    return siteConfig.mainPagePhoneEnabled || !mainPages.has(path)
  })
}
