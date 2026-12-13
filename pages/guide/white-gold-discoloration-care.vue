<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/white-gold-discoloration-care'
const pageTitle = '화이트골드 변색 원인과 도금 관리, 반지·목걸이 맡기기 전 기준 | 귀족'
const pageDescription = '화이트골드 변색은 로듐 도금 마모, 생활 스크래치, 세제·땀·화장품 접촉으로 생길 수 있습니다. 반지·목걸이 재도금과 관리 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/white-gold-discoloration-comparison.webp`
const publishedAt = '2026-05-19'
const updatedAt = '2026-09-05'

const faqItems = [
  {
    question: '화이트골드는 왜 시간이 지나면 누렇게 보이나요?',
    answer: '화이트골드는 보통 금에 다른 금속을 섞어 만들고 표면에 로듐 도금을 올립니다. 착용 중 도금이 마모되면 바탕 금속의 따뜻한 색감이 올라와 누렇게 보일 수 있습니다.',
  },
  {
    question: '화이트골드 변색은 세척만으로 해결되나요?',
    answer: '먼지, 유분, 화장품 오염은 세척으로 개선될 수 있지만 로듐 도금이 마모된 경우에는 광택과 재도금 상담이 필요할 수 있습니다.',
  },
  {
    question: '화이트골드 반지 재도금은 모든 제품이 가능한가요?',
    answer: '대부분 가능하지만 보석 세팅, 도금 상태, 제품 손상 여부에 따라 작업 방식이 달라집니다. 특히 유색석이나 진주가 있는 제품은 확인이 필요합니다.',
  },
  {
    question: '화이트골드 변색을 줄이려면 어떻게 보관해야 하나요?',
    answer: '착용 후 부드러운 천으로 닦고, 다른 주얼리와 부딪히지 않도록 따로 보관하는 것이 좋습니다. 세제, 향수, 염소 성분과의 접촉도 줄이는 것이 좋습니다.',
  },
]

const quickAnswers = [
  '화이트골드 변색은 실제 금이 녹슬었다기보다 로듐 도금 마모와 표면 오염 때문에 누렇게 보이는 경우가 많습니다.',
  '세척으로 해결되는 오염인지, 광택·재도금이 필요한 마모인지 구분해야 정확한 수리 상담이 가능합니다.',
  '반지·목걸이를 맡기기 전에는 14K·18K 각인, 보석 세팅, 착용 기간, 변색 부위를 함께 확인하는 것이 좋습니다.',
]

