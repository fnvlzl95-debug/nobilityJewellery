<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-necklace-cleaning-storage'
const pageTitle = '진주 목걸이 세척·보관법, 광택과 실 손상 줄이는 관리 순서 | 귀족'
const pageDescription = '진주 목걸이 세척·보관법을 착용 후 닦기, 미지근한 비눗물 세척, 평평하게 건조·보관하는 순서로 정리하고 초음파·스팀·화학 세척 주의점을 설명합니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-necklace-care-hero.webp`
const publishedAt = '2026-08-02'

const faqItems = [
  {
    question: '진주 목걸이를 물로 씻어도 되나요?',
    answer: '상태가 양호한 진주는 필요할 때 미지근한 물과 순한 비누로 부드럽게 닦을 수 있습니다. 다만 줄에 꿴 목걸이는 오래 담그지 말고 세척 뒤 평평하게 놓아 실과 매듭까지 완전히 마른 다음 착용하세요.',
  },
  {
    question: '진주 목걸이를 초음파 세척기에 넣어도 되나요?',
    answer: '넣지 않는 것이 안전합니다. GIA는 진주에 초음파와 스팀 세척기를 사용하지 말라고 안내합니다. 진주층과 접착 부위, 연결 실이 손상될 수 있어 부드러운 천과 순한 세척만 사용하세요.',
  },
  {
    question: '치약이나 알코올로 진주를 닦아도 되나요?',
    answer: '사용하지 마세요. 치약 같은 연마제는 부드러운 진주 표면을 긁을 수 있고 알코올, 향수, 헤어스프레이 등 화학 성분은 광택과 표면에 영향을 줄 수 있습니다.',
  },
  {
    question: '세척한 진주 목걸이는 어떻게 말리나요?',
    answer: '깨끗한 부드러운 수건 위에 목걸이를 원래 형태대로 평평하게 놓고 자연 건조하세요. 젖은 줄을 당기거나 걸어두지 말고, 실과 매듭이 완전히 마르기 전에는 착용하거나 보관함에 넣지 않는 것이 좋습니다.',
  },
  {
    question: '진주 목걸이 줄 교체 시기는 어떻게 알 수 있나요?',
    answer: '진주 사이 실이 길게 드러나고, 색이 어두워지거나 보풀이 생기며, 잠금장식 옆 실이 얇아졌다면 점검이 필요합니다. 착용 횟수보다 실의 늘어짐과 마모 상태를 기준으로 교체 여부를 판단하세요.',
  },
]

const quickAnswers = [
  '진주는 착용할 때마다 매우 부드러운 마른 천으로 땀과 화장품 잔여물을 닦는 것이 기본입니다.',
  '필요한 경우에만 미지근한 물과 순한 비누로 부드럽게 세척하고, 목걸이 실과 매듭까지 평평하게 완전히 말리세요.',
  '초음파·스팀·연마제·강한 화학 세척을 피하고, 다른 주얼리와 닿지 않도록 부드러운 파우치에 평평하게 보관하세요.',
]

