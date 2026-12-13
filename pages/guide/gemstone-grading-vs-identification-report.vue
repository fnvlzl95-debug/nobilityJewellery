<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gemstone-grading-vs-identification-report'
const pageTitle = '보석 감정서·감별서 차이, 다이아·유색보석 보고서 읽는 법 | 귀족'
const pageDescription = '보석 감정서와 감별서의 차이를 다이아몬드 4C 품질평가, 유색보석 종류·처리·산지 확인 범위와 보고서 번호 대조 순서로 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/grading-vs-identification-report-hero.webp`
const publishedAt = '2026-07-27'

const faqItems = [
  {
    question: '감정서와 감별서는 같은 문서인가요?',
    answer: '일상적으로 섞어 부르기도 하지만 검사 범위가 다를 수 있습니다. 다이아몬드 그레이딩 보고서는 4C 품질 특성을 평가하고, 유색보석 감별 보고서는 보석 종류와 천연·합성 여부, 검출된 처리 등을 확인하는 데 중심을 둡니다. 문서 제목보다 실제 기재 항목을 보세요.',
  },
  {
    question: '유색보석 감별서에도 등급과 가격이 나오나요?',
    answer: '일반적인 유색보석 감별 보고서는 보석의 정체와 처리 여부를 설명하는 문서이지 통일된 품질 등급이나 판매가격을 정하는 문서가 아닙니다. 기관과 신청 서비스에 따라 산지 의견 같은 추가 항목은 있을 수 있으므로 보고서 범위를 확인해야 합니다.',
  },
  {
    question: 'GIA 다이아몬드 보고서에는 무엇이 적히나요?',
    answer: 'GIA Diamond Grading Report에는 캐럿 중량, 컬러, 클래리티와 컷을 포함한 4C 평가, 클래리티 특징 도식과 비율 도해가 포함됩니다. 라운드 브릴리언트의 컷 등급처럼 형태와 조건에 따라 적용되는 항목도 있습니다.',
  },
  {
    question: '보고서 번호가 조회되면 보석도 같은 것이 확실한가요?',
    answer: '번호 조회는 문서 정보가 발급 기관 데이터와 일치하는지 확인하는 단계입니다. 실물 보석의 중량·치수·형태·각인과 보고서 내용도 함께 맞춰야 합니다. 조회 결과만으로 현재 실물이 반드시 그 문서의 보석이라고 단정할 수는 없습니다.',
  },
  {
    question: '감정서에 보석의 판매가격도 적혀 있나요?',
    answer: '보석학 보고서와 가격 평가서는 역할이 다릅니다. 예를 들어 GIA는 다이아몬드의 품질 특성을 독립적으로 확인하지만 가격 감정은 하지 않는다고 안내합니다. 가격은 시장, 거래 조건과 별도의 평가 기준을 함께 봐야 합니다.',
  },
]

const quickAnswers = [
  '보석 감정서 감별서 차이는 문서 이름보다 검사 범위에 있습니다. 다이아몬드 보고서는 4C 품질평가, 유색보석 보고서는 종류·천연 여부·처리 확인이 중심입니다.',
  '유색보석의 산지 의견은 모든 감별서에 자동으로 포함되지 않으며 보석 종류, 검사 결과와 신청 서비스에 따라 제공 범위가 달라질 수 있습니다.',
  '구매 전에는 발급 기관 사이트에서 보고서 번호를 조회하고 실물의 중량, 치수, 형태, 사진과 레이저 각인까지 서로 맞는지 대조하세요.',
]

