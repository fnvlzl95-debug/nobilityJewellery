<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-necklace-restringing'
const pageTitle = '진주 목걸이 줄 교체, 종로 수리 전 확인할 것 | 귀족'
const pageDescription = '진주 목걸이 줄 교체 시기와 개별 매듭, 실 굵기, 잠금장식 점검 기준, 종로 수리 상담 전에 준비할 사진과 정보를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-necklace-restringing-hero.webp`
const publishedAt = '2026-07-11'

const faqItems = [
  {
    question: '진주 목걸이 줄은 언제 교체해야 하나요?',
    answer: '진주 사이로 실이 길게 보이거나 전체 길이가 늘어졌을 때, 실이 검게 변하거나 보풀이 생겼을 때, 잠금장식 부근의 실이 얇아졌을 때 점검하는 것이 좋습니다. 끊어진 뒤보다 이상 징후가 보일 때 교체하는 편이 안전합니다.',
  },
  {
    question: '진주 사이마다 매듭을 꼭 넣어야 하나요?',
    answer: '개별 매듭은 줄이 끊어졌을 때 여러 알이 한꺼번에 빠지는 것을 줄이고 진주끼리 직접 부딪히는 것을 완화합니다. 다만 진주 크기, 구멍 상태, 디자인에 따라 알맞은 방식이 달라 실물 확인이 필요합니다.',
  },
  {
    question: '잠금장식만 새것으로 바꿀 수 있나요?',
    answer: '잠금장식만 교체할 수 있는 경우도 있지만 연결 부위의 실이 함께 닳아 있다면 줄 교체를 같이 검토해야 합니다. 기존 장식의 고리 크기와 작동 상태도 확인합니다.',
  },
  {
    question: '진주 목걸이 줄 교체 비용과 기간은 어떻게 정해지나요?',
    answer: '진주 개수와 크기, 전체 길이, 개별 매듭 여부, 실 종류, 잠금장식 교체 여부에 따라 달라집니다. 진주 구멍이나 장식에 추가 손상이 있으면 작업 범위가 달라져 정확한 비용과 기간은 실물 확인 후 안내됩니다.',
  },
  {
    question: '끊어진 진주 목걸이도 사진으로 먼저 상담할 수 있나요?',
    answer: '전체 모양, 끊어진 부위, 남은 실, 잠금장식, 빠진 진주를 함께 찍으면 1차 상담에 도움이 됩니다. 빠진 진주가 있다면 작은 봉투나 부드러운 케이스에 따로 보관해 가져오세요.',
  },
]

const quickAnswers = [
  '진주 사이의 실이 드러나거나 목걸이 전체가 늘어졌다면 줄이 끊어지기 전에 교체 상태를 확인하는 것이 좋습니다.',
  '개별 매듭은 분실과 마찰을 줄이는 데 도움이 되지만 진주 크기와 구멍 상태에 맞춰 작업해야 합니다.',
  '상담 전에는 목걸이 전체, 실이 늘어난 부분, 잠금장식, 빠진 진주를 각각 촬영해두면 확인이 빨라집니다.',
]