const sections = [
  {
    title: '진주는 모스 경도 2.5의 부드러운 보석입니다',
    paragraphs: [
      '진주는 표면의 진주층이 빛을 반사해 특유의 광택을 만듭니다. GIA의 진주 관리 가이드에 따르면 진주의 모스 경도는 2.5로, 단단한 보석이나 거친 물체에 닿으면 쉽게 긁히고 마모될 수 있습니다.',
      '세척할 때 금속 주얼리와 같은 강한 방법을 적용하면 안 되는 이유입니다. 표면을 세게 문질러 광택을 되살리려 하기보다 오염이 쌓이지 않도록 착용 직후 가볍게 닦는 관리가 우선입니다.',
    ],
    bullets: [
      '다이아몬드·사파이어·금속 체인과 분리',
      '거친 수건이나 주방용 수세미 사용 금지',
      '진주 표면을 반복해서 강하게 문지르지 않기',
      '높은 열과 지나치게 건조한 장소 피하기',
      '흠집과 벗겨짐이 보이면 세척 전 상태 점검',
    ],
  },
  {
    title: '향수와 화장품은 먼저, 진주 목걸이는 마지막에 착용하세요',
    paragraphs: [
      '향수, 헤어스프레이, 로션과 화장품은 먼저 사용하고 피부가 마른 뒤 진주 목걸이를 착용하세요. 땀과 화장품의 산성 성분이 반복해서 남으면 진주 표면과 연결 실에 영향을 줄 수 있습니다.',
      '벗은 뒤에는 매우 부드럽고 깨끗한 천으로 진주 한 알씩과 잠금장식을 가볍게 훑어주세요. 매번 물세척할 필요는 없습니다. 착용 직후 잔여물을 닦아내는 습관이 강한 세척의 필요성을 줄입니다.',
    ],
    bullets: [
      '메이크업·로션·향수·헤어스프레이를 먼저 사용',
      '외출 준비의 마지막 단계에 진주 착용',
      '귀가 후 가장 먼저 진주 목걸이 분리',
      '부드러운 마른 천으로 땀과 잔여물 닦기',
      '천에 금속 광택제나 세척제가 묻지 않았는지 확인',
    ],
  },
  {
    title: '미지근한 비눗물 세척은 짧고 부드럽게 하세요',
    paragraphs: [
      '착용 후 닦기만으로 지워지지 않는 오염은 미지근한 물에 순한 비누를 아주 소량 풀어 관리할 수 있습니다. 깨끗한 부드러운 천에 세척액을 묻혀 진주 표면을 가볍게 닦고, 필요한 부분만 초극세모 브러시로 힘을 주지 않고 정리하세요.',
      'GIA는 미지근한 비눗물을 진주의 간헐적인 세척 방법으로 안내하지만, 줄에 꿴 제품은 실이 완전히 마른 뒤 착용해야 한다고 강조합니다. 오래된 실, 접착식 장식, 상태를 모르는 제품은 물에 담그기보다 먼저 전문가에게 확인하세요.',
    ],
    bullets: [
      '깨끗한 미지근한 물과 순한 비누 소량 준비',
      '부드러운 천으로 진주 표면을 가볍게 닦기',
      '매듭과 구멍 주변을 잡아당기지 않기',
      '깨끗한 물을 묻힌 천으로 비누 잔여물 제거',
      '부드러운 수건 위에 평평하게 놓아 완전 건조',
    ],
    image: {
      src: '/Image/guide/pearl-necklace-cleaning-tools.webp',
      alt: '진주 목걸이와 미지근한 비눗물, 부드러운 천과 초극세모 브러시',
      caption: '진주 세척은 강한 장비보다 순한 비눗물과 깨끗하고 부드러운 도구를 사용해 짧게 진행합니다.',
    },
  },
  {
    title: '초음파·스팀·연마제와 화학 세척은 피하세요',
    paragraphs: [
      '초음파 세척기의 진동과 스팀의 열은 진주에 적합하지 않습니다. GIA는 두 방법 모두 진주에 사용하지 말라고 명시합니다. 세척기 사용 가능 표시가 있더라도 진주 목걸이는 다른 금속 주얼리와 분리해 직접 관리해야 합니다.',
      '치약, 베이킹소다, 은 광택제처럼 연마 성분이 있는 제품도 피하세요. 표면이 순간적으로 깨끗해 보일 수 있지만 미세한 흠집과 광택 저하를 만들 수 있습니다. 향수나 알코올을 세척제로 사용하는 것도 적절하지 않습니다.',
    ],
    bullets: [
      '초음파 세척기 사용 금지',
      '스팀 세척과 뜨거운 물 사용 금지',
      '치약·베이킹소다·연마제 사용 금지',
      '은 세척액과 금속 광택천 사용 금지',
      '알코올·향수·강한 세제에 직접 노출 금지',
    ],
  },
  {
    title: '걸지 말고 부드러운 파우치에 평평하게 보관하세요',
    paragraphs: [
      '세척한 목걸이는 실과 매듭까지 완전히 마른 것을 확인한 뒤 보관해야 합니다. 젖은 실은 늘어나기 쉽고 오염이 달라붙을 수 있습니다. 말릴 때와 보관할 때 모두 목걸이를 걸어두기보다 부드러운 수건이나 파우치 안에 평평하게 놓으세요.',
      '진주보다 단단한 보석과 금속은 표면을 긁을 수 있으므로 한 칸에 섞지 않는 것이 좋습니다. 밀폐 용기 안에서 장기간 지나치게 건조해지는 환경과 직사광선, 난방기 주변의 높은 열도 피하세요.',
    ],
    bullets: [
      '실과 매듭이 완전히 마른 뒤 수납',
      '부드러운 천 파우치나 안감 있는 칸 사용',
      '목걸이를 걸지 않고 자연스러운 형태로 눕히기',
      '다른 보석과 금속 주얼리에서 분리',
      '직사광선·고온·지나치게 건조한 장소 피하기',
    ],
  },
  {
    title: '세척할 때 실·매듭·잠금장식도 함께 점검하세요',
    paragraphs: [
      '진주 표면만 깨끗해도 연결 실이 약하면 착용 중 끊어질 수 있습니다. 목걸이를 평평하게 놓고 진주 사이로 실이 과도하게 드러나는지, 매듭이 풀리거나 검게 변했는지, 잠금장식 옆 실에 보풀이 생겼는지 살펴보세요.',
      'GIA는 실크 줄이 어두워지고 늘어나거나 얇아지면 다시 꿸 필요가 있다고 안내합니다. 무조건 일정한 개월 수를 적용하기보다 착용 빈도와 현재 상태를 기준으로 점검하고, 이상이 보이면 끊어지기 전에 줄 교체 상담을 받는 편이 안전합니다.',
    ],
    bullets: [
      '진주 사이 실 노출과 전체 길이 변화',
      '매듭의 풀림·변색·보풀',
      '잠금장식 연결부의 마모',
      '진주 구멍 주변 깨짐과 표면 벗겨짐',
      '끊어지기 전 줄 교체와 잠금장식 점검',
    ],
  },
]

