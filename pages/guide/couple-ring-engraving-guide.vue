<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/couple-ring-engraving-guide'
const pageTitle = '커플링 각인, 문구·위치·서체 정하는 법 | 귀족'
const pageDescription = '커플링 각인은 무엇을 새길지, 어디에 넣을지, 어떤 서체로 할지에 따라 느낌이 달라져요. 이니셜·기념일·문구 예시와 위치·서체 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/couple-ring-engraving.webp`
const publishedAt = '2026-06-03'
const faqItems = [
  {
    question: '각인은 추가 비용이 드나요?',
    answer: '기본 각인이 포함되는 경우도 있고, 글자 수·서체·위치에 따라 추가될 수 있어요. 원하시는 조건을 알려주시면 정확히 안내드립니다.',
  },
  {
    question: '한글도 새길 수 있나요?',
    answer: '네, 한글·영문·숫자·기호 모두 가능해요. 다만 서체에 따라 보이는 느낌이 달라서 미리 상의하시면 좋습니다.',
  },
  {
    question: '나중에 문구를 바꿀 수 있나요?',
    answer: '위치와 작업 방식에 따라 달라요. 같은 자리에 다시 새기긴 어려운 경우가 많아, 처음 정할 때 신중히 결정하시길 권해드립니다.',
  },
]

useHead({
  title: pageTitle,
  link: [{ rel: 'canonical', href: `${siteConfig.url}${pagePath}` }],
  meta: [
    { name: 'description', content: pageDescription },
    { property: 'og:title', content: pageTitle },
    { property: 'og:description', content: pageDescription },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: `${siteConfig.url}${pagePath}` },
    { property: 'og:image', content: ogImage },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle },
    { name: 'twitter:description', content: pageDescription },
    { name: 'twitter:image', content: ogImage },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildBreadcrumbJsonLd([
        { name: '홈', path: '/' },
        { name: '귀금속 가이드', path: '/guide' },
        { name: '커플링 각인', path: pagePath },
      ])),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDescription,
        image: ogImage,
        datePublished: publishedAt,
        dateModified: publishedAt,
        mainEntityOfPage: `${siteConfig.url}${pagePath}`,
        author: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
        publisher: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
      }),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }),
    },
  ],
})
</script>

<template>
  <GuideArticleView
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 커플링 각인과 제작 범위', url: 'https://noblessegold.com/couple-ring', note: '원하는 글자와 각인 위치를 상담할 때 참고할 내용입니다.' },
    ]"
    category="주문"
    keyword="커플링 각인"
    inquiry-type="custom"
    inquiry-topic="커플링 각인 상담"
    title="커플링 각인, 문구·위치·서체 정하는 법"
    lead="각인은 커플링을 '우리만의 것'으로 만드는 가장 쉬운 방법이에요. 막상 정하려면 뭘 새길지, 어디에 넣을지 고민되실 텐데, 많이들 고르시는 기준을 정리했습니다."
    :published-at="publishedAt"
    hero-image="/Image/guide/couple-ring-engraving.webp"
    hero-alt="커플링 안쪽 각인"
    :quick-answers="[
      '보통 반지 안쪽에 이니셜·날짜·짧은 문구를 새겨요.',
      '글자 수와 서체, 위치에 따라 느낌과 작업 난이도가 달라져요.',
      '문구가 정해졌다면 주문하실 때 함께 알려주시면 됩니다.'
    ]"
    :sections="[
      {
        title: '무엇을 새길까 — 자주 고르는 문구',
        paragraphs: ['정답은 없지만, 오래 봐도 질리지 않는 건 보통 간결한 쪽이에요. 이니셜과 기념일 조합이 가장 무난하고, 짧은 문구나 작은 기호를 더하기도 합니다.'],
        bullets: ['이니셜 — 두 사람의 영문 이니셜(예: J & H)', '기념일 — 처음 만난 날이나 결혼식 날짜', '짧은 문구 — Always, 사랑해 같은 한두 단어', '기호 — 하트·점·작은 별 같은 포인트']
      },
      {
        title: '어디에 새길까 — 위치',
        paragraphs: ['가장 일반적인 건 반지 안쪽이에요. 겉으로 드러나지 않아 깔끔하고, 우리만 아는 느낌을 줍니다. 디자인에 따라 바깥쪽이나 옆면에 새기기도 하지만, 보석·세팅 위치는 피해야 해요.'],
        bullets: ['안쪽(이너) — 가장 흔하고 깔끔, 글자 수 여유', '바깥쪽 — 디자인 포인트로, 서체가 더 잘 보여요', '옆면 — 좁아서 짧은 문구나 기호에 적합']
      },
      {
        title: '서체와 글자 수',
        paragraphs: ['서체는 보통 또렷한 정자체와 부드러운 필기체 중에 고르세요. 폭이 좁은 반지나 글자 수가 많으면 작게 들어가니, 미리 글자 수를 정해두면 좋습니다.'],
        bullets: ['정자체 — 또렷하고 가독성이 좋아요', '필기체 — 부드럽고 감성적, 너무 길면 뭉칠 수 있어요', '글자 수 — 반지 폭이 좁으면 짧게 가는 게 안전해요']
      }
    ]"
    :cautions="[
      '반지 폭·보석 위치에 따라 새길 수 있는 글자 수와 위치가 제한될 수 있어요.',
      '제작 후 각인 수정·삭제는 어렵거나 추가 작업이 필요하니, 문구는 신중히 정해주세요.'
    ]"
    :faq-items="faqItems"
    :related-links="[
      { to: '/couple-ring', label: '커플링 보러가기', description: '디자인과 옵션 확인' },
      { to: '/guide/jongno-custom-couple-ring-order', label: '종로 커플링 주문제작', description: '상담부터 수령까지 주문 기준' },
      { to: '/contact', label: '문의하기', description: '각인 문구·위치 상담' }
    ]"
  />
</template>