const sections = [
  {
    title: '진주 목걸이 줄 교체가 필요한 신호',
    paragraphs: [
      '진주 목걸이는 금속 체인과 달리 진주를 잇는 실이나 와이어가 착용할수록 조금씩 마모됩니다. 겉으로 멀쩡해 보여도 진주 사이 간격이 벌어지고 실이 길게 노출되면 줄이 늘어난 상태일 수 있습니다.',
      '향수, 화장품, 땀에 반복해서 닿은 실은 색이 어두워지거나 보풀이 생기기도 합니다. 특히 잠금장식 바로 옆은 당기는 힘이 집중되는 곳이므로 다른 부분보다 먼저 얇아지지 않았는지 살펴보세요.',
    ],
    bullets: [
      '진주 사이로 실이 이전보다 길게 보임',
      '목걸이를 들었을 때 전체 길이가 처지거나 배열이 고르지 않음',
      '실이 검게 변하고 보풀이나 갈라짐이 보임',
      '잠금장식 연결 부위의 실이 얇아지거나 흔들림',
      '몇 알이 빠졌거나 진주 구멍 주변이 깨져 있음',
    ],
  },
  {
    title: '개별 매듭과 무매듭 방식의 차이',
    paragraphs: [
      '진주 한 알마다 사이에 매듭을 넣는 방식은 줄이 끊어져도 빠져나가는 진주 수를 줄이는 데 도움이 됩니다. 진주끼리 직접 닿아 마찰하는 것도 완화해 클래식한 진주 목걸이에서 자주 쓰입니다.',
      '하지만 모든 진주 목걸이가 같은 매듭 방식을 쓰는 것은 아닙니다. 작은 진주나 여러 줄 디자인, 구멍이 매우 좁은 제품은 기존 구조와 완성 길이를 함께 봐야 합니다. 단순히 굵은 실을 쓰기보다 진주 구멍에 무리가 없고 매듭 크기가 균일한지가 중요합니다.',
    ],
    bullets: [
      '개별 매듭: 끊어졌을 때 진주가 연속으로 빠지는 위험을 줄임',
      '무매듭 배열: 디자인이 가볍지만 줄 상태를 더 자주 확인할 필요가 있음',
      '실 굵기: 진주 구멍과 매듭 크기에 맞아야 배열이 자연스러움',
      '완성 길이: 매듭 수가 늘면 기존 길이와 차이가 생길 수 있어 사전 확인 필요',
    ],
  },
  {
    title: '줄만 보지 말고 잠금장식과 진주도 확인하세요',
    paragraphs: [
      '진주 목걸이 줄 교체를 맡길 때는 실만 새로 바꾸는지, 잠금장식과 연결 고리까지 손보는지 구분해야 합니다. 잠금장식이 잘 닫히지 않거나 안전 고리가 헐거우면 새 줄을 연결해도 착용 중 풀릴 수 있습니다.',
      '진주 구멍 주변이 깨졌거나 표면이 벗겨진 알이 있는지도 확인합니다. 기존 순서를 그대로 유지할지, 크기 차이가 있는 진주를 다시 배열할지에 따라 완성 모습이 달라질 수 있으므로 맡기기 전에 요청 사항을 정리해두는 것이 좋습니다.',
    ],
    bullets: [
      '잠금장치가 끝까지 닫히고 쉽게 풀리지 않는지',
      '연결 고리가 벌어지거나 마모되지 않았는지',
      '진주 구멍 주변에 깨짐이나 날카로운 부분이 없는지',
      '앞뒤로 크기가 달라지는 배열을 그대로 유지할지',
      '빠진 진주를 보충해야 하는지',
    ],
  },
  {
    title: '비용과 기간이 달라지는 기준',
    paragraphs: [
      '진주 목걸이 줄 교체 비용은 길이만으로 정해지지 않습니다. 진주 개수, 한 알의 크기, 개별 매듭 수, 사용할 실이나 와이어, 잠금장식 재사용 여부가 작업량에 영향을 줍니다.',
      '실을 풀어보니 진주 구멍에 이물질이 많거나 기존 장식이 손상된 경우에는 세척과 부속 교체가 추가될 수 있습니다. 일정이 정해진 예물이나 선물이라면 필요한 날짜를 먼저 알리고, 최종 견적과 수령일은 실물을 확인한 뒤 확정하는 편이 정확합니다.',
    ],
    bullets: [
      '진주 전체 개수와 목걸이 길이',
      '한 알씩 매듭을 넣는지 여부',
      '실, 와이어 등 기존 연결 방식과 새 재료',
      '잠금장식 재사용, 수리 또는 교체 여부',
      '빠진 진주 보충이나 배열 수정 여부',
    ],
  },
  {
    title: '종로 수리 상담 전 준비할 사진',
    paragraphs: [
      '방문 전 사진 상담을 받을 때는 진주만 가까이 찍기보다 목걸이를 바닥에 곧게 펼친 전체 사진을 먼저 준비하세요. 전체 배열과 길이를 본 뒤 실이 드러난 부분, 잠금장식, 손상된 진주를 가까이 촬영하면 작업 범위를 파악하기 쉽습니다.',
      '목걸이가 이미 끊어졌다면 남은 진주를 임의로 다시 꿰거나 접착제로 고정하지 않는 것이 좋습니다. 빠진 알과 잠금장식을 각각 보관하고, 알고 있다면 기존 길이와 빠진 진주 개수도 함께 알려주세요.',
    ],
    bullets: [
      '목걸이를 곧게 펼친 전체 사진',
      '실이 늘어나거나 보풀이 생긴 부분의 근접 사진',
      '잠금장식 앞면과 연결 부위 사진',
      '빠진 진주와 남은 실을 한 화면에 담은 사진',
      '원하는 완성 길이와 필요한 수령 날짜',
    ],
    image: {
      src: '/Image/guide/pearl-necklace-restringing-check.webp',
      alt: '진주 목걸이 줄 교체를 위해 진주 사이에 개별 매듭을 만드는 작업',
      caption: '진주 크기와 구멍에 맞는 실을 사용하고 매듭 간격을 일정하게 맞춰야 완성 배열이 자연스럽습니다.',
    },
  },
  {
    title: '교체 후 오래 착용하는 관리법',
    paragraphs: [
      '진주는 표면이 부드럽고 연결 실도 습기와 화학 성분의 영향을 받을 수 있습니다. 향수, 헤어스프레이, 화장품을 먼저 사용한 뒤 마지막에 착용하고, 벗은 후에는 부드러운 마른 천으로 진주와 잠금장식을 가볍게 닦아주세요.',
      '다른 금속 주얼리와 한 칸에 섞어두면 표면이 긁힐 수 있어 부드러운 파우치나 칸막이 안에 따로 보관하는 것이 좋습니다. 목걸이를 걸어서 오래 보관하면 실이 늘어날 수 있으므로 평평하게 눕혀두는 편이 안전합니다.',
    ],
    bullets: [
      '향수와 화장품 사용 후 마지막에 착용',
      '착용 후 부드러운 천으로 땀과 화장품을 닦기',
      '다른 보석과 닿지 않도록 분리 보관',
      '걸어두기보다 파우치 안에 평평하게 보관',
      '실 노출과 잠금장식 상태를 주기적으로 점검',
    ],
  },
]