const cautions = [
  '진주가 접착된 장식이나 오래된 실은 물에 닿으면 문제가 생길 수 있으므로 구조와 상태를 모르면 세척 전에 확인하세요.',
  '세척 뒤 젖은 목걸이를 당기거나 걸어두면 실이 늘어날 수 있으므로 평평하게 놓고 완전히 말리세요.',
  '표면이 벗겨지거나 진주 구멍 주변이 깨진 제품은 집에서 문지르지 말고 수리 가능 여부를 먼저 점검하세요.',
]

const relatedLinks = [
  { to: '/guide/pearl-necklace-restringing', label: '진주 목걸이 줄 교체', description: '늘어진 실과 매듭 교체 신호를 확인하세요' },
  { to: '/guide/pearl-value-factors', label: '진주 등급 보는 법', description: '광택·표면·진주층의 가치 요소를 비교하세요' },
  { to: '/guide/pearl-real-vs-fake-identification', label: '진주 진짜 가짜 구별법', description: '양식·천연·모조 진주의 확인 순서를 보세요' },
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
        { name: '진주 목걸이 세척·보관법', path: pagePath },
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
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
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
      { label: 'GIA · 진주 관리와 세척', url: 'https://www.gia.edu/pearl-care-cleaning', note: '진주가 닿는 화학물질과 세척 방식, 실을 말리는 방법을 설명합니다.' },
    ]"
    category="관리"
    keyword="진주 목걸이 세척 보관법"
    inquiry-type="repair"
    inquiry-topic="진주 목걸이 관리 상담"
    title="진주 목걸이 세척·보관법, 광택과 실 손상 줄이는 관리 순서"
    lead="진주 목걸이 세척·보관법의 핵심은 강하게 닦는 것이 아니라 오염을 바로 제거하고 실까지 완전히 말리는 것입니다. 착용 후 닦기, 필요할 때의 순한 비눗물 세척, 평평한 건조와 분리 보관 순서로 관리해야 진주 광택과 연결 실의 손상을 줄일 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="진주 목걸이와 부드러운 천, 안감 있는 파우치로 구성한 세척 보관법"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
