<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ring-size-measuring-method'
const pageTitle = '반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준 | 귀족'
const pageDescription = '반지 사이즈 재는 법은 커플링과 결혼반지 주문 전 꼭 확인해야 할 기준입니다. 손가락 붓기, 측정 시간, 폭이 넓은 반지의 사이즈 차이를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-size-measuring-method.webp`
const publishedAt = '2026-05-18'

const faqItems = [
  {
    question: '반지 사이즈 재는 법에서 가장 중요한 기준은 무엇인가요?',
    answer: '손가락이 너무 차갑거나 부어 있는 시간이 아닌 보통 컨디션에서 재는 것이 중요합니다. 가능하면 매장에서 링게이지로 확인하는 것이 가장 정확합니다.',
  },
  {
    question: '집에서 실이나 종이로 재도 되나요?',
    answer: '대략적인 참고는 가능하지만 정확한 주문 사이즈로 확정하기에는 오차가 큽니다. 종이나 실은 힘을 주는 정도에 따라 결과가 달라질 수 있습니다.',
  },
  {
    question: '커플링은 손가락에 딱 맞게 주문하는 게 좋나요?',
    answer: '너무 딱 맞으면 붓는 날 불편하고, 너무 크면 회전하거나 빠질 수 있습니다. 마디를 통과하되 착용 후 과하게 헐겁지 않은 기준이 좋습니다.',
  },
  {
    question: '폭이 넓은 결혼반지는 사이즈를 다르게 봐야 하나요?',
    answer: '네. 폭이 넓은 반지는 같은 호수라도 더 타이트하게 느껴질 수 있어 일반 얇은 반지보다 여유를 두고 상담하는 경우가 많습니다.',
  },
]

const quickAnswers = [
  '반지 사이즈 재는 법은 손가락 상태, 측정 시간, 반지 폭을 함께 봐야 정확합니다.',
  '집에서 잰 치수는 참고용으로 보고, 주문제작 전에는 링게이지로 최종 확인하는 것이 좋습니다.',
  '커플링·결혼반지는 폭과 착용감이 중요하므로 같은 호수라도 디자인별로 다르게 느껴질 수 있습니다.',
]