const cautions = [
  '진주 목걸이를 물에 오래 담그면 진주뿐 아니라 실과 매듭이 약해질 수 있어 세척 전에 연결 방식을 확인해야 합니다.',
  '끊어진 줄을 접착제로 임시 고정하면 진주 구멍에 접착제가 들어가 재작업이 어려워질 수 있습니다.',
  '진주 보충이 필요한 경우 기존 진주와 색, 크기, 광택이 완전히 같지 않을 수 있어 실물 비교가 필요합니다.',
]

const relatedLinks = [
  { to: '/guide/pearl-necklace-cleaning-storage', label: '진주 목걸이 세척·보관법', description: '광택과 실 손상을 줄이는 관리 순서' },
  { to: '/guide/pearl-value-factors', label: '진주 등급 보는 법', description: '광택·표면·진주층·매칭 비교' },
  { to: '/repair', label: '귀금속 수리 안내', description: '종로 매장 수리 항목과 상담 방법' },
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
    { property: 'og:locale', content: 'ko_KR' },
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
        { name: '진주 목걸이 줄 교체', path: pagePath },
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: 'GIA · 진주 관리와 세척', url: 'https://www.gia.edu/pearl-care-cleaning', note: '진주의 실과 매듭을 보호하는 관리법입니다. 교체 시점은 실제 늘어짐과 마모를 보고 정합니다.' },
    ]"
    category="수리"
    keyword="진주 목걸이 줄 교체"
    inquiry-type="repair"
    inquiry-topic="진주 목걸이 줄 교체 상담"
    title="진주 목걸이 줄 교체, 종로 수리 전 확인할 것"
    lead="진주 목걸이 줄 교체는 실이 완전히 끊어진 뒤에만 필요한 작업이 아닙니다. 진주 사이 간격이 벌어지거나 실이 닳고 잠금장식이 헐거워졌다면 줄, 매듭, 진주 구멍을 함께 점검해야 분실 위험을 줄일 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="진주 목걸이 줄 교체가 필요한 늘어난 실과 잠금장식"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
