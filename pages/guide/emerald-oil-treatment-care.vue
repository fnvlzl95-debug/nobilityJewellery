<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/emerald-oil-treatment-care'
const pageTitle = '에메랄드 오일 처리 뜻, 감별서 등급과 세척 관리법 | 귀족'
const pageDescription = '에메랄드의 표면 도달 균열을 오일·수지로 충전하는 이유, 감별서의 minor·moderate·significant 표기와 가격 비교, 초음파·스팀을 피하는 세척법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/emerald-oil-treatment-hero.webp`
const publishedAt = '2026-07-29'

const faqItems = [
  {
    question: '에메랄드 오일 처리는 가짜를 만드는 처리인가요?',
    answer: '오일 처리는 천연 에메랄드의 표면까지 이어진 균열에 오일이나 충전재를 넣어 균열이 덜 보이게 하는 투명도 개선 방식입니다. 천연 여부와 처리 여부는 별도 항목이므로 감별서에서 둘을 각각 확인해야 합니다.',
  },
  {
    question: '감별서의 minor, moderate, significant는 무엇인가요?',
    answer: '에메랄드의 투명도 개선 정도를 경미, 중간, 현저로 평가한 표현입니다. 이는 충전 처리가 정면 외관에 미친 정도를 나타내며 에메랄드 전체의 투명도 등급이나 품질 등급과 같지 않습니다.',
  },
  {
    question: 'F1, F2, F3도 같은 뜻인가요?',
    answer: '일부 보고서와 설명에서는 F1을 minor, F2를 moderate, F3를 significant에 대응해 사용합니다. 다만 기관과 보고서 발급 시점에 따라 표기 체계가 다를 수 있으므로 약어만 해석하지 말고 발급 기관의 범례를 확인하세요.',
  },
  {
    question: '오일 처리된 에메랄드는 초음파 세척해도 되나요?',
    answer: '권하지 않습니다. 초음파 진동은 기존 균열이 있는 돌에 부담을 줄 수 있고 스팀의 열은 오일이나 경화되지 않은 수지가 균열 밖으로 나오는 원인이 될 수 있습니다. 미지근한 비눗물과 매우 부드러운 브러시가 더 안전합니다.',
  },
  {
    question: '오일이 빠지면 에메랄드를 다시 처리할 수 있나요?',
    answer: '충전재는 열, 화학물질과 시간에 따라 외관이 달라질 수 있으며 전문 업체가 세척과 재처리를 검토할 수 있습니다. 집에서 임의의 오일을 바르면 오염과 불균일한 충전, 감별 결과 변화가 생길 수 있으므로 먼저 상태와 기존 충전재를 확인하세요.',
  },
]

const quickAnswers = [
  '에메랄드 오일 처리는 표면까지 이어진 균열을 덜 보이게 하는 투명도 개선입니다. 천연 에메랄드에도 적용될 수 있으므로 천연 여부와 처리 정도를 따로 봐야 합니다.',
  '감별서의 minor·moderate·significant 또는 F1·F2·F3는 처리 영향의 정도를 설명하며 보석 전체 품질을 매기는 단일 등급이 아닙니다.',
  '충전 여부를 모르는 에메랄드는 초음파와 스팀, 강한 열·약품을 피하고 미지근한 비눗물과 부드러운 브러시로 짧게 관리하세요.',
]

