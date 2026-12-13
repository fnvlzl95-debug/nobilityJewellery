<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/sapphire-quality-factors'
const pageTitle = '사파이어 등급 보는 법, 색·투명도·컷·처리 기준 | 귀족'
const pageDescription = '사파이어 등급 보는 법을 단일 문자 등급의 한계, 색·투명도·컷·캐럿 평가, 가열·격자 확산 처리와 감별서 확인 순서로 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/sapphire-quality-factors-hero.webp`
const publishedAt = '2026-07-22'

const faqItems = [
  {
    question: 'GIA는 사파이어에 품질 등급을 매기나요?',
    answer: 'GIA는 사파이어와 다른 컬러스톤에 다이아몬드처럼 종합 품질 등급을 부여하지 않습니다. 감별 보고서는 보석의 정체, 천연 또는 합성 여부, 검출 가능한 처리와 요청 시 가능한 산지 의견 등을 제공하므로 판매처의 A·AAA 표기와 구분해야 합니다.',
  },
  {
    question: '사파이어 품질에서 가장 중요한 요소는 무엇인가요?',
    answer: '일반적으로 색이 가장 중요한 품질 요소입니다. 색상, 명도와 채도를 함께 보고 정면에서 색이 고르게 보이는지, 지나치게 어둡거나 회색기가 강하지 않은지, 컬러 조닝이 외관을 방해하지 않는지 확인합니다.',
  },
  {
    question: '내포물이 보이면 낮은 등급의 사파이어인가요?',
    answer: '사파이어에는 결정, 지문 모양의 치유 균열, 컬러 밴드 같은 내포 특징이 나타날 수 있습니다. 존재 자체보다 정면에서 얼마나 눈에 띄는지, 투명도와 빛 반사를 얼마나 방해하는지, 표면에 닿아 내구성에 영향을 주는지를 봐야 합니다.',
  },
  {
    question: '가열 사파이어는 천연 사파이어가 아닌가요?',
    answer: '천연 사파이어에 가열 처리를 했다고 해서 합성석이 되는 것은 아닙니다. 다만 처리 유무와 종류는 가치와 희소성 비교에 중요하며, 고품질 사파이어에서 독립 감정기관이 가열 흔적 없음을 확인하면 프리미엄 요인이 될 수 있습니다.',
  },
  {
    question: '사파이어 산지만 알면 품질을 판단할 수 있나요?',
    answer: '같은 산지에서도 다양한 품질이 생산되므로 산지명만으로 색과 투명도, 컷과 처리 상태를 대신할 수 없습니다. 산지 의견이 중요한 고가 제품은 신뢰할 수 있는 보고서로 확인하고 실물 품질 요소를 별도로 비교하세요.',
  },
]

const quickAnswers = [
  '사파이어 등급 보는 법의 핵심은 판매처별 A·AAA 문자보다 색·투명도·컷·캐럿과 처리 정보를 같은 조건에서 비교하는 것입니다.',
  'GIA는 사파이어에 종합 품질 등급을 매기지 않으며, 색을 가장 중요한 품질 요소로 설명합니다.',
  '가열·격자 확산 등 처리 여부와 천연·합성 여부는 다른 항목이므로 감별서의 표현을 구분해 읽어야 합니다.',
]

