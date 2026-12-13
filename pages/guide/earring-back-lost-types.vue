<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/earring-back-lost-types'
const pageTitle = '귀걸이 뒷마개 분실, 종류별 교체 기준 | 귀족'
const pageDescription = '귀걸이 뒷마개를 잃어버렸을 때 나비형, 실리콘, 나사형, 원터치 잠금 차이와 사진 상담 전 확인할 침 굵기·소재·착용감을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/earring-back-types-hero.webp`
const publishedAt = '2026-07-09'

const faqItems = [
  {
    question: '귀걸이 뒷마개만 따로 교체할 수 있나요?',
    answer: '가능한 경우가 많습니다. 다만 귀걸이 침 굵기와 길이, 소재, 잠금 방식이 맞아야 빠지지 않고 편하게 착용할 수 있어 실물 또는 근접 사진 확인이 필요합니다.',
  },
  {
    question: '아무 뒷마개나 끼워도 되나요?',
    answer: '겉보기에는 맞아 보여도 침 굵기와 홈 위치가 맞지 않으면 헐겁거나 너무 뻑뻑할 수 있습니다. 특히 금귀걸이는 같은 색보다 소재와 규격을 먼저 확인하는 것이 좋습니다.',
  },
  {
    question: '나사형 귀걸이 뒷마개가 더 안전한가요?',
    answer: '나사형은 돌려 잠그는 구조라 분실 위험을 줄이는 데 도움이 됩니다. 대신 착용과 탈착이 번거로울 수 있어 어린이용, 고가 스톤 귀걸이, 자주 빠지는 귀걸이에 주로 비교합니다.',
  },
  {
    question: '실리콘 뒷마개는 금귀걸이에 써도 되나요?',
    answer: '보조용으로 쓸 수 있지만 제품에 따라 고정력이 달라집니다. 장기간 착용하거나 고가 제품이라면 실리콘만 쓰기보다 금속 뒷마개 또는 이중 구조를 함께 상담하는 편이 좋습니다.',
  },
]

const quickAnswers = [
  '귀걸이 뒷마개 분실 시에는 색상보다 침 굵기, 침 길이, 홈 위치, 소재가 먼저 맞아야 합니다.',
  '나비형은 기본형, 실리콘은 가벼운 보조용, 나사형은 분실 방지에 유리하고, 원터치형은 구조 자체 점검이 필요합니다.',
  '상담 전 귀걸이 앞면, 침 옆면, 남아 있는 뒷마개, 각인 사진을 준비하면 교체 가능 여부를 빠르게 확인할 수 있습니다.',
]

const sections = [
  {
    title: '귀걸이 뒷마개 분실, 먼저 확인할 것',
    paragraphs: [
      '귀걸이 뒷마개 분실을 검색하는 분들은 대부분 “뒷마개만 새로 살 수 있는지”, “집에 있는 다른 뒷마개를 끼워도 되는지”가 궁금합니다. 결론부터 말하면 교체 가능한 경우가 많지만, 아무 뒷마개나 맞는 것은 아닙니다.',
      '귀걸이 침은 제품마다 굵기와 길이, 홈 위치가 다릅니다. 뒷마개가 너무 헐거우면 착용 중 빠질 수 있고, 너무 뻑뻑하면 귀걸이 침이 휘거나 착용할 때 불편할 수 있습니다. 그래서 분실 후에는 제품 형태를 먼저 확인하는 것이 좋습니다.',
    ],
    bullets: [
      '침 굵기: 뒷마개 구멍과 맞아야 고정됩니다.',
      '침 길이: 귓불 두께와 뒷마개 높이에 영향을 줍니다.',
      '홈 위치: 나비형 뒷마개가 걸리는 지점을 확인합니다.',
      '소재: 14K, 18K, 실버, 도금 여부를 구분합니다.',
    ],
    image: {
      src: '/Image/guide/earring-back-replacement-check.webp',
      alt: '귀걸이 뒷마개 분실 후 침 굵기와 잠금 상태를 확인하는 상담 장면',
      caption: '뒷마개 교체는 침 굵기와 홈 위치가 맞아야 착용 중 빠짐을 줄일 수 있습니다.',
    },
  },
  {
    title: '귀걸이 뒷마개 종류별 차이',
    paragraphs: [
      '귀걸이 뒷마개 종류는 크게 나비형, 실리콘형, 나사형, 원터치 잠금, 클립형으로 나눠볼 수 있습니다. 일반 스터드 귀걸이는 나비형 클러치가 가장 익숙하고, 가벼운 귀걸이는 실리콘 뒷마개를 함께 쓰는 경우가 많습니다.',
      '고가 스톤이 들어간 귀걸이나 어린이 귀걸이는 나사형을 비교하기도 합니다. 후프나 원터치 귀걸이는 뒷마개만 따로 끼우는 구조가 아니라 잠금 장치 자체가 제품에 붙어 있어, 헐거움이나 파손 여부를 같이 봐야 합니다.',
    ],
    bullets: [
      '나비형 뒷마개: 가장 흔한 기본형, 침 굵기와 홈 위치 확인',
      '실리콘 뒷마개: 가볍고 부드럽지만 고정력은 제품별 차이 큼',
      '나사형 뒷마개: 돌려 잠그는 구조, 분실 방지에 유리',
      '원터치 잠금: 후프 귀걸이에 많고 힌지와 잠금 장치 점검 필요',
      '클립형 귀걸이: 귓불을 집는 구조라 압박감과 스프링 상태 확인',
    ],
  },
  {
    title: '같은 금색이어도 소재와 규격을 봐야 합니다',
    paragraphs: [
      '귀걸이 뒷마개를 고를 때 가장 흔한 실수는 색만 맞추는 것입니다. 옐로우골드처럼 보여도 14K, 18K, 도금, 실버 도금 제품이 섞일 수 있고, 색이 비슷해도 장기간 착용감과 관리 방식이 달라질 수 있습니다.',
      '금귀걸이라면 제품 안쪽이나 침 부분에 14K, 18K, 585, 750 같은 각인이 있는지 확인해보세요. 각인이 보이지 않거나 오래된 제품이라면 사진만으로 단정하기 어렵기 때문에 실물 확인이 더 정확합니다.',
    ],
    bullets: [
      '14K, 18K, 585, 750 각인 확인',
      '침이 휘었는지, 끝이 거칠지 않은지 확인',
      '남아 있는 한쪽 뒷마개가 있다면 같이 지참',
      '금속에 민감한 편이라면 소재를 먼저 상담',
    ],
  },
  {
    title: '선물용 귀걸이는 착용 습관까지 확인하세요',
    paragraphs: [
      '선물용 귀걸이는 디자인만 보고 고르면 뒷마개가 불편할 수 있습니다. 귀걸이를 자주 잃어버리는 분이라면 나사형이나 고정력이 좋은 뒷마개를 비교하는 것이 좋고, 착용과 탈착이 쉬운 것을 원한다면 기본 나비형이 편할 수 있습니다.',
      '어린이용 귀걸이나 매일 착용하는 작은 스터드 귀걸이는 뒷마개 끝이 너무 날카롭지 않은지, 잠잘 때 눌리지 않는지까지 봐야 합니다. 귀걸이는 작은 부속 하나가 착용 만족도를 크게 바꿉니다.',
    ],
    bullets: [
      '자주 분실함: 나사형 또는 고정력 높은 구조 비교',
      '착용 편의성 우선: 나비형 또는 실리콘 보조형 비교',
      '어린이용: 끝 마감, 압박감, 탈착 난이도 확인',
      '고가 스톤 귀걸이: 빠짐 방지와 사후 점검 가능 여부 확인',
    ],
  },
  {
    title: '사진 상담 전 체크리스트',
    paragraphs: [
      '귀걸이 뒷마개 분실 상담은 사진만 잘 준비해도 훨씬 빨라집니다. 귀걸이 앞면 사진만 있으면 디자인은 알 수 있지만, 침 굵기와 홈 위치를 보기 어렵습니다. 침이 보이는 옆면 사진과 남아 있는 뒷마개 사진을 함께 보내주세요.',
      '한쪽만 분실했다면 남아 있는 뒷마개를 기준으로 맞추는 것이 가장 좋습니다. 양쪽을 모두 잃어버렸다면 귀걸이 침 부분을 밝은 곳에서 가까이 찍어주시면 상담 방향을 잡기 쉽습니다.',
    ],
    bullets: [
      '귀걸이 앞면 전체 사진',
      '침이 보이는 옆면 근접 사진',
      '남아 있는 뒷마개 사진',
      '14K, 18K, 585, 750 등 각인 사진',
      '평소 뒷마개가 헐거웠는지, 너무 뻑뻑했는지',
    ],
  },
]