const sections = [
  {
    title: '오일 처리는 균열을 없애지 않고 덜 보이게 합니다',
    paragraphs: [
      '천연 에메랄드는 육안으로 보이는 내포물과 표면까지 이어지는 균열을 포함하는 경우가 많습니다. 균열 안에 굴절률이 비슷한 투명 물질을 채우면 공기가 있을 때보다 경계가 덜 도드라져 보석이 더 맑게 보일 수 있습니다. 흔히 오일링이라고 부르지만 균열 자체가 사라지거나 강도가 회복되는 것은 아닙니다.',
      '처리된 돌도 천연 에메랄드일 수 있습니다. 천연인지 실험실 성장인지 판단하는 기원 항목과 오일·수지 같은 투명도 개선 항목은 서로 다른 정보입니다. 판매 설명에서 천연이라는 말만 확인하지 말고 충전 유무와 정도, 사용된 물질에 대한 설명을 함께 요청하세요.',
    ],
    bullets: [
      '목적: 표면 도달 균열의 가시성 감소',
      '효과: 외관상 투명도 개선',
      '한계: 균열 제거 또는 내구성 복원 아님',
      '천연 여부와 처리 여부를 별도로 확인',
    ],
  },
  {
    title: '충전재는 오일·왁스·천연 수지와 인공 수지가 있습니다',
    paragraphs: [
      '에메랄드 균열에는 전통적인 오일뿐 아니라 왁스, 천연 수지와 인공 수지가 사용될 수 있습니다. 재료마다 굴절률, 경화 방식과 시간에 따른 안정성이 다르고 한 돌에 여러 재료가 섞이거나 이전 충전재가 교체될 수도 있습니다. 육안으로 정확한 재료를 단정하기 어려운 이유입니다.',
      'GIA는 2024년 12월부터 에메랄드 보고서의 선택 서비스로 충전재 유형 식별을 다시 제공한다고 발표했습니다. 보고서에는 오일·왁스·천연 수지를 포함할 수 있는 Type A, 인공 수지인 Type B 또는 현재 식별할 수 없다는 결론이 표시될 수 있습니다. 모든 기관과 모든 보고서에 같은 항목이 있는 것은 아닙니다.',
    ],
    bullets: [
      'Type A: 오일·왁스·천연 수지를 포함할 수 있음',
      'Type B: 인공 수지',
      '혼합·교체된 충전재는 판정이 제한될 수 있음',
      '보고서 기관·발급일·서비스 범위 확인',
    ],
  },
  {
    title: 'minor·moderate·significant는 전체 품질 등급이 아닙니다',
    paragraphs: [
      'GIA는 에메랄드의 투명도 개선 정도를 minor, moderate와 significant로 설명합니다. 경미한 처리는 정면 외관에 미친 영향이 작고 현저한 처리는 처리 전후 외관 차이가 더 뚜렷하다는 뜻입니다. 일부 자료의 F1, F2와 F3도 이 세 수준에 대응하지만 발급 기관의 범례를 우선해야 합니다.',
      '이 표기는 돌 자체의 내포물이 적다는 의미나 색·컷·가치의 종합 점수가 아닙니다. 내포물이 눈에 많이 보여도 채워진 균열이 적으면 경미한 처리일 수 있고, 현재는 맑아 보여도 큰 균열이 충전돼 있으면 처리 정도가 높을 수 있습니다. 외관과 처리 수준을 각각 비교하세요.',
    ],
    bullets: [
      'minor 또는 F1: 경미한 개선',
      'moderate 또는 F2: 중간 정도 개선',
      'significant 또는 F3: 현저한 개선',
      '처리 수준과 전체 품질·투명도 등급 구분',
    ],
  },
  {
    title: '감별서에서 보석 기원·처리·사진을 순서대로 보세요',
    paragraphs: [
      '먼저 보고서가 제출품을 천연 에메랄드로 식별하는지, 실험실 성장 물질인지 확인합니다. 다음으로 투명도 개선이 검출됐는지와 그 정도를 읽고, 충전재 식별 서비스가 포함됐다면 유형을 확인하세요. 산지 의견은 별도 서비스일 수 있으며 처리 정도와 산지를 혼동하면 안 됩니다.',
      '보고서 번호가 온라인으로 조회되면 발급 기관 데이터와 문서 내용을 대조합니다. 실물의 중량, 치수, 컷 형태, 색과 사진이 문서와 맞는지도 확인하세요. 반지에 세팅된 상태에서는 중량 산정과 일부 검사가 제한될 수 있으므로 보고서가 나석 상태에서 발급됐는지 살펴보는 편이 좋습니다.',
    ],
    bullets: [
      'Natural 또는 Laboratory-grown 식별',
      '투명도 개선 검출과 정도',
      '충전재 유형 식별 여부',
      '번호 조회와 사진·치수·중량 대조',
    ],
  },
  {
    title: '가격은 처리 표기와 색·투명도·균열 위치를 함께 봅니다',
    paragraphs: [
      '에메랄드는 무엇보다 색이 중요한 보석이며 선명한 청록색부터 순수한 초록, 적절한 톤과 채도가 주요 비교 요소입니다. 투명도와 컷, 캐럿도 가격에 영향을 줍니다. 같은 색과 크기라면 투명도 개선이 적은 돌을 선호할 수 있지만 처리 수준 하나만으로 가격을 계산할 수는 없습니다.',
      '균열이 모서리나 거들처럼 충격을 받기 쉬운 위치에 있는지, 정면에서 얼마나 보이는지와 세팅이 돌을 보호하는지도 확인하세요. 견적에는 색 설명, 치수, 캐럿, 처리 정도, 충전재 유형, 보고서와 수리·재처리 이력을 나란히 기록해야 서로 다른 제품을 같은 조건으로 비교할 수 있습니다.',
    ],
    bullets: [
      '색상·톤·채도와 색 분포',
      '투명도·컷·캐럿과 실제 치수',
      '균열의 크기와 모서리·거들 위치',
      '처리 정도·충전재·보고서·재처리 이력',
    ],
  },
  {
    title: '초음파·스팀 대신 미지근한 비눗물로 관리하세요',
    paragraphs: [
      '에메랄드는 모스 경도 7.5~8이지만 균열 때문에 충격에 더 주의해야 합니다. 열은 기존 균열을 확장할 수 있고 빛과 화학물질은 오일, 수지와 폴리머의 외관을 바꾸거나 열화시킬 수 있습니다. 경도가 높다는 이유로 모든 세척과 수리에 안전한 것은 아닙니다.',
      'GIA는 따뜻한 비눗물과 부드러운 세척을 가장 안전한 방법으로 안내합니다. 초음파 진동은 균열이 있는 돌을 약하게 만들 수 있고 뜨거운 스팀은 오일이나 경화되지 않은 수지가 빠져나오게 할 수 있습니다. 세척과 수리 전에는 작업자에게 에메랄드와 확인된 처리 내용을 반드시 알리세요.',
    ],
    bullets: [
      '미지근한 비눗물과 매우 부드러운 브러시 사용',
      '초음파·스팀·급격한 온도 변화 피하기',
      '향수·세정제·강한 용제 접촉 줄이기',
      '수리 전 보석 종류와 처리 내용을 고지',
    ],
    image: {
      src: '/Image/guide/emerald-safe-cleaning.webp',
      alt: '에메랄드 반지 한 개와 비눗물이 든 유리 볼 한 개, 부드러운 브러시 한 개',
      caption: '충전된 균열이 있을 수 있는 에메랄드는 초음파와 스팀보다 미지근한 비눗물과 부드러운 브러시로 짧게 세척하는 편이 안전합니다.',
    },
  },
]