const sections = [
  {
    title: '단일 A·AAA보다 평가 기준을 먼저 확인하세요',
    paragraphs: [
      '사파이어 등급을 A, AA, AAA처럼 표시하는 판매처가 있지만 모든 시장이 공유하는 단일 종합 등급표는 아닙니다. 기준이 공개되지 않은 문자는 다른 판매처의 같은 문자와 직접 비교하기 어렵고 색, 처리와 산지 정보를 한 글자로 설명할 수도 없습니다.',
      'GIA 역시 사파이어와 다른 컬러스톤에 종합 품질 등급을 부여하지 않습니다. 따라서 구매 비교표에는 판매 등급만 적지 말고 색, 투명도, 컷, 캐럿과 실측, 처리, 감별서 발행 기관을 각각 나누어 기록하세요.',
    ],
    bullets: [
      '판매처 등급의 세부 기준과 적용 범위 공개 여부',
      '천연·합성 여부와 품질 평가를 별도 항목으로 구분',
      '가열·확산 등 처리 정보 독립 기록',
      '감별서가 품질 등급인지 정체·처리 확인 보고서인지 구분',
    ],
  },
  {
    title: '색은 색상·명도·채도를 함께 봅니다',
    paragraphs: [
      '블루 사파이어는 파란색이라는 이름만으로 품질을 설명할 수 없습니다. 파랑에 보라색이나 녹색이 얼마나 섞였는지 보는 색상, 밝고 어두운 정도인 명도, 색의 강도인 채도를 함께 비교해야 합니다. GIA는 중간에서 중간보다 어두운 명도와 강하거나 선명한 채도의 블루를 선호되는 범위로 설명합니다.',
      '정면에서 돌을 천천히 기울여 컬러 조닝도 확인하세요. 일부 영역만 진하고 다른 부분은 옅은 색 띠가 크게 보이면 전체 색의 균일성에 영향을 줍니다. 서로 다른 조명에서는 파랑의 인상이 달라질 수 있으므로 같은 중성 조명에서 나란히 비교합니다.',
    ],
    bullets: [
      '색상: 순수한 파랑과 보라빛·녹색빛의 정도',
      '명도: 너무 밝아 흐려 보이거나 너무 어두워 검게 보이지 않는지',
      '채도: 회색기 없이 색이 얼마나 강하고 선명한지',
      '컬러 조닝: 정면에서 색 띠와 얼룩이 얼마나 보이는지',
    ],
  },
  {
    title: '투명도는 내포물의 위치와 영향을 봅니다',
    paragraphs: [
      '블루 사파이어에는 광물 결정, 부분적으로 치유된 균열, 지문 같은 무늬와 컬러 밴드가 나타날 수 있습니다. 모든 내포물을 결점으로 단순 계산하기보다 육안으로 보이는 정도와 위치, 크기와 대비를 살펴야 합니다.',
      '정면 중앙의 짙은 내포물은 가장자리의 작은 특징보다 눈에 잘 띌 수 있고, 표면까지 이어진 균열은 내구성 확인이 중요합니다. 반대로 미세한 내포물이 특정 사파이어에 부드러운 벨벳 같은 외관을 만드는 사례도 있어 투명도만 높다고 항상 더 아름다운 것은 아닙니다.',
    ],
    bullets: [
      '육안 거리에서 정면으로 보이는 내포물의 정도',
      '중앙·가장자리 등 위치와 색 대비',
      '빛의 통과와 전체 반짝임을 방해하는 범위',
      '표면 도달 균열과 모서리 손상의 내구성 영향',
    ],
  },
  {
    title: '컷은 창과 소광, 색 분포를 바꿉니다',
    paragraphs: [
      '사파이어 컷은 원석의 색 띠와 다색성, 밝고 어두운 방향을 고려해 최종 정면색을 만드는 과정입니다. 같은 오벌 모양이라도 패싯 각도와 깊이가 다르면 빛이 고르게 돌아오거나 중앙이 비어 보일 수 있습니다.',
      '정면 중앙이 주변보다 지나치게 밝고 투명하게 비쳐 보이는 창, 넓은 부분이 검게 닫혀 보이는 소광을 확인하세요. 돌을 조금 움직였을 때 밝은 영역이 생기 있게 이동하고 정면 전체에서 색과 빛이 균형을 이루는지가 중요합니다.',
    ],
    bullets: [
      '정면 중앙에 배경이 비치는 넓은 창이 있는지',
      '움직여도 검게 남는 넓은 소광 영역이 있는지',
      '외곽선 대칭과 패싯 연결이 안정적인지',
      '컬러 조닝이 컷 방향으로 완화되거나 강조되는지',
    ],
  },
  {
    title: '캐럿과 실측 크기를 함께 비교하세요',
    paragraphs: [
      '캐럿은 무게 단위이며 정면에서 보이는 크기와 같은 뜻이 아닙니다. 깊게 연마된 사파이어는 중량이 아래쪽에 남아 같은 캐럿의 얕은 돌보다 정면 면적이 작아 보일 수 있습니다. 길이·폭·깊이 치수를 함께 기록해야 세팅 후 크기를 예상하기 쉽습니다.',
      '큰 사파이어는 희소성이 가치에 영향을 줄 수 있지만 색과 투명도, 컷과 처리 상태가 다르면 캐럿당 가격을 단순 비교할 수 없습니다. 반지에 사용할 때는 정면 크기뿐 아니라 깊이가 세팅 높이와 착용감에 맞는지도 확인하세요.',
    ],
    bullets: [
      '캐럿 중량과 길이·폭·깊이 밀리미터 치수',
      '정면 면적 대비 깊이에 남은 중량',
      '거들 두께와 모서리 상태',
      '세팅 가능한 높이와 받침 구조',
    ],
  },
  {
    title: '처리 정보와 감별서를 마지막에 대조하세요',
    paragraphs: [
      '가열은 사파이어의 색과 투명도를 개선하기 위해 널리 사용되는 처리입니다. 격자 확산은 열과 원소를 이용해 색을 변화시키는 별도 처리이며, 단순 가열과 같은 항목으로 묶어서는 안 됩니다. 무가열 표기는 판매자의 말만이 아니라 신뢰할 수 있는 감정기관의 검사 결과로 확인하는 편이 안전합니다.',
      '감별서에서는 보석 정체, 천연 또는 합성 여부, 중량과 치수, 형태·컷 스타일, 색, 검출 가능한 처리와 산지 의견을 순서대로 읽으세요. 보고서 번호와 실물 치수가 맞는지 확인하고, 품질과 가격 판단은 감별 정보 위에 색·투명도·컷의 실물 비교를 더해 결정합니다.',
    ],
    bullets: [
      '보석 정체와 천연·합성 여부 확인',
      '가열 흔적, 격자 확산과 기타 검출 처리 구분',
      '보고서 중량·치수와 실물 대조',
      '산지 의견을 품질 보증으로 해석하지 않기',
      '중성 조명에서 여러 사파이어를 나란히 최종 비교',
    ],
    image: {
      src: '/Image/guide/sapphire-inspection-comparison.webp',
      alt: '감정 작업자가 핀셋으로 블루 사파이어 한 개를 기울이며 트레이의 비교용 사파이어 두 개와 색과 컷을 확인하는 모습',
      caption: '감별서 정보와 함께 같은 조명에서 정면색, 컬러 조닝, 창과 소광을 나란히 비교해야 실물 차이를 확인할 수 있습니다.',
    },
  },
]

