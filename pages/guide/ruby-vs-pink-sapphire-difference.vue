<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ruby-vs-pink-sapphire-difference'
const pageTitle = '루비·핑크 사파이어 차이, 같은 코런덤을 나누는 색 기준 | 귀족'
const pageDescription = '루비와 핑크 사파이어가 같은 코런덤인 이유, 붉은색의 주조색·톤·채도로 나누는 GIA 기준과 감별서·처리·가격 비교 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ruby-vs-pink-sapphire-hero.webp`
const publishedAt = '2026-07-28'

const faqItems = [
  {
    question: '루비와 핑크 사파이어는 다른 광물인가요?',
    answer: '아닙니다. 둘 다 산화알루미늄으로 이루어진 코런덤이라는 같은 광물 종의 보석 변종입니다. 붉은 코런덤을 루비라고 하고 루비의 색 범위보다 밝거나 분홍으로 분류되는 코런덤을 핑크 사파이어라고 부릅니다.',
  },
  {
    question: '색이 연한 루비는 모두 핑크 사파이어인가요?',
    answer: '경계석은 단순한 밝기 하나로만 나누지 않습니다. 주조색이 빨강인지 분홍인지, 톤과 채도가 어떤지 표준 조명과 비교석으로 판단합니다. GIA는 빨강이 지배적인 색이어야 루비라고 부르며 너무 밝으면 핑크 사파이어로 판단될 수 있다고 설명합니다.',
  },
  {
    question: '크롬 함량이 높으면 무조건 루비인가요?',
    answer: '크롬은 루비의 빨강과 핑크 사파이어의 분홍색에 주요 영향을 주지만 명칭 경계는 크롬 수치만으로 정하지 않습니다. GIA 연구에서도 루비와 핑크 사파이어 판정은 색을 바탕으로 하며 크롬 농도를 경계 기준으로 사용하지 않는다고 설명합니다.',
  },
  {
    question: '루비가 핑크 사파이어보다 항상 비싼가요?',
    answer: '루비라는 명칭만으로 가격이 정해지지는 않습니다. 색의 선명도와 균일성, 투명도, 크기, 컷, 처리와 산지 의견, 보고서 및 시장 수요가 함께 영향을 줍니다. 품질이 좋은 핑크 사파이어가 낮은 품질의 루비보다 더 적합한 선택일 수 있습니다.',
  },
  {
    question: '루비와 핑크 사파이어는 관리법도 같은가요?',
    answer: '둘 다 모스 경도 9의 코런덤이라 기본 내구성은 비슷합니다. 다만 열처리, 유리 충전과 균열 처리 같은 상태에 따라 초음파·스팀 세척 가능 여부가 달라질 수 있으므로 보고서와 판매 명세의 처리 내용을 먼저 확인하세요.',
  },
]

const quickAnswers = [
  '루비와 핑크 사파이어는 모두 코런덤입니다. 서로 다른 광물이 아니라 빨강과 분홍의 색 범위에 따라 붙는 보석 이름이 다릅니다.',
  'GIA는 빨강이 지배적인 색인지 비교석으로 판단합니다. 너무 밝거나 분홍이 주조색인 코런덤은 핑크 사파이어로 분류될 수 있습니다.',
  '경계색 제품은 화면 사진보다 표준 조명 아래 실물과 감별 보고서의 보석명, 색, 천연·합성 여부와 처리 항목을 함께 확인하세요.',
]

