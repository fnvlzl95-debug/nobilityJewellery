// Keep the existing 530px src and every published IPX URL. The additional
// widths avoid the 320 -> 512 jump on common 2x phone screens.
export const galleryCardWidths = [158, 160, 256, 265, 316, 320, 352, 384, 400, 448, 512, 530] as const
// .gallery-container padding, .product-grid gap and two 1px card borders.
export const galleryCardSizes = [
  '(max-width: 480px) calc(50vw - 23px)',
  '(max-width: 1023px) calc((100vw - 70px) / 3)',
  '(max-width: 1199px) calc(25vw - 37px)',
  '263px',
].join(', ')

export const galleryCardImage = (path: string, width: typeof galleryCardWidths[number]) =>
  `/_ipx/f_webp&q_80&s_${width}x${width}${path}`

export const galleryCardSrcset = (path: string) =>
  galleryCardWidths.map(width => `${galleryCardImage(path, width)} ${width}w`).join(', ')
