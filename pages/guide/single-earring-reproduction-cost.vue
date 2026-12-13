<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/single-earring-reproduction-cost'
const pageTitle = '귀걸이 한짝 제작 비용, 남은 한쪽으로 맞춤 복원할 때 견적 기준 | 귀족'
const pageDescription = '귀걸이 한짝 제작 비용을 남은 귀걸이 실측, 디자인 복원, 금 중량, 보석 매칭, 침·뒷마개와 마감 항목으로 나누고 상담 전 확인할 내용을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/single-earring-reproduction-cost-hero.webp`
const publishedAt = '2026-08-03'

const faqItems = [
  {
    question: '잃어버린 귀걸이 한짝만 새로 만들 수 있나요?',
    answer: '남은 한쪽의 소재, 구조, 크기와 보석을 확인해 제작 가능한 경우가 있습니다. 다만 기성 금형이 없는 디자인은 실측과 모델링부터 새로 해야 하며, 오래된 제품은 색과 마감을 완전히 같게 맞추기 어려울 수 있습니다.',
  },
  {
    question: '귀걸이 한짝 제작 비용은 무엇으로 정해지나요?',
    answer: '기존 금형 사용 여부, CAD나 원형 제작, 14K·18K 등 소재와 새 금 중량, 보석 수급·세팅, 귀걸이 침과 뒷마개, 표면 마감 및 도금 범위가 비용을 결정합니다. 정확한 견적은 남은 실물을 확인한 뒤 정하는 것이 안전합니다.',
  },
  {
    question: '사진만 있어도 똑같이 제작할 수 있나요?',
    answer: '사진은 디자인 방향을 확인하는 데 도움이 되지만 정확한 두께, 뒷면 구조, 보석 크기와 침 위치를 모두 알기 어렵습니다. 남은 한쪽 실물이 있으면 앞·옆·뒤 치수와 중량을 비교할 수 있어 재현 정확도가 높아집니다.',
  },
  {
    question: '기존 귀걸이의 보석과 같은 보석도 구할 수 있나요?',
    answer: '종류와 크기가 확인되면 비슷한 보석을 찾을 수 있지만 색, 투명도, 컷과 광택이 완전히 같다는 보장은 어렵습니다. 두 귀걸이를 나란히 비교해 허용할 차이를 정한 뒤 세팅하는 것이 좋습니다.',
  },
  {
    question: '새 귀걸이만 만들면 기존 한쪽과 뒷마개도 맞나요?',
    answer: '침 굵기와 홈 위치, 나사형·마찰형 등 잠금 방식이 맞아야 합니다. 기존 뒷마개가 마모됐다면 한쪽만 억지로 맞추기보다 침과 뒷마개 한 쌍을 함께 점검하세요.',
  },
]

const quickAnswers = [
  '귀걸이 한짝 제작 비용은 단순 금 중량보다 원본 실측·모델 제작·보석 매칭·침과 마감 작업의 합으로 판단합니다.',
  '남은 귀걸이의 앞·옆·뒤 사진, 각인, 크기, 중량과 뒷마개를 준비하면 제작 가능성과 견적 범위를 빨리 확인할 수 있습니다.',
  '오래 착용한 원본과 새 제품은 금색·광택·보석 색에 차이가 날 수 있으므로 완성 전 어떤 기준으로 맞출지 합의해야 합니다.',
]