const sections = [
  {
    title: '문서 이름보다 어떤 검사를 했는지 먼저 보세요',
    paragraphs: [
      '국내 거래에서는 다이아몬드 품질 문서를 감정서, 유색보석의 종류를 확인한 문서를 감별서라고 구분해 부르는 경우가 많습니다. 그러나 발급 기관마다 Grading Report, Identification Report, Origin Report처럼 서비스명이 다르고 포함 항목도 같지 않습니다. 표지의 명칭만으로 범위를 추정하지 말고 검사 결과란을 읽어야 합니다.',
      '핵심 질문은 세 가지입니다. 이 보석이 무엇인지, 천연인지 실험실에서 성장했는지, 품질이나 처리·산지를 어디까지 평가했는지입니다. 한 문서가 이 항목을 모두 제공하는 것은 아니며 가격을 적은 평가서와도 역할이 다릅니다.',
    ],
    bullets: [
      '발급 기관과 정확한 보고서 유형',
      '보석의 종류와 천연·랩그로운 구분',
      '품질 등급, 처리, 산지 중 포함된 항목',
      '검사 대상이 나석인지 세팅된 제품인지',
    ],
  },
  {
    title: '다이아몬드 그레이딩 보고서는 4C를 중심으로 읽습니다',
    paragraphs: [
      'GIA의 천연 다이아몬드 그레이딩 보고서는 캐럿 중량, 컬러, 클래리티, 컷의 4C를 평가하고 클래리티 특징을 표시한 도식과 다이아몬드 비율 그림을 제공합니다. 라운드 브릴리언트 D-to-Z 범위처럼 해당 조건을 충족할 때 컷 등급이 포함됩니다. 폴리시, 대칭과 형광 같은 부가 항목도 실제 비교에 쓰입니다.',
      '등급 한 줄만 보지 말고 중량과 치수, 형태·커팅 스타일, 비율, 내포물 도식과 비고를 함께 확인하세요. 같은 캐럿이라도 지름과 깊이가 다르면 정면에서 보이는 크기가 달라지고, 클래리티 등급이 같아도 내포물의 위치와 종류는 다를 수 있습니다.',
    ],
    bullets: [
      'Carat Weight와 실측 치수',
      'Color·Clarity·Cut 등급',
      'Polish·Symmetry·Fluorescence',
      '비율 도해, 내포물 도식과 Comments',
    ],
  },
  {
    title: '유색보석 감별 보고서는 종류와 처리를 중심으로 봅니다',
    paragraphs: [
      '유색보석 Identification Report는 제출된 물질이 루비, 사파이어, 에메랄드 같은 어떤 보석인지 확인하고 천연인지 실험실 성장 물질인지, 검사로 확인된 처리가 있는지를 설명하는 데 초점을 둡니다. GIA 유색보석 보고서 안내에는 중량, 치수, 색과 보석 사진 같은 식별 정보가 포함됩니다.',
      '산지는 별도 서비스이거나 특정 보석에서만 의견을 제공할 수 있고, 검사해도 결론을 내리지 못하는 경우가 있습니다. 산지명이 없다고 가짜라는 뜻은 아니며 산지 항목이 있다고 해서 색, 투명도와 컷을 하나의 보편 등급으로 평가한 것도 아닙니다. 판매자가 말한 산지·무처리 여부가 보고서 어느 칸에 근거하는지 확인하세요.',
    ],
    bullets: [
      'Species·Variety에 해당하는 보석명',
      'Natural 또는 Laboratory-grown 구분',
      '가열·충전·염색 등 처리 설명',
      '산지 의견의 포함 여부와 제한 문구',
    ],
  },
  {
    title: '번호 조회와 실물 대조는 한 번에 끝내지 마세요',
    paragraphs: [
      '발급 기관이 온라인 조회 서비스를 제공한다면 보고서 번호를 직접 입력해 화면의 결과와 종이 문서를 비교하세요. GIA Report Check는 보고서 정보가 GIA 데이터베이스에 보관된 내용과 일치하는지 확인하는 서비스입니다. 판매 페이지의 캡처 이미지보다 발급 기관 주소를 직접 찾아 조회하는 편이 안전합니다.',
      '조회가 되더라도 실물 대조가 남습니다. 보고서의 형태, 캐럿 중량, 치수와 사진이 현재 보석과 맞는지 보고, 다이아몬드 거들에 보고서 번호가 레이저 각인된 경우 확대 장비로 일치 여부를 확인하세요. 각인이 없다고 곧바로 문제가 되는 것은 아니지만 문서와 실물을 연결할 다른 근거가 필요합니다.',
    ],
    bullets: [
      '공식 발급 기관 도메인에서 번호 직접 조회',
      '문서 PDF와 종이 보고서의 항목 대조',
      '실물의 형태·중량·치수·사진 확인',
      '레이저 각인이 있다면 번호와 위치 확인',
    ],
    image: {
      src: '/Image/guide/gem-report-verification.webp',
      alt: '보석 보고서 한 장과 조회 완료 화면의 스마트폰 한 대, 투명 케이스 속 다이아몬드 한 개',
      caption: '온라인 조회는 문서 데이터 확인 단계이며, 최종 구매 전에는 보고서의 치수와 특징이 현재 실물과 맞는지까지 대조해야 합니다.',
    },
  },
  {
    title: '세팅 상태와 발급 시점이 검사 범위를 바꿀 수 있습니다',
    paragraphs: [
      '반지나 목걸이에 세팅된 보석은 금속이 일부를 가리고 정확한 중량 측정과 전체 관찰을 제한할 수 있습니다. 보고서에 mounted라고 표시되거나 중량이 추정치로 적힌 경우 나석 보고서와 같은 조건으로 비교하면 안 됩니다. 다이아몬드의 특정 그레이딩 서비스는 나석만 접수하는 등 기관별 제출 조건도 다릅니다.',
      '보고서 날짜와 이후 작업도 확인하세요. 재연마, 수리 과정의 손상, 보석 교체가 있었다면 현재 실물과 과거 보고서 사이에 차이가 생길 수 있습니다. 오래됐다는 이유만으로 문서가 무효가 되는 것은 아니지만 현재 상태가 그대로인지 점검할 근거가 더 필요합니다.',
    ],
    bullets: [
      'Loose와 Mounted 표기',
      '실측 중량인지 추정 중량인지',
      '보고서 발급 후 재연마·재세팅 여부',
      '현재 표면 손상과 처리 상태 변화',
    ],
  },
  {
    title: '구매표에는 보고서와 판매 설명을 나란히 적으세요',
    paragraphs: [
      '보석을 비교할 때는 판매자가 제시한 보석명, 천연·랩그로운 여부, 처리, 산지, 4C와 가격을 한쪽에 적고 보고서에서 확인되는 항목을 옆에 표시하세요. 보고서에 없는 내용을 문서가 보증하는 것처럼 받아들이지 않는 것이 중요합니다. 특히 희소 산지, 무처리와 높은 품질을 가격 근거로 들었다면 해당 문구의 출처를 분명히 해야 합니다.',
      '마지막으로 보고서 번호와 발급일, 기관, 문서 유형, 실물 치수, 중량, 각인과 구매 영수증을 함께 보관하세요. 보석학 보고서는 품질 특성과 정체를 설명하는 자료이지 미래 가격이나 매입가를 보장하지 않습니다. 문서 범위와 실제 구매 조건을 분리하면 서로 다른 보석을 더 정확히 비교할 수 있습니다.',
    ],
    bullets: [
      '판매 설명과 보고서 확인 항목의 일치 여부',
      '보고서에 없는 주장과 그 근거',
      '반품·교환 시 실물 대조 절차',
      '보고서, 영수증과 제품 사진의 보관',
    ],
  },
]

