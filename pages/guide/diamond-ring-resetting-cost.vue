<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-ring-resetting-cost'
const pageTitle = '다이아 반지 리세팅 비용, 기존 보석 재사용 견적 기준 | 귀족'
const pageDescription = '다이아 반지 리세팅 비용을 기존 보석 확인, 탈착, 새 난집·링 제작, 프롱·베젤 세팅, 보조석과 금속 정산 항목으로 나눠 견적 비교 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-ring-resetting-cost-hero.webp`
const publishedAt = '2026-07-31'

const faqItems = [
  {
    question: '다이아 반지 리세팅 비용은 무엇으로 결정되나요?',
    answer: '기존 보석의 탈착과 상태 점검, 새 반지의 소재·중량, CAD 또는 원형 제작, 난집 구조, 보조석, 세팅과 마감 공임을 합쳐 결정됩니다. 기존 금속을 매입하거나 정산한다면 그 기준도 총액과 분리해서 확인하세요.',
  },
  {
    question: '기존 다이아몬드는 모두 새 반지에 재사용할 수 있나요?',
    answer: '실물의 형태와 치수, 거들 상태, 칩과 표면 도달 내포물을 확인한 뒤 판단해야 합니다. 새 난집이 보석 치수와 맞지 않거나 손상 위험이 크면 디자인을 바꾸거나 재사용을 권하지 않을 수 있습니다.',
  },
  {
    question: '감정서가 없으면 리세팅할 수 없나요?',
    answer: '감정서가 없어도 실물 확인과 치수 측정 후 상담할 수 있지만 등급과 동일성 확인 범위는 제한됩니다. 정확한 다이아 등급 보고서가 필요하다면 세팅에서 분리된 상태로 전문 감정기관에 의뢰해야 할 수 있습니다.',
  },
  {
    question: '기존 반지의 금을 녹여 새 반지로 바로 만들 수 있나요?',
    answer: '기존 합금의 성분, 오염과 손실을 통제하기 어려워 같은 금속을 그대로 새 제품에 사용하는 방식이 항상 적합한 것은 아닙니다. 기존 금속의 매입·정산과 새 금속 제작을 분리하는지 작업장 기준을 확인하세요.',
  },
  {
    question: '리세팅 접수증에는 무엇을 적어야 하나요?',
    answer: '기존 반지와 다이아 사진, 보석 개수·형태·치수, 감정서 번호, 눈에 보이는 손상, 맡긴 금속 중량, 새 디자인 사양과 반환할 부품을 기록하세요. 비용, 완성 예정일과 작업 중 손상 책임 범위도 함께 확인해야 합니다.',
  },
]

const quickAnswers = [
  '다이아 반지 리세팅 비용은 다이아 값이 아니라 기존 보석 탈착·검사, 새 반지 금속과 제작, 난집 세팅, 보조석·마감 공임의 합계로 비교해야 합니다.',
  '캐럿만 같아도 실제 직경·깊이와 형태가 다르면 새 난집을 그대로 쓸 수 없으므로 기존 다이아의 정확한 치수와 거들 상태를 먼저 확인합니다.',
  '견적서에는 기존 금속 정산액을 제작비와 분리하고, 보석·부품 반환 여부와 작업 전후 확인 방법까지 기록하세요.',
]

