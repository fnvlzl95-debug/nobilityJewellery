// /guide is served by the Worker. Declare the exact same variants at build
// time so a category, deep page or previously unseen search cannot request
// an image that was absent from the static crawl.
export const guideCardWidths = [640, 768, 1280] as const
export const guideCardImage = (path: string, width: typeof guideCardWidths[number]) =>
  `/_ipx/q_85&s_${width}x${width * 9 / 16}${path}`
export const guideCardSrcset = (path: string) =>
  guideCardWidths.map(width => `${guideCardImage(path, width)} ${width}w`).join(', ')