const sections = [
  {
    title: '수리인지 한짝 재제작인지 먼저 구분하세요',
    links: [{ to: '/guide/single-earring-to-pendant-remodel', label: '한 짝을 더 만드는 대신 남은 귀걸이를 목걸이로 쓰는 방법' }],
    paragraphs: [
      '귀걸이 한쪽이 남아 있어도 모든 문제에 새 제작이 필요한 것은 아닙니다. 침이 휘거나 뒷마개를 잃어버린 경우에는 기존 제품을 수리하거나 부속만 교체하는 편이 범위가 작습니다. 반대로 몸체 전체를 분실했다면 남은 한쪽을 기준으로 새 귀걸이를 만드는 작업이 됩니다.',
      '상담할 때는 “한짝 제작”이라는 말만 하기보다 몸체, 보석, 침, 뒷마개 중 무엇이 없는지 알려주세요. 남은 제품을 직접 복제할지, 비슷한 기성 디자인으로 새 한 쌍을 맞출지도 비용과 완성도를 비교해 결정할 수 있습니다.',
    ],
    bullets: [
      '침 휘어짐·부러짐: 교정 또는 침 교체 가능성 확인',
      '뒷마개 분실: 침 굵기와 잠금 방식에 맞춰 교체',
      '보석 빠짐: 난집 상태와 같은 크기 보석 확인',
      '몸체 전체 분실: 남은 한쪽 실측 후 재제작 검토',
      '복원이 비효율적이면 새 한 쌍 제작 비용과 비교',
    ],
  },
  {
    title: '남은 귀걸이에서 확인할 치수와 구조',
    paragraphs: [
      '겉모양만 같아 보여도 지름, 두께, 곡률, 침의 위치가 다르면 착용했을 때 높이와 방향이 달라집니다. 앞면 사진뿐 아니라 옆면 높이와 뒷면의 빈 공간, 세팅 구조까지 확인해야 새 모델의 기준을 잡을 수 있습니다.',
      '14K·18K, 585·750 같은 각인은 소재를 추정하는 단서지만 마모되거나 도금된 제품은 실물 확인이 필요합니다. 중공 구조인지 솔리드인지, 부품을 납땜했는지에 따라서도 같은 외형에 필요한 금 중량과 제작 방식이 달라집니다.',
    ],
    bullets: [
      '앞면 가로·세로와 전체 지름',
      '옆면 두께, 높이와 곡면 형태',
      '침 길이·굵기·부착 위치',
      '뒷면 중공 여부와 납땜 구조',
      '소재 각인, 현재 중량과 표면 마감',
    ],
  },
  {
    title: '귀걸이 한짝 제작 비용을 나누는 항목',
    paragraphs: [
      '기존 금형을 사용할 수 있는 단순 디자인과 원형부터 새로 만들어야 하는 디자인은 준비 비용이 다릅니다. CAD로 복원한다면 실측값을 3차원 모델로 옮기고 실제 제작이 가능한 두께와 접합 구조로 조정해야 합니다. GIA의 CAD·CAM 교육 자료도 크기, 비례, 비용, 시간과 제조 방식 안에서 제작 가능한 모델을 설계하는 과정을 다룹니다.',
      '모델 준비 뒤에는 금속 재료, 주조·세공, 보석, 세팅, 침과 뒷마개, 광택과 도금이 각각 견적에 포함될 수 있습니다. “한짝이니 한 쌍 가격의 절반”으로 계산되지 않는 이유는 모델링과 초도 작업이 한 개에도 필요하기 때문입니다.',
    ],
    bullets: [
      '기성 금형 사용 또는 신규 CAD·원형 제작',
      '금 순도와 완성 중량, 추가 금 사용량',
      '보석 종류·크기·개수와 매칭 작업',
      '침 제작, 뒷마개와 안전 잠금 방식',
      '유광·무광·도금·각인과 최종 검수',
    ],
  },
  {
    title: '실측부터 새 완성품 비교까지의 제작 순서',
    paragraphs: [
      '먼저 남은 귀걸이를 여러 각도에서 촬영하고 치수와 중량을 기록합니다. 이후 기존 금형을 찾거나 CAD·왁스 모델을 준비하고, 주조한 금속을 다듬어 침과 장식을 조립합니다. 보석이 있다면 크기와 높이를 맞춰 세팅한 뒤 표면을 마감합니다.',
      'GIA가 소개한 주얼리 제조 과정도 디자인 데이터, 왁스, 주조, 세팅, 최종 연마와 품질 관리를 별도 단계로 구분합니다. 귀걸이 복원은 마지막에 원본과 새 제품을 나란히 놓고 크기, 방향, 중량감, 침 위치와 색 차이를 비교해야 작업이 끝납니다.',
    ],
    bullets: [
      '원본 촬영, 실측과 중량 기록',
      '기성 금형 확인 또는 CAD·왁스 모델 제작',
      '주조 후 외형·두께·뒷면 세공',
      '침 조립과 보석 세팅',
      '마감 뒤 원본과 크기·색·착용 방향 비교',
    ],
    image: {
      src: '/Image/guide/single-earring-reproduction-stages.webp',
      alt: '남은 금 귀걸이와 파란 왁스 모델, 새로 완성한 귀걸이 한짝 제작 단계',
      caption: '남은 한쪽을 그대로 베끼는 것이 아니라 실측, 모델, 금속 제작과 원본 비교를 거쳐 새 한쪽을 맞춥니다.',
    },
  },
  {
    title: '새 제품과 오래된 원본의 차이를 어디까지 허용할지 정하세요',
    paragraphs: [
      '오래 착용한 귀걸이는 표면에 미세한 흠집과 색 변화가 생겨 새로 연마한 금과 광택이 다를 수 있습니다. 원본까지 함께 세척·재마감할지, 새 귀걸이의 광택을 낮춰 맞출지에 따라 작업 범위가 달라집니다.',
      '보석도 같은 이름과 크기만으로 완전히 같아지지 않습니다. 색, 투명도, 컷의 비율과 빛 반사가 달라질 수 있으므로 실물 매칭을 요청하세요. 원본의 손작업 흔적이나 비대칭까지 그대로 재현할지, 두 제품을 균형 있게 다듬을지도 사전에 정해야 합니다.',
    ],
    bullets: [
      '기존 금의 사용감과 새 금의 광택 차이',
      '도금 색과 표면 무광 입자의 차이',
      '보석 색·투명도·컷·광택 차이',
      '손작업 패턴과 미세한 좌우 비대칭',
      '원본도 함께 세척·재마감할지 여부',
    ],
  },
  {
    title: '사진 상담과 접수 때 준비할 체크리스트',
    paragraphs: [
      '방문 전에는 귀걸이를 정면, 옆면, 뒷면에서 같은 배경으로 촬영하고 자와 함께 찍은 크기 사진을 준비하세요. 각인과 보석을 가까이 찍고, 뒷마개가 있다면 함께 보여주면 소재와 잠금 구조를 파악하기 쉽습니다.',
      '실물을 맡길 때는 기존 제품의 중량, 보석 수, 눈에 보이는 손상과 뒷마개 개수를 접수 내용에 남기세요. 완성 크기, 금 순도, 보석 종류, 마감, 예상 수령일과 수정 기준을 확인한 뒤 제작을 시작하는 것이 좋습니다.',
    ],
    bullets: [
      '정면·옆면·뒷면과 자를 댄 크기 사진',
      '14K·18K·585·750 등 각인 근접 사진',
      '보석과 난집, 침 접합부 상태',
      '뒷마개 종류와 착용 방향',
      '희망 수령일, 예산과 허용 가능한 외관 차이',
    ],
  },
]