const sections = [
  {
    title: '리세팅은 기존 다이아를 새 난집에 다시 세팅하는 작업입니다',
    paragraphs: [
      '다이아 반지 리세팅은 기존 반지에서 센터 다이아 또는 보조석을 분리해 다른 디자인의 난집과 링에 다시 고정하는 작업입니다. 느슨한 프롱만 조이거나 끊어진 부분을 접합하는 수리와 달리, 새 반지의 구조를 만들고 보석에 맞춰 세팅하는 제작 공정이 포함됩니다.',
      '기존 반지의 형태를 일부 유지한 채 난집만 바꾸는지, 링 전체를 새로 제작하는지, 보조석까지 옮기는지에 따라 견적 범위가 크게 달라집니다. 상담할 때 리세팅이라는 한 단어만 사용하지 말고 재사용할 보석과 새로 만들 부분, 반환받을 부품을 그림이나 사진에 표시하세요.',
    ],
    bullets: [
      '센터 다이아만 재사용하는지',
      '기존 링을 유지하고 난집만 교체하는지',
      '링 전체를 새 소재와 디자인으로 만드는지',
      '보조석·각인·기존 부품도 옮기는지',
    ],
  },
  {
    title: '기존 다이아의 동일성과 상태를 먼저 기록합니다',
    paragraphs: [
      '접수 전에 반지를 여러 각도에서 촬영하고 다이아 형태, 보석 개수, 감정서 번호와 레이저 각인이 있다면 함께 기록하세요. 감정서의 치수와 내포물 도표는 실물 확인에 도움이 되지만 세팅된 상태에서는 금속이 보석 일부를 가리므로 모든 내용을 다시 판정할 수 있는 것은 아닙니다.',
      'GIA는 정확한 다이아 등급 보고서를 나석 상태에서만 발급한다고 설명합니다. 세팅이 색과 투명도 관찰을 방해하고 정확한 캐럿 중량과 처리 검사를 제한할 수 있기 때문입니다. 리세팅 전 새 감정서가 필요한 경우에는 탈착, 기관 의뢰와 재세팅을 별도 일정과 비용으로 확인하세요.',
    ],
    bullets: [
      '반지 전체와 다이아 확대 사진',
      '감정서 번호·치수·형태·레이저 각인',
      '거들의 칩·마모와 표면 도달 내포물',
      '센터석·보조석 개수와 반환 목록',
      '나석 감정이 필요한지와 의뢰 주체',
    ],
  },
  {
    title: '견적은 탈착·제작·세팅·마감 항목으로 나눕니다',
    paragraphs: [
      '기존 다이아를 안전하게 분리하는 작업, 세척과 상태 확인, 새 반지의 CAD·원형·주조, 금속 재료와 보조석, 세팅과 마감 공임은 서로 다른 비용 항목입니다. 완성품 총액만 받으면 디자인을 바꿀 때 어느 항목이 늘었는지 알기 어렵습니다.',
      '새 링의 14K·18K·백금 소재, 폭·두께와 예상 중량이 재료비를 바꾸고, 보조석의 종류와 개수는 스톤 비용과 세팅 공임을 함께 늘릴 수 있습니다. 기존 금속이나 남는 부품을 매입·정산한다면 적용 중량, 함량, 시세 기준일과 공제 항목을 제작비와 분리해 표시하세요.',
    ],
    bullets: [
      '기존 보석 탈착·세척·상태 확인비',
      '디자인·CAD·원형과 주조 공임',
      '새 금속의 함량·예상 중량·재료비',
      '보조석 구입과 개별 세팅 공임',
      '연마·도금·각인과 최종 검수비',
      '기존 금속·부품의 매입 또는 정산액',
    ],
  },
  {
    title: '프롱 수와 베젤 구조가 세팅 공임을 바꿉니다',
    links: [{ to: '/guide/diamond-ring-lower-setting-remodel', label: '기존 난집을 쓸지 새로 만들지 판단하는 옆면 사진' }],
    paragraphs: [
      '네 발·여섯 발 프롱, 베젤, 헤일로와 보조석이 있는 디자인은 만드는 부품과 세팅 작업이 다릅니다. 기존 다이아의 형태와 실제 치수에 맞춰 각 프롱의 베어링을 절삭하고 보석을 수평으로 고정해야 하므로 완제품 난집에 단순히 끼우는 작업으로 볼 수 없습니다.',
      'GIA의 세팅 품질 기준은 프롱의 크기와 형태가 균일하고 보석과 베어링 사이에 틈이 없으며, 보석이 수평으로 단단히 고정돼야 한다고 설명합니다. 뾰족한 모서리가 있는 프린세스·페어·마키즈는 보호 구조도 고려해야 하므로 디자인과 공임을 라운드 다이아 기준으로 그대로 비교하면 안 됩니다.',
    ],
    bullets: [
      '네 발·여섯 발 프롱의 구조와 보석 노출',
      '베젤의 금속량과 거들 보호 범위',
      '헤일로·파베 보조석 개수와 세팅 공임',
      '팬시 셰이프의 모서리·끝 보호 구조',
      '완성 후 수평·유격·프롱 대칭 검수',
    ],
    image: {
      src: '/Image/guide/diamond-resetting-setting-options.webp',
      alt: '보석이 없는 네 발, 여섯 발과 베젤 반지 난집 세 개',
      caption: '프롱 수와 베젤 구조, 난집 높이에 따라 필요한 금속과 세팅 공정이 달라져 리세팅 견적도 달라집니다.',
    },
  },
  {
    title: '기존 금속 재사용과 매입 정산을 구분하세요',
    paragraphs: [
      '오래된 금반지를 녹이면 새 제품의 재료비가 모두 사라질 것처럼 생각하기 쉽지만, 합금 성분과 땜 재료, 오염 상태가 불명확하면 그대로 주조 재료로 사용하기 어려울 수 있습니다. 정련과 주조 과정의 손실, 새 합금 추가와 품질 관리도 고려해야 합니다.',
      '작업장은 기존 금속을 실제 새 반지에 재사용하는 방식, 함량과 중량을 확인해 매입 금액으로 정산한 뒤 새 금속으로 제작하는 방식 중 하나를 제안할 수 있습니다. 맡긴 중량과 돌려받는 부품, 정산 중량, 적용 단가와 공제 내용을 영수증에 구분하면 재료비와 제작비를 정확히 비교할 수 있습니다.',
    ],
    bullets: [
      '기존 금속을 직접 재주조하는지',
      '매입·정산 후 새 금속으로 제작하는지',
      '접수 중량·정산 중량·함량 확인 방식',
      '적용 시세와 정련·분석 공제 항목',
      '남은 금속·난집·보조석의 반환 여부',
    ],
  },
  {
    title: '접수증과 수령 검수까지 비용에 포함해 확인합니다',
    paragraphs: [
      '접수증에는 기존 반지 사진, 보석 형태와 개수, 감정서 정보, 맡긴 금속 중량과 눈에 보이는 손상을 기록하세요. 새 반지의 소재, 폭·두께, 예상 중량, 난집과 보조석 사양, 총비용과 정산액, 완성 예정일도 같은 문서에 있어야 합니다.',
      '수령할 때는 감정서와 기록 사진을 대조하고 다이아가 수평인지, 프롱 크기와 간격이 균일한지, 보석이 흔들리지 않는지 확인합니다. 표면 흠집, 반지 원형과 호수, 각인도 보고 기존 부품과 남은 보석을 반환받으세요. 이후 보석 조임 점검과 재마감의 보증 범위를 확인하면 실제 리세팅 비용을 완성 후 관리까지 포함해 판단할 수 있습니다.',
    ],
    bullets: [
      '기존 반지·보석·감정서의 접수 기록',
      '새 디자인 사양·비용·정산액·완성일',
      '다이아 수평과 프롱 접촉·대칭·유격',
      '반지 호수·원형·표면·각인',
      '기존 부품 반환과 사후 점검 범위',
    ],
  },
]

