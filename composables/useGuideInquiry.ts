export type GuideInquiryType = 'custom' | 'repair' | 'wholesale' | 'other'

// The article owns the intent. Reading a matching path avoids leaking the
// previous article's selection while Nuxt transitions between two pages.
export const useGuideInquiry = () => useState<{ path: string; type: GuideInquiryType } | null>(
  'current-guide-inquiry',
  () => null,
)