const sections = [
  {
    title: '화이트골드 변색, 실제로 무엇이 달라지는 걸까요',
    paragraphs: [
      '화이트골드 변색은 반지와 목걸이를 오래 착용한 분들이 가장 많이 검색하는 관리 질문입니다. 화이트골드는 순백색 금속이 아니라 금에 다른 금속을 섞어 밝은 색감을 만든 뒤, 표면에 로듐 도금을 올려 더 하얗고 차가운 광택을 내는 경우가 많습니다.',
      '착용 시간이 길어지면 손이 자주 닿는 부분, 반지 아래쪽, 목걸이 잠금장치 주변처럼 마찰이 많은 곳부터 도금이 얇아질 수 있습니다. 이때 바탕 금속의 따뜻한 색이 비쳐 보이면 화이트골드 변색처럼 느껴집니다.',
    ],
    bullets: [
      '로듐 도금 마모로 바탕 색감이 올라오는 경우',
      '생활 스크래치가 쌓여 광택이 탁해지는 경우',
      '화장품, 땀, 세제, 유분이 표면에 남아 색이 흐려 보이는 경우',
      '반지 안쪽이나 목걸이 잠금장치처럼 마찰이 잦은 부위부터 변화',
    ],
    image: {
      src: '/Image/guide/white-gold-discoloration-comparison.webp',
      alt: '화이트골드 변색 전후를 비교하는 반지 이미지',
      caption: '화이트골드 변색은 표면 오염인지, 로듐 도금 마모인지 먼저 구분해야 관리 방향이 정해집니다.',
    },
  },
  {
    title: '세척으로 되는 경우와 재도금이 필요한 경우',
    paragraphs: [
      '화이트골드 변색이 모두 재도금 대상은 아닙니다. 표면에 묻은 유분, 화장품, 먼지, 비누 잔여물이 원인이라면 세척과 광택으로도 밝아질 수 있습니다. 반대로 도금층 자체가 닳은 경우라면 세척만으로 처음의 하얀 광택을 되돌리기 어렵습니다.',
      '반지의 손바닥 쪽, 목걸이 체인 마디, 팔찌 잠금장치처럼 계속 닿고 움직이는 부위가 노랗게 보인다면 로듐 도금 마모 가능성이 큽니다. 이때는 제품 상태를 보고 광택 후 재도금이 가능한지 확인하는 편이 좋습니다.',
    ],
    bullets: [
      '세척 가능: 유분, 먼지, 화장품, 비누 잔여물로 탁해진 경우',
      '광택 필요: 생활 스크래치가 많아 표면이 뿌옇게 보이는 경우',
      '재도금 필요: 로듐 도금이 닳아 바탕 색이 올라온 경우',
      '점검 필요: 보석 주변 때, 발 손상, 체인 늘어짐이 함께 보이는 경우',
    ],
    image: {
      src: '/Image/guide/white-gold-rhodium-plating.webp',
      alt: '화이트골드 로듐 도금과 광택 작업을 위한 반지와 도구',
      caption: '화이트골드 재도금은 세척·광택으로 해결되는 상태인지 먼저 확인한 뒤 진행하는 것이 좋습니다.',
    },
  },
  {
    title: '화이트골드 반지·목걸이 맡기기 전 확인할 것',
    paragraphs: [
      '화이트골드 반지나 목걸이를 맡기기 전에는 소재와 세팅 상태를 확인해야 합니다. 14K, 18K, 585, 750 같은 각인이 남아 있는지, 다이아나 큐빅이 세팅되어 있는지, 유색석이나 진주처럼 열과 약품에 민감한 보석이 있는지에 따라 작업 방식이 달라집니다.',
      '특히 전체 큐빅 반지, 얇은 체인, 오래 착용해 마디가 약해진 목걸이는 단순 도금보다 구조 점검이 먼저일 수 있습니다. 종로금은방에 방문하기 전 변색 부위가 잘 보이는 사진을 준비하면 상담이 빨라집니다.',
    ],
    bullets: [
      '제품 안쪽 각인: 14K, 18K, 585, 750 여부',
      '보석 세팅: 다이아, 큐빅, 유색석, 진주 여부',
      '변색 위치: 반지 아래쪽, 체인 마디, 잠금장치 주변',
      '착용 기간: 마지막 세척·도금 이후 얼마나 지났는지',
      '손상 여부: 끊어짐, 발 벌어짐, 체인 늘어짐 동반 여부',
    ],
  },
  {
    title: '화이트골드 변색을 늦추는 관리법',
    paragraphs: [
      '화이트골드 변색을 완전히 막을 수는 없지만 늦출 수는 있습니다. 착용 후 부드러운 천으로 땀과 유분을 닦고, 다른 반지나 목걸이와 부딪히지 않게 따로 보관하는 것이 기본입니다.',
      '향수, 헤어스프레이, 화장품, 세제, 수영장 염소 성분은 주얼리 표면에 영향을 줄 수 있습니다. 특히 화이트골드 반지는 손을 자주 씻고 물건을 잡는 과정에서 마찰이 많아 목걸이보다 도금 마모가 빠르게 느껴질 수 있습니다.',
    ],
    bullets: [
      '착용 후 마른 부드러운 천으로 닦기',
      '반지와 목걸이를 개별 파우치나 칸에 따로 보관하기',
      '세제, 락스, 수영장 물, 향수와 직접 접촉 줄이기',
      '운동, 청소, 샤워 전에는 가능하면 빼두기',
      '정기적으로 세척과 광택 상태 점검하기',
    ],
    image: {
      src: '/Image/guide/white-gold-care-storage.webp',
      alt: '화이트골드 반지와 목걸이를 따로 보관하는 관리 이미지',
      caption: '화이트골드 주얼리는 착용 후 닦고 따로 보관하는 습관만으로도 스크래치와 변색 체감을 줄일 수 있습니다.',
    },
  },
  {
    title: '화이트골드 변색 상담 체크리스트',
    paragraphs: [
      '화이트골드 변색 상담은 사진만으로도 어느 정도 방향을 잡을 수 있지만, 최종 작업은 실물 확인 후 결정하는 것이 정확합니다. 변색처럼 보여도 세척으로 끝나는 경우가 있고, 반대로 도금보다 수리나 세팅 점검이 먼저 필요한 경우도 있습니다.',
      '상담 전에는 변색 부위, 전체 형태, 보석 세팅 부분을 각각 찍어두세요. 반지라면 안쪽 각인과 아래쪽 마모 부위, 목걸이라면 잠금장치와 체인 마디 사진이 도움이 됩니다.',
    ],
    bullets: [
      '전체 제품 사진 1장',
      '변색이 가장 잘 보이는 근접 사진',
      '반지 안쪽 각인 또는 목걸이 잠금장치 사진',
      '보석 세팅 부위 확대 사진',
      '마지막 세척·도금 시점',
      '희망 수령일과 착용 예정일',
    ],
  },
]

const cautions = [
  '화이트골드 변색은 제품 상태에 따라 세척, 광택, 재도금, 수리 중 필요한 작업이 달라질 수 있습니다.',
  '진주나 일부 유색석이 있는 제품은 일반 도금·세척 방식이 제한될 수 있습니다.',
  '얇은 체인이나 오래 착용한 제품은 도금 전 구조 점검이 먼저 필요할 수 있습니다.',
]

const relatedLinks = [
  { to: '/repair', label: '수리·AS 안내', description: '세척, 광택, 도금 상담이 필요하다면' },
  { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 비용', description: '반지 수리 기준 함께 보기' },
  { to: '/guide/silver-ring-repair-cost', label: '은반지 수리 비용', description: '변색과 광택 기준 비교' },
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
        { name: '화이트골드 변색', path: pagePath },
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
        dateModified: updatedAt,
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: 'GIA · 화이트골드와 백금', url: 'https://4cs.gia.edu/en-us/blog/pick-right-white-metal-engagement-wedding-ring/', note: '화이트골드의 합금과 로듐 도금에 따른 표면 차이를 비교할 수 있습니다.' },
    ]"
    category="관리"
    keyword="화이트골드 변색"
    inquiry-type="repair"
    inquiry-topic="화이트골드 변색"
    title="화이트골드 변색 원인과 도금 관리, 반지·목걸이 맡기기 전 기준"
    lead="화이트골드 변색은 반지와 목걸이를 오래 착용했을 때 자주 생기는 관리 고민입니다. 실제 금이 녹슨 것이라기보다 로듐 도금 마모, 생활 스크래치, 화장품·세제·땀 접촉 때문에 누렇게 보이는 경우가 많아 세척과 재도금 기준을 나눠 확인해야 합니다."
    :published-at="publishedAt"
    :updated-at="updatedAt"
    :hero-image="ogImage"
    hero-alt="화이트골드 변색 원인과 도금 관리"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