const cautions = [
  '천연 에메랄드라는 표기는 무처리를 뜻하지 않으며 천연 기원과 투명도 개선은 별도 항목입니다.',
  'minor·moderate·significant는 처리 영향의 정도이지 색·투명도·컷·가치를 합친 종합 등급이 아닙니다.',
  '충전재는 열과 화학물질에 영향을 받을 수 있으므로 초음파·스팀 세척과 임의 재오일링을 피하세요.',
]

const relatedLinks = [
  { to: '/guide/gemstone-grading-vs-identification-report', label: '보석 감정서·감별서 차이', description: '천연·처리·산지 항목 읽기' },
  { to: '/guide/gemstone-mohs-hardness-guide', label: '보석 모스 경도 순위', description: '에메랄드 경도와 충격 관리' },
  { to: '/guide/jewelry-cleaning-care-at-home', label: '주얼리 세척·보관법', description: '소재별 안전한 관리 기준' },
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
        { name: '에메랄드 오일 처리', path: pagePath },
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
      { label: 'GIA · 에메랄드 관리', url: 'https://www.gia.edu/emerald-care-cleaning', note: '오일 등으로 처리한 에메랄드의 세척 시 피해야 할 방법을 안내합니다.' },
    ]"
    category="소재·보석"
    keyword="에메랄드 오일 처리"
    inquiry-type="custom"
    inquiry-topic="에메랄드 처리와 관리"
    title="에메랄드 오일 처리 뜻, 감별서 등급과 세척 관리법"
    lead="에메랄드 오일 처리는 표면까지 이어진 균열을 덜 보이게 하는 투명도 개선입니다. 충전재 종류, 감별서의 minor·moderate·significant 표기와 가격 비교, 초음파·스팀을 피하는 관리법을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="균열이 보이는 에메랄드와 더 맑아 보이는 같은 크기의 에메랄드 두 개 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