const cautions = [
  '감정서·감별서라는 한국어 명칭만으로 검사 범위를 단정하지 말고 발급 기관의 정확한 보고서 유형과 기재 항목을 확인하세요.',
  '보고서 번호가 온라인에서 조회돼도 현재 실물이 그 보고서의 보석과 같은지는 중량·치수·특징과 각인을 별도로 대조해야 합니다.',
  '보석학 보고서는 판매가격이나 미래 가치를 보장하는 가격 평가서가 아니며 산지·처리 의견에도 검사 범위와 제한이 있을 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/diamond-cut-grades', label: '다이아몬드 컷 등급', description: '보고서의 컷·폴리시·대칭 읽기' },
  { to: '/guide/emerald-oil-treatment-care', label: '에메랄드 오일 처리', description: '충전재와 처리 정도 표기 확인' },
  { to: '/guide/lab-grown-diamond-natural-difference', label: '랩그로운·천연 다이아 차이', description: '성장 기원과 보고서 표기 확인' },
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
        { name: '보석 감정서와 감별서 차이', path: pagePath },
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
      { label: 'GIA · 유색보석 감별 보고서', url: 'https://www.gia.edu/gem-lab-service/colored-stone', note: '유색보석의 종류와 확인 가능한 처리 정보 등 보고서별 검사 범위를 안내합니다.' },
      { label: 'GIA · 다이아몬드 등급 보고서', url: 'https://4cs.gia.edu/en-us/blog/gia-diamond-grading-reports-understanding-carat-weight/', note: '다이아몬드 보고서에 중량과 치수를 표기하는 방법을 확인할 수 있습니다.' },
    ]"
    category="소재·보석"
    keyword="보석 감정서 감별서 차이"
    inquiry-type="custom"
    inquiry-topic="보석 보고서와 실물 확인"
    title="보석 감정서·감별서 차이, 다이아·유색보석 보고서 읽는 법"
    lead="보석 감정서 감별서 차이는 이름보다 실제 검사 범위에 있습니다. 다이아몬드 4C 품질평가와 유색보석의 종류·천연 여부·처리·산지 확인 범위, 보고서 번호와 실물 대조 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="다이아몬드 등급 보고서와 유색보석 감별 보고서 두 장 옆에 다이아몬드와 사파이어를 한 개씩 놓은 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