const sections = [
  {
    title: '반지 사이즈 재는 법, 주문 전 왜 중요할까요',
    paragraphs: [
      '반지 사이즈 재는 법은 커플링과 결혼반지 주문 전 가장 먼저 확인해야 할 실전 기준입니다. 디자인이 마음에 들어도 사이즈가 맞지 않으면 착용감이 불편하고, 주문제작 제품은 완성 후 조정이 제한되는 경우도 있어 처음 측정이 중요합니다.',
      '특히 커플링, 웨딩밴드, 결혼반지는 매일 착용하는 경우가 많습니다. 손가락이 붓는 시간, 계절, 반지 폭, 마디 굵기까지 함께 봐야 실제 착용했을 때 빠지거나 조이지 않는 사이즈를 고를 수 있습니다.',
    ],
    bullets: [
      '커플링은 두 사람의 손 모양과 착용 습관이 다릅니다.',
      '결혼반지는 오래 착용하므로 계절별 손가락 변화까지 고려해야 합니다.',
      '폭이 넓은 반지는 같은 호수라도 더 타이트하게 느껴질 수 있습니다.',
    ],
    image: {
      src: '/Image/guide/ring-size-measuring-method.webp',
      alt: '반지 사이즈 재는 법을 설명하는 링게이지와 커플링',
      caption: '반지 사이즈 재는 법은 단순한 숫자보다 손가락 상태와 반지 폭을 함께 보는 것이 핵심입니다.',
    },
  },
  {
    title: '집에서 반지 사이즈 재는 법과 한계',
    paragraphs: [
      '집에서 반지 사이즈 재는 법으로는 종이띠, 실, 줄자, 기존 반지 안지름 비교가 많이 쓰입니다. 손가락 둘레를 감아 표시한 뒤 길이를 재거나, 평소 잘 맞는 반지의 안쪽 지름을 측정해 호수를 추정하는 방식입니다.',
      '다만 이 방법은 참고용으로만 보는 것이 안전합니다. 종이와 실은 당기는 힘에 따라 길이가 달라지고, 기존 반지는 디자인과 폭이 달라 같은 느낌으로 착용되지 않을 수 있습니다. 주문제작 전 최종 사이즈는 매장 링게이지로 확인하는 편이 좋습니다.',
    ],
    bullets: [
      '종이띠: 손가락 둘레를 감아 표시 후 길이를 재는 방식',
      '실: 얇아 오차가 커질 수 있어 너무 세게 당기지 않아야 합니다.',
      '기존 반지: 안지름을 재되 반지 폭과 착용 손가락이 같은지 확인해야 합니다.',
      '최종 확인: 주문 전 링게이지 측정이 가장 안정적입니다.',
    ],
  },
  {
    title: '커플링·결혼반지 사이즈는 언제 재는 게 좋을까요',
    paragraphs: [
      '반지 사이즈는 하루 중에도 달라질 수 있습니다. 아침에는 손이 부어 있을 수 있고, 추운 날에는 손가락이 평소보다 가늘게 느껴질 수 있습니다. 너무 춥거나 더운 상태, 운동 직후, 음주 후처럼 손가락 컨디션이 달라지는 시간은 피하는 것이 좋습니다.',
      '가장 좋은 방법은 평소 컨디션에 가까운 시간대에 2~3번 확인하는 것입니다. 특히 결혼반지처럼 오래 착용할 제품은 한 번 측정한 숫자만 믿기보다 마디 통과감과 착용 후 회전 정도까지 같이 확인해야 합니다.',
    ],
    bullets: [
      '너무 추운 날 바로 측정하면 작게 나올 수 있습니다.',
      '아침이나 운동 직후에는 붓기로 크게 나올 수 있습니다.',
      '오후나 저녁 중 평소 손 상태에 가까울 때 확인하는 것이 좋습니다.',
      '가능하면 하루 이상 간격으로 다시 확인해보면 안정적입니다.',
    ],
    image: {
      src: '/Image/guide/ring-size-couple-ring-fitting.webp',
      alt: '커플링과 결혼반지 사이즈를 링게이지로 확인하는 장면',
      caption: '커플링과 결혼반지는 같은 호수라도 마디와 반지 폭에 따라 착용감이 달라집니다.',
    },
  },
  {
    title: '반지 폭과 디자인에 따라 사이즈가 달라지는 이유',
    paragraphs: [
      '얇은 반지와 넓은 웨딩밴드는 같은 호수라도 착용감이 다릅니다. 폭이 넓을수록 손가락에 닿는 면적이 커져 더 조이는 느낌이 날 수 있습니다. 그래서 결혼반지나 두꺼운 커플링은 디자인을 정한 뒤 실제 폭에 맞춰 사이즈를 보는 것이 좋습니다.',
      '또한 안쪽 마감이 둥글게 처리된 컴포트 핏인지, 평평한 일반 핏인지에 따라서도 느낌이 달라집니다. 종로금은방에서 주문제작 상담을 할 때는 원하는 반지 폭, 두께, 착용 손가락, 기존에 편하게 끼던 반지 정보를 함께 알려주면 상담이 빨라집니다.',
    ],
    bullets: [
      '폭이 넓은 반지: 같은 호수라도 더 타이트하게 느껴질 수 있습니다.',
      '컴포트 핏: 안쪽이 둥글어 착용감이 부드러운 편입니다.',
      '마디가 굵은 손: 마디 통과와 착용 후 헐거움을 함께 봐야 합니다.',
      '커플링 세트: 남녀가 같은 디자인이어도 사이즈 보정 기준은 다를 수 있습니다.',
    ],
  },
  {
    title: '반지 사이즈 재는 법 최종 체크리스트',
    paragraphs: [
      '반지 사이즈 재는 법의 결론은 “집에서 먼저 참고하고, 주문 전 매장에서 확정한다”입니다. 특히 커플링·결혼반지 주문제작은 제작 후 사이즈 조절이 가능한 디자인과 어려운 디자인이 나뉘므로, 상담 단계에서 정확히 확인해야 합니다.',
      '사진으로 디자인만 고르기보다 착용 손가락, 평소 착용감 취향, 붓는 편인지, 기존 반지 호수를 함께 준비해보세요. 이 정보가 있으면 사이즈 실수를 줄이고, 완성 후 착용 만족도를 높일 수 있습니다.',
    ],
    bullets: [
      '집에서 잰 치수는 참고용으로만 기록하기',
      '주문 전 링게이지로 최종 확인하기',
      '반지 폭과 안쪽 마감 방식 확인하기',
      '손가락이 자주 붓는 편인지 상담 시 말하기',
      '사이즈 조절 가능 여부를 주문 전에 확인하기',
    ],
    image: {
      src: '/Image/guide/ring-size-order-checklist.webp',
      alt: '반지 주문 전 사이즈 체크리스트와 웨딩밴드 상담',
      caption: '주문 전 사이즈 조절 가능 여부까지 확인하면 커플링·결혼반지 실수를 줄일 수 있습니다.',
    },
  },
]

const cautions = [
  '실이나 종이로 잰 수치는 오차가 생기기 쉬워 최종 주문 기준으로 단정하지 않는 것이 좋습니다.',
  '폭이 넓거나 전체 큐빅·다이아가 둘러진 반지는 사이즈 조절이 제한될 수 있습니다.',
  '손가락 붓기가 심한 편이면 평소 가장 불편했던 시간대도 상담 때 알려주세요.',
]

const relatedLinks = [
  { to: '/couple-ring', label: '커플링 맞춤제작', description: '커플링 디자인과 각인 상담' },
  { to: '/guide/ring-stuck-finger-removal', label: '반지 안 빠질 때 빼는 법', description: '붓기와 응급 신호 확인 순서' },
  { to: '/guide/ring-finger-meaning-guide', label: '반지 끼는 손가락 의미', description: '왼손·오른손 위치별 착용 기준' },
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
        { name: '반지 사이즈 재는 법', path: pagePath },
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
    source-note="이 글의 용어와 선택 기준은 아래 자료를 참고하세요. 귀족에서 상담할 때는 실제 제품의 사양과 희망 조건을 함께 확인합니다."
    :sources="[
      { label: 'GIA · 반지 사이즈 측정', url: 'https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size-tips-and-ring-size-chart/', note: '손가락과 반지의 치수를 비교하고 측정 오차를 줄이는 방법입니다. 호수는 사용하는 규격을 확인하세요.' },
    ]"
    category="주문"
    keyword="반지 사이즈 재는 법"
    inquiry-type="custom"
    inquiry-topic="반지 사이즈 재는 법"
    title="반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준"
    lead="반지 사이즈 재는 법은 커플링·결혼반지 주문 전 실수를 줄이는 가장 중요한 기준입니다. 손가락 둘레만 재는 것이 아니라 측정 시간, 손가락 붓기, 반지 폭, 마디 통과감까지 함께 봐야 실제 착용했을 때 편한 사이즈를 고를 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="반지 사이즈 재는 법 안내"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