const sections = [
  {
    title: '두 보석은 모두 코런덤이라는 같은 광물입니다',
    paragraphs: [
      '루비와 사파이어는 코런덤이라는 한 광물 종에 속합니다. 순수한 코런덤은 무색이고 결정 구조에 들어간 미량 원소가 색을 만듭니다. GIA 연구에 따르면 크롬은 루비의 빨강과 핑크 사파이어의 분홍색을 만드는 주요 발색 원소입니다.',
      '붉은색 범위의 코런덤은 루비, 그 밖의 색은 사파이어로 부르는 것이 기본입니다. 사파이어는 파랑뿐 아니라 분홍, 노랑, 초록과 보라 등 여러 팬시 컬러를 포함합니다. 따라서 핑크 사파이어는 루비의 모조석이 아니라 같은 광물 안에서 다른 색 이름을 가진 천연 보석일 수 있습니다.',
    ],
    bullets: [
      '광물 종: 두 보석 모두 코런덤',
      '주요 성분: 산화알루미늄',
      '루비: 지배적인 빨강 범위',
      '핑크 사파이어: 루비 범위 밖의 분홍 코런덤',
    ],
  },
  {
    title: '경계는 빨강이 지배적인 색인지로 판단합니다',
    paragraphs: [
      '루비와 핑크 사파이어 사이에는 숫자로 고정된 단일 경계선이 없습니다. GIA는 통제된 비교석인 마스터스톤을 사용하고 빨강이 지배적인 주조색이어야 루비라고 판단합니다. 색이 너무 밝아 분홍으로 보이면 채도가 높더라도 핑크 사파이어로 분류될 수 있습니다.',
      '색 지각은 문화와 시장 관행의 영향도 받습니다. GIA는 일부 산지 국가에서 분홍 코런덤을 전통적으로 루비로 보기도 하지만 많은 소비 시장에서는 핑크 사파이어로 분류한다고 설명합니다. 경계색일수록 판매자의 명칭만 보지 말고 발급 기관과 보고서 판정을 확인해야 합니다.',
    ],
    bullets: [
      'Hue: 빨강과 분홍 중 주조색',
      'Tone: 너무 밝거나 지나치게 어두운지',
      'Saturation: 색의 강도와 선명도',
      '표준 비교석과 조명 아래 판정',
    ],
  },
  {
    title: '사진과 매장 조명은 경계색을 다르게 보이게 합니다',
    paragraphs: [
      '루비와 핑크 사파이어는 조명의 색온도, 주변 벽과 촬영 보정에 따라 더 붉거나 보랏빛·분홍빛으로 보일 수 있습니다. 스마트폰의 자동 화이트밸런스와 화면 색 설정도 차이를 키웁니다. 한 장의 상품 사진만으로 경계색을 확정하기 어려운 이유입니다.',
      '실물은 주광에 가까운 중립 조명과 다른 일반 조명에서 번갈아 보세요. 흰색 또는 중성 회색 배경 위에 놓고 정면과 측면의 색 분포를 확인하며, 여러 후보를 같은 시간과 같은 위치에서 비교해야 합니다. 판매 사진이 여러 장이라면 배경과 노출이 일관적인지도 살펴보세요.',
    ],
    bullets: [
      '주광 균형 조명과 실내 조명에서 각각 관찰',
      '중성 회색 또는 흰색 배경 사용',
      '후보석을 같은 조명과 방향에서 비교',
      '과도한 색 보정과 반사광 여부 확인',
    ],
  },
  {
    title: '경계색은 감별 보고서의 보석명과 처리 항목을 보세요',
    paragraphs: [
      '감별 보고서에서는 광물 종이 코런덤인지, 변종명이 루비인지 사파이어인지 확인합니다. 천연과 실험실 성장 여부, 열처리와 충전 등 검출된 처리도 함께 봐야 합니다. 색 이름은 품질 등급 전체를 뜻하지 않으므로 보고서에 루비라고 적혔다는 사실만으로 높은 가치를 보장하지는 않습니다.',
      '산지 의견은 별도 서비스이거나 특정 조건에서만 제공될 수 있습니다. 판매자가 무처리, 특정 산지나 특별한 색 이름을 가격 근거로 제시한다면 보고서 어느 항목에 그 내용이 있는지 대조하세요. 보고서 번호가 온라인 조회되는 경우 문서 정보와 실물의 중량·치수도 맞춰야 합니다.',
    ],
    bullets: [
      'Species와 Variety의 코런덤·루비·사파이어 표기',
      'Natural과 Laboratory-grown 구분',
      '가열·유리 충전 등 처리 설명',
      '산지 의견과 보고서 번호 조회',
    ],
  },
  {
    title: '가격은 이름보다 색·투명도·컷·처리를 함께 봅니다',
    paragraphs: [
      '좋은 루비는 선명한 빨강과 균형 잡힌 톤, 고른 색 분포가 중요하지만 너무 어두우면 밝기가 줄어듭니다. 핑크 사파이어도 분홍색의 선명도와 균일성, 투명도가 가격에 영향을 줍니다. 경계색에서는 루비라는 이름을 얻기 위해 어둡거나 탁한 돌을 선택하는 것보다 실제 외관을 우선하는 편이 합리적일 수 있습니다.',
      '크기, 내포물의 위치, 창 현상이나 소광, 컷 대칭과 처리 여부를 같은 조건으로 비교하세요. 열처리와 충전 여부는 가치와 관리 방법에 영향을 줄 수 있습니다. 견적표에는 보석명뿐 아니라 캐럿, 치수, 색 설명, 처리와 보고서 유형을 나란히 적는 것이 좋습니다.',
    ],
    bullets: [
      '주조색·톤·채도와 색 균일성',
      '투명도와 눈에 띄는 내포물',
      '컷 대칭·창 현상·소광',
      '캐럿·치수·처리·보고서',
    ],
    image: {
      src: '/Image/guide/corundum-red-pink-color-range.webp',
      alt: '진한 빨강부터 연한 분홍까지 색이 단계적으로 달라지는 같은 크기의 원형 코런덤 네 개',
      caption: '루비와 핑크 사파이어 사이에는 화면상의 고정 색상 코드가 없으며 표준 조명과 비교석을 이용해 주조색·톤·채도를 판단합니다.',
    },
  },
  {
    title: '관리 전에는 코런덤이라는 공통점보다 처리를 확인하세요',
    paragraphs: [
      '루비와 핑크 사파이어는 모두 모스 경도 9이고 코런덤은 일반 착용에 적합한 내구성을 가집니다. 하지만 경도가 높다는 사실은 모든 세척 방법에 안전하다는 뜻이 아닙니다. 충전된 균열이나 코팅, 세팅의 접착제와 주변 보석이 열과 화학물질에 민감할 수 있습니다.',
      '처리 상태를 모르면 미지근한 물과 순한 세제로 짧게 세척한 뒤 부드러운 천으로 말리고, 초음파와 스팀은 피하세요. 반지로 매일 착용할 경우 프롱이 느슨해졌는지 정기적으로 확인하고 다른 보석과 부딪치지 않게 분리 보관하는 것이 좋습니다.',
    ],
    bullets: [
      '보고서와 판매 명세에서 처리 확인',
      '처리 불명 시 초음파·스팀 피하기',
      '프롱과 거들 주변 충격 흔적 점검',
      '다른 주얼리와 분리해 보관',
    ],
  },
]