const cautions = [
  'A·AA·AAA 같은 판매 등급은 기준이 다를 수 있으므로 서로 다른 업체의 문자를 일대일로 환산하지 마세요.',
  '무가열·산지 표기는 가치에 영향을 줄 수 있는 정보이므로 고가 제품은 독립 감정기관 보고서로 확인하세요.',
  '사진의 화이트밸런스와 노출은 파란색의 명도·채도를 바꿀 수 있어 중요한 구매는 같은 조명의 실물 비교가 필요합니다.',
]

const relatedLinks = [
  { to: '/guide/birthstone-necklace-gift-guide', label: '탄생석 종류와 의미', description: '9월 사파이어와 월별 보석 정리' },
  { to: '/guide/gemstone-mohs-hardness-guide', label: '보석 모스 경도 순위', description: '사파이어 경도와 착용 내구성' },
  { to: '/guide/ruby-vs-pink-sapphire-difference', label: '루비·핑크 사파이어 차이', description: '코런덤의 빨강·분홍 색 경계' },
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
        { name: '사파이어 등급 보는 법', path: pagePath },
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
    source-note="이 글의 용어와 선택 기준은 아래 자료를 참고하세요. 귀족에서 상담할 때는 실제 제품의 사양과 희망 조건을 함께 확인합니다."
    :sources="[
      { label: 'GIA · 사파이어 품질 요소', url: 'https://www.gia.edu/sapphire-quality-factor', note: '색상, 투명도, 컷과 중량을 살펴보는 기준을 안내합니다.' },
    ]"
    category="소재·보석"
    keyword="사파이어 등급 보는 법"
    inquiry-type="custom"
    inquiry-topic="사파이어 품질과 처리 정보 비교"
    title="사파이어 등급 보는 법, 색·투명도·컷·처리 기준"
    lead="사파이어에는 다이아몬드처럼 공통으로 쓰이는 종합 품질 등급이 없습니다. 색·투명도·컷·캐럿을 비교하고 가열·격자 확산 처리와 감별서를 확인하는 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="동일 조명에서 색상과 명도, 채도, 컬러 조닝과 빛 반사가 서로 다른 오벌 블루 사파이어 다섯 개 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
