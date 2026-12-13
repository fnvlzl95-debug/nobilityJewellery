<script setup lang="ts">
// The original URL stays in src for sharing, image search and the sitemap.
// Generate responsive copies at build time. The browser chooses the same file
// for the server-rendered preload and the visible high-priority image.
const props = defineProps<{
  src: string
  alt: string
  layout: 'square' | 'pair' | 'banner'
}>()
const image = useImage()
const layouts = {
  square: {
    width: 640, height: 640,
    // 16px gaps in the landing layout's 1000px container with clamped gutters.
    sizes: '(max-width: 400px) calc(50vw - 28px), (max-width: 600px) calc(45vw - 8px), (max-width: 1000px) calc(22.5vw - 12px), (max-width: 1200px) calc(238px - 2.5vw), 208px',
    widths: [192, 224, 256, 280, 320, 352, 360, 400, 448, 480, 528, 640],
  },
  pair: { width: 1024, height: 768, sizes: '(max-width: 600px) 94vw, (max-width: 1200px) 45vw, 540px', widths: [480, 640, 768, 1024, 1280] },
  banner: { width: 1280, height: 720, sizes: '(max-width: 1200px) 92vw, 1080px', widths: [480, 640, 768, 1024, 1280, 1536] },
}
const spec = computed(() => layouts[props.layout])
const variants = computed(() => spec.value.widths.map(width => ({
  width,
  url: image(props.src, { quality: 85, width, height: width * spec.value.height / spec.value.width }),
})))
if (import.meta.prerender) prerenderRoutes(variants.value.map(item => item.url))
const srcset = computed(() => variants.value.map(item => `${item.url} ${item.width}w`).join(', '))
const attrs = useAttrs()
if (import.meta.server && attrs.fetchpriority === 'high') {
  useHead({
    link: [{
      rel: 'preload', as: 'image', fetchpriority: 'high',
      imagesrcset: srcset.value, imagesizes: spec.value.sizes,
    }],
  })
}
</script>

<template>
  <img
    :src="src" :alt="alt" :width="spec.width" :height="spec.height"
    :srcset="srcset" :sizes="spec.sizes" decoding="async"
  >
</template>
