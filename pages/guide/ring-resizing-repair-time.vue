<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ring-resizing-repair-time'
const pageTitle = '반지 사이즈 수리 기간, 당일 수리와 추가 작업 기준 | 귀족'
const pageDescription = '반지 사이즈 줄이기·늘리기 수리 기간을 소재, 조절 폭, 보석 세팅, 각인과 도금 기준으로 설명하고 당일 수리 가능 여부와 접수 전 확인 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-resizing-repair-time-hero.webp`
const publishedAt = '2026-07-30'

const faqItems = [
  {
    question: '반지 사이즈 수리는 당일에 가능한가요?',
    answer: '일부 매장에서 작업자가 상주하고 단순한 민자 금반지의 작은 범위를 조절하며 추가 도금이나 보석 점검이 필요하지 않다면 당일 작업을 검토할 수 있습니다. 반지를 직접 검사하기 전에는 확정할 수 없으므로 방문 시간과 당일 수령 가능 시각을 따로 확인하세요.',
  },
  {
    question: '반지 사이즈를 늘리는 것과 줄이는 것 중 어느 쪽이 오래 걸리나요?',
    answer: '방향만으로 기간을 정할 수 없습니다. 늘릴 때 금속을 추가해야 하는지, 줄인 뒤 각인과 무늬를 복원해야 하는지, 보석 세팅이 변형될 가능성이 있는지가 더 큰 변수입니다. 조절 호수와 작업 방식을 함께 물어보세요.',
  },
  {
    question: '보석 반지는 왜 사이즈 수리 기간이 더 길 수 있나요?',
    answer: '링을 절단·가열·성형할 때 보석과 세팅에 영향을 줄 수 있어 작업 전후 흔들림과 발 상태를 검사해야 합니다. 파베, 채널, 풀 이터니티처럼 링 둘레에 보석이 이어지는 구조는 작업 가능 범위가 제한되거나 별도 방식이 필요할 수 있습니다.',
  },
  {
    question: '화이트골드 반지는 수리 후 도금이 필요한가요?',
    answer: '화이트골드의 기존 표면이 로듐 도금이라면 절단과 접합, 연마한 부분의 색과 광택을 맞추기 위해 재도금을 권할 수 있습니다. 도금 범위와 외부 작업장 이동 여부에 따라 수령 일정이 달라질 수 있습니다.',
  },
  {
    question: '사이즈 수리 접수 전에 무엇을 준비해야 하나요?',
    answer: '착용할 손가락, 현재 불편한 지점, 원하는 호수, 반지 소재와 구매 정보, 보석·각인·무늬가 보이는 사진을 준비하세요. 접수증에는 반지 상태, 보석 개수, 예상 작업 방식, 비용과 완성 예정일을 적는 것이 좋습니다.',
  },
]

const quickAnswers = [
  '반지 사이즈 수리 기간은 줄이기·늘리기 방향보다 소재, 조절 폭, 보석 세팅, 각인·무늬와 도금 여부에 더 크게 좌우됩니다.',
  '당일 수리는 단순 구조와 작업자 일정이 맞을 때만 가능하며, 접수 전에 사진만 보고 확정하기보다 실물 검사 후 수령 시각을 받아야 합니다.',
  '완성일에는 접합만이 아니라 원형 복원, 연마, 도금, 보석 조임 점검과 최종 호수 검수까지 포함되는지 확인하세요.',
]