const cautions = [
  '사진 상담은 교체 방향을 잡는 데 도움이 되지만, 최종 맞춤 여부는 실물 확인 후 달라질 수 있습니다.',
  '침이 이미 휘었거나 끝이 손상된 귀걸이는 뒷마개 교체만으로 해결되지 않을 수 있습니다.',
  '고가 보석 귀걸이는 뒷마개뿐 아니라 세팅 흔들림도 함께 점검하는 것이 좋습니다.',
]

const relatedLinks = [
  { to: '/guide/earring-types-guide', label: '귀걸이 종류 비교', description: '스터드·후프·드롭·클립형 차이' },
  { to: '/guide/earring-post-bent-repair', label: '귀걸이 침 수리', description: '휘어짐·부러짐과 침 교체 기준' },
  { to: '/contact', label: '사진 상담 문의', description: '사진을 보내고 교체 가능 여부 확인' },
  { to: '/guide/jongno-jewelry-store-visit-guide', label: '방문 전 준비물', description: '매장 상담 전 사진 준비 기준' },
]

const gmSourceNote = 'GIA 자료는 마찰식 귀걸이 뒷마개가 침을 잡는 원리와 장력의 영향을 설명합니다. 모든 종류의 뒷마개가 서로 호환된다는 뜻은 아니며, 교체할 때는 침과 잠금 구조에 맞는 부속인지 확인해야 합니다.'
const gmSources = [
  {
    "label": "GIA — 마찰식 귀걸이 뒷마개의 구조와 장력",
    "url": "https://www.gia.edu/bench-tip-how-to-adjust-earring-back",
    "note": "마찰식 뒷마개의 고정 원리와 느슨하거나 과도한 장력의 영향"
  }
]

const updatedAt = '2026-09-06'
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
        { name: '귀걸이 뒷마개 분실', path: pagePath },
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
        dateModified: updatedAt || publishedAt,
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
    :updated-at="updatedAt || undefined"
    :sources="gmSources"
    :source-note="gmSourceNote"
    category="수리"
    keyword="귀걸이 뒷마개 분실"
    inquiry-type="repair"
    inquiry-topic="귀걸이 뒷마개 교체 상담"
    title="귀걸이 뒷마개 분실, 종류별 교체 기준"
    lead="귀걸이 뒷마개를 잃어버렸을 때는 같은 금색을 찾는 것보다 침 굵기, 홈 위치, 소재, 잠금 방식이 맞는지 먼저 봐야 합니다. 나비형, 실리콘, 나사형, 원터치 잠금 차이를 알고 상담하면 불필요한 재구매를 줄일 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="귀걸이 뒷마개 분실 후 교체할 수 있는 나비형 실리콘 나사형 뒷마개"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