const cautions = [
  '사진만으로는 두께, 중량과 보석의 실제 색을 정확히 판단하기 어려우므로 최종 견적은 남은 실물 확인 후 확정하세요.',
  '오래된 원본과 새 제품의 금색·광택·보석 색을 100% 동일하게 보장하기는 어려우므로 허용 기준을 사전에 정하세요.',
  '감별되지 않은 보석이나 열에 민감한 장식은 탈착·세팅 방법이 달라질 수 있으므로 임의로 분리하지 마세요.',
]

const relatedLinks = [
  { to: '/guide/earring-post-bent-repair', label: '귀걸이 침 수리', description: '재제작 전 침 교체 가능성을 확인하세요' },
  { to: '/guide/earring-back-lost-types', label: '귀걸이 뒷마개 교체', description: '침 굵기와 잠금 방식 차이를 비교하세요' },
  { to: '/custom', label: '주문제작 안내', description: '실물 확인과 맞춤 제작 상담 방법' },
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
        { name: '귀걸이 한짝 제작 비용', path: pagePath },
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
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 귀걸이 제작 상담', url: 'https://noblessegold.com/custom', note: '남은 귀걸이와 부품의 규격에 따라 제작 가능한 범위가 달라집니다.' },
    ]"
    category="비용"
    keyword="귀걸이 한짝 제작 비용"
    inquiry-type="custom"
    inquiry-topic="귀걸이 한짝 맞춤 제작 비용 상담"
    title="귀걸이 한짝 제작 비용, 남은 한쪽으로 맞춤 복원할 때 견적 기준"
    lead="귀걸이 한짝 제작 비용은 남은 한쪽의 금 무게만으로 계산되지 않습니다. 원본 실측과 모델 복원, 금속 제작, 보석 매칭, 침·뒷마개와 표면 마감까지 어떤 공정이 필요한지 구분해야 새 귀걸이 견적과 완성도를 판단할 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="남은 금 귀걸이 한쪽과 캘리퍼, 빈 설계지로 확인하는 귀걸이 한짝 제작 비용"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