const sections = [
  {
    title: '당일 수리는 실물 검사와 작업장 일정이 맞아야 합니다',
    paragraphs: [
      '반지 사이즈 수리를 검색하면 당일 가능 여부가 가장 궁금하지만, 같은 민자 반지라도 소재와 두께, 조절할 호수에 따라 작업이 달라집니다. 매장에 작업자가 상주하는지, 접수 순서가 남아 있는지, 연마나 도금을 외부 작업장에서 하는지도 당일 수령을 좌우합니다.',
      '사진 상담은 가능성을 가늠하는 단계입니다. 실물에서 균열, 얇아진 링, 느슨한 보석이나 이전 접합 흔적이 발견되면 먼저 보강하거나 작업 방식을 바꿔야 합니다. 당일 가능이라는 답을 받았다면 접수 즉시 시작인지, 영업 종료 전인지, 다음 영업일 수령인지 시간을 정확히 확인하세요.',
    ],
    bullets: [
      '작업자 상주와 당일 접수 마감 시각',
      '실물 검사 후 확정되는 작업 방식',
      '연마·도금의 외부 작업 여부',
      '접수 시각과 실제 수령 가능 시각',
    ],
  },
  {
    title: '수리 기간은 측정부터 마감 검수까지 계산합니다',
    paragraphs: [
      '정상적인 사이즈 수리는 목표 호수를 재고 반지 상태를 기록한 뒤, 구조에 맞춰 금속을 줄이거나 늘리고 원형을 복원하는 과정으로 이어집니다. 금속을 추가하는 방식이라면 같은 소재와 색의 재료를 맞춰 접합해야 하며, 작업 자국이 보이지 않도록 표면을 다듬습니다.',
      'Jewelers of America는 좋은 수리 결과의 기준으로 접합선과 도구 자국이 보이지 않고, 원래 제품과 색·광택이 같으며, 보석이 세팅 안에서 단단히 고정돼 있어야 한다고 안내합니다. 따라서 접합이 끝난 시점보다 연마와 보석 점검을 마친 시점을 완성일로 봐야 합니다.',
    ],
    bullets: [
      '현재 호수·목표 호수와 반지 상태 기록',
      '절단·금속 추가 또는 구조에 맞는 조절',
      '원형과 폭·두께 복원',
      '접합부 연마·표면 마감·필요 시 도금',
      '보석 조임과 최종 호수 검수',
    ],
  },
  {
    title: '소재에 따라 작업 가능 범위와 공정이 달라집니다',
    paragraphs: [
      '14K·18K 금과 백금, 은은 합금 특성과 색, 열에 반응하는 방식이 다릅니다. 화이트골드는 접합과 연마 뒤 기존 로듐 도금의 색을 맞추기 위해 재도금이 추가될 수 있고, 백금은 전용 장비와 작업 경험이 필요한 경우가 있어 접수 가능한 작업장이 제한될 수 있습니다.',
      '티타늄과 텅스텐처럼 일반 귀금속과 성질이 다른 소재는 전통적인 절단·접합 방식으로 조절하기 어렵거나 사실상 불가능할 수 있습니다. GIA도 티타늄은 사이즈 조절 범위가 제한적이고 텅스텐은 조절할 수 없는 소재로 설명합니다. 안쪽 각인만 보고 단정하지 말고 소재 검사를 먼저 요청하세요.',
    ],
    bullets: [
      '옐로골드·로즈골드: 합금 색과 접합부 색 맞춤',
      '화이트골드: 로듐 재도금 범위 확인',
      '백금: 전용 작업 가능 여부 확인',
      '은: 변색 제거와 표면 마감 범위 확인',
      '티타늄·텅스텐: 조절 제한 또는 교환 가능성 확인',
    ],
  },
  {
    title: '보석이 링 둘레에 많을수록 사전 점검이 늘어납니다',
    paragraphs: [
      '민자 반지는 보석이 있는 반지보다 구조가 단순하지만, 파베와 채널 세팅은 링의 곡률이 달라질 때 보석 사이 간격과 세팅 압력이 변할 수 있습니다. GIA는 파베·채널 세팅과 다이아몬드가 한 바퀴 이어지는 이터니티 링을 쉽게 사이즈 조절하기 어려운 디자인으로 안내합니다.',
      '보석 종류도 중요합니다. 열과 진동에 민감한 보석, 균열 충전이나 코팅 처리가 있는 보석은 일반적인 가열과 세척을 피해야 할 수 있습니다. 작업 전에 보석을 분리할지, 레이저 접합을 사용할지, 작업 후 보석을 다시 조일지에 따라 기간과 비용이 달라집니다.',
    ],
    bullets: [
      '민자: 링 두께와 이전 접합 흔적 중심 확인',
      '반둘레 세팅: 조절 후 보석 간격과 조임 확인',
      '풀 이터니티: 조절 제한과 대체 방식 확인',
      '열 민감·처리 보석: 보호·분리·재세팅 필요 여부 확인',
    ],
    image: {
      src: '/Image/guide/ring-resizing-complexity.webp',
      alt: '왼쪽부터 민자 금반지, 반둘레 보석 반지, 전체 둘레 보석 반지 세 개',
      caption: '민자, 반둘레 세팅과 풀 이터니티는 조절할 수 있는 범위와 작업 전후 점검 항목이 서로 다릅니다.',
    },
  },
  {
    title: '각인·무늬·도금 복원 시간을 별도로 확인하세요',
    links: [{ to: '/guide/thin-gold-ring-shank-repair', label: '보강 수리와 안쪽 각인을 함께 상담하는 순서' }],
    paragraphs: [
      '안쪽 각인이 링 아래쪽 접합 위치와 겹치면 일부 글자가 손상될 수 있어 재각인이 필요합니다. 바깥쪽에 연속 무늬, 밀그레인이나 특수 텍스처가 있다면 접합부 주변을 같은 패턴으로 복원해야 하므로 단순 연마보다 작업이 늘어납니다.',
      '유광 반지를 무광으로 바꾸거나 전체 흠집 제거까지 함께 의뢰하면 이는 사이즈 조절과 별도 마감 작업입니다. 화이트골드 재도금, 각인 복원과 전체 폴리싱이 견적에 포함됐는지, 기존 형태를 어느 범위까지 복원하는지 확인해야 예상한 날짜와 결과를 맞출 수 있습니다.',
    ],
    bullets: [
      '안쪽 각인과 접합 위치가 겹치는지',
      '재각인 문구·글꼴·방향',
      '연속 무늬·밀그레인·무광 복원 범위',
      '전체 폴리싱과 부분 마감 구분',
      '로듐 도금의 범위와 작업장 이동',
    ],
  },
  {
    title: '접수증에 완성일과 반지 상태를 함께 남기세요',
    paragraphs: [
      '수리 기간을 확정할 때는 접수일, 작업 완료 예정일과 실제 수령일을 나눠 적으세요. 완성 연락 방식, 지연 시 안내 시점과 수정이 필요한 경우의 추가 일정을 함께 물으면 행사나 선물 날짜에 맞춰 판단하기 쉽습니다.',
      '접수증에는 반지 전체 사진, 보석 개수, 눈에 보이는 흠집과 변형, 각인 문구, 현재와 목표 호수, 예상 작업 방식과 비용을 기록하는 것이 좋습니다. 수령할 때는 접수 전 사진과 비교하고 착용감, 원형, 접합부 색, 표면 마감과 보석 흔들림을 현장에서 확인하세요.',
    ],
    bullets: [
      '접수일·완성 예정일·수령 가능일',
      '현재 상태 사진과 보석 개수',
      '현재 호수·목표 호수·착용 손가락',
      '예상 작업 방식·마감 범위·비용',
      '완성 연락과 지연 안내 방식',
    ],
  },
]