const cautions = [
  '루비와 핑크 사파이어의 경계는 화면 색상 코드나 크롬 수치 하나로 결정되지 않으며 발급 기관과 시장에 따라 판정 차이가 생길 수 있습니다.',
  '루비라는 명칭만으로 품질과 가격을 판단하지 말고 색, 투명도, 컷, 크기, 처리와 보고서를 같은 조건에서 비교하세요.',
  '코런덤은 단단하지만 유리 충전과 균열 처리 등 상태에 따라 세척 제한이 달라질 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/sapphire-quality-factors', label: '사파이어 등급 보는 법', description: '색·투명도·컷·처리 기준' },
  { to: '/guide/gemstone-grading-vs-identification-report', label: '보석 감정서·감별서 차이', description: '보석명과 처리 보고서 확인' },
  { to: '/guide/gemstone-mohs-hardness-guide', label: '보석 모스 경도 순위', description: '코런덤 경도와 착용 관리' },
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
        { name: '루비와 핑크 사파이어 차이', path: pagePath },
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
      { label: 'GIA · 루비의 색상과 품질', url: 'https://www.gia.edu/ruby-quality-factor', note: '루비와 핑크 사파이어를 구분할 때 고려하는 색상과 농도를 설명합니다.' },
    ]"
    category="소재·보석"
    keyword="루비 핑크 사파이어 차이"
    inquiry-type="custom"
    inquiry-topic="루비와 핑크 사파이어 비교"
    title="루비·핑크 사파이어 차이, 같은 코런덤을 나누는 색 기준"
    lead="루비와 핑크 사파이어는 모두 코런덤이며 빨강과 분홍의 색 범위에 따라 이름이 달라집니다. 주조색·톤·채도의 경계, 표준 조명 비교와 감별 보고서·처리·가격 확인 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="같은 크기와 오벌 컷의 선명한 빨강 루비 한 개와 밝은 분홍 핑크 사파이어 한 개 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