const cautions = [
  '감정서의 캐럿만 보고 기성 난집을 고르지 말고 실제 다이아의 형태·직경·깊이와 거들 상태를 측정하세요.',
  '기존 금속 정산액을 제작비 할인처럼 합치지 말고 중량·함량·시세 기준과 공제 항목을 별도로 확인하세요.',
  '리세팅 중 보석 탈착과 세팅에는 손상 위험이 있으므로 접수 전 상태와 책임 범위를 문서로 남기세요.',
]

const relatedLinks = [
  { to: '/guide/gold-jewelry-remodeling-cost', label: '금 주얼리 리폼 비용', description: '기존 금속과 새 제작 견적 기준' },
  { to: '/guide/diamond-ring-setting-types', label: '다이아 반지 세팅 종류', description: '프롱·베젤·파베·채널 비교' },
  { to: '/guide/gemstone-grading-vs-identification-report', label: '감정서·감별서 차이', description: '다이아와 유색보석 보고서 확인' },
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
        { name: '다이아 반지 리세팅 비용', path: pagePath },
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
      { label: 'GIA · 반지 세팅 방식', url: 'https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/', note: '프롱과 베젤 등 세팅 구조의 차이를 설명합니다. 견적은 기존 보석과 새 반지의 조건에 따라 달라집니다.' },
    ]"
    category="비용"
    keyword="다이아 반지 리세팅 비용"
    inquiry-type="custom"
    inquiry-topic="다이아 반지 리세팅"
    title="다이아 반지 리세팅 비용, 기존 보석 재사용 견적 기준"
    lead="다이아 반지 리세팅 비용은 기존 보석을 빼서 새 반지에 끼우는 한 가지 공임이 아닙니다. 다이아 확인과 탈착, 새 난집·링 제작, 세팅·마감, 보조석과 기존 금속 정산까지 견적 항목을 나눠 정리했습니다."
    :published-at="publishedAt"
    hero-image="/Image/guide/diamond-ring-resetting-cost-hero.webp"
    hero-alt="기존 금반지 난집 한 개와 나석 다이아 한 개, 새 백색 반지 난집 한 개"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