const cautions = [
  '당일 수리 문구만 보고 방문하지 말고 소재·보석·조절 호수를 알린 뒤 당일 접수 마감과 수령 시각을 확인하세요.',
  '풀 이터니티, 채널 세팅과 티타늄·텅스텐 반지는 일반 금반지와 같은 방식으로 조절할 수 없을 수 있습니다.',
  '손가락 붓기가 일시적인지 확인하지 않고 호수를 바꾸면 계절과 시간대에 따라 다시 맞지 않을 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/jongno-ring-size-repair', label: '종로 반지 사이즈 수리', description: '줄이기·늘리기 가능 여부 확인' },
  { to: '/guide/ring-size-measuring-method', label: '반지 사이즈 재는 법', description: '착용 손가락과 호수 측정 기준' },
  { to: '/guide/gold-ring-repair-cost', label: '금반지 수리 비용', description: '작업 범위별 견적 확인 항목' },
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
        { name: '반지 사이즈 수리 기간', path: pagePath },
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
      { label: 'Jewelers of America · 반지 수리', url: 'https://www.jewelers.org/find-a-jeweler/repair-care/repair/', note: '반지 크기를 조절하는 작업의 예입니다. 처리 기간은 보석과 밴드 구조를 확인한 뒤 안내합니다.' },
    ]"
    category="기간"
    keyword="반지 사이즈 수리 기간"
    inquiry-type="repair"
    inquiry-topic="반지 사이즈 수리 일정"
    title="반지 사이즈 수리 기간, 당일 수리와 추가 작업 기준"
    lead="반지 사이즈 수리 기간은 줄이기와 늘리기 방향만으로 정해지지 않습니다. 당일 수리 가능 조건부터 소재, 보석 세팅, 각인·도금 때문에 일정이 늘어나는 경우와 접수 전 확인할 내용을 정리했습니다."
    :published-at="publishedAt"
    hero-image="/Image/guide/ring-resizing-repair-time-hero.webp"
    hero-alt="금반지 한 개와 반지 맨드릴 한 개, 디지털 캘리퍼 한 개"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
