<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-value-factors'
const pageTitle = '진주 등급 보는 법, GIA 가치 평가 7요소 정리 | 귀족'
const pageDescription = '진주 등급 보는 법을 GIA의 크기·형태·색·광택·표면·진주층·매칭 7요소로 정리하고, A·AAA 표기와 실물 비교 기준을 설명합니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-value-factors-hero.webp`
const publishedAt = '2026-07-21'

const faqItems = [
  {
    question: '진주에도 다이아몬드처럼 공통 등급표가 있나요?',
    answer: '모든 판매처가 동일하게 적용하는 단일 문자 등급표는 없습니다. A·AA·AAA 같은 표기는 판매자나 브랜드마다 기준이 다를 수 있으므로 표기만 비교하지 말고, 어떤 진주 유형에 어떤 평가 항목을 적용했는지 확인해야 합니다.',
  },
  {
    question: 'GIA 진주 가치 평가 7요소는 무엇인가요?',
    answer: '크기, 형태, 색, 광택, 표면, 진주층, 매칭입니다. 단일 진주에는 매칭을 제외한 요소를 보고, 목걸이·귀걸이처럼 여러 알로 구성된 제품은 알 사이의 크기와 형태, 색, 광택 등의 조화까지 평가합니다.',
  },
  {
    question: '진주를 볼 때 가장 먼저 확인할 요소는 무엇인가요?',
    answer: '실물에서는 광택을 먼저 비교하면 차이를 파악하기 쉽습니다. 밝은 부분과 어두운 부분의 경계, 비친 사물의 선명도를 같은 조명에서 살펴본 뒤 표면과 형태, 색, 크기, 진주층 상태를 이어서 확인하세요.',
  },
  {
    question: '표면에 점이나 굴곡이 있으면 가짜 진주인가요?',
    answer: '그렇지 않습니다. 천연 및 양식 진주는 성장 과정에서 점, 융기, 주름 같은 표면 특징이 나타날 수 있습니다. 특징의 수와 크기, 위치, 내구성에 미치는 영향을 평가해야 하며 표면만으로 진위 여부를 단정할 수 없습니다.',
  },
  {
    question: '진주 목걸이의 매칭은 무엇을 뜻하나요?',
    answer: '여러 진주가 한 제품 안에서 얼마나 조화롭게 맞는지를 뜻합니다. 의도적으로 그라데이션한 디자인이 아니라면 크기, 형태, 바탕색과 오버톤, 광택, 표면 상태가 일정하게 이어지는지 확인합니다.',
  },
]

const quickAnswers = [
  '진주 등급 보는 법의 출발점은 판매처별 A·AAA 글자가 아니라 어떤 기준으로 분류했는지 확인하는 것입니다.',
  'GIA는 진주를 크기·형태·색·광택·표면·진주층·매칭의 7가지 가치 요소로 체계적으로 설명합니다.',
  '두 진주를 비교할 때는 같은 유형과 비슷한 크기를 같은 조명에 놓고 광택의 밝기와 선명도부터 확인하세요.',
]

const sections = [
  {
    title: 'A·AAA 표기만으로 진주 품질을 비교하기 어렵습니다',
    paragraphs: [
      '진주 등급을 검색하면 A, AA, AAA 또는 다른 기호 체계를 자주 볼 수 있지만 모든 판매처가 공유하는 하나의 문자 등급은 아닙니다. 같은 AAA라도 평가 항목과 허용 범위가 다르면 품질을 동일하다고 볼 수 없습니다.',
      '등급 글자보다 먼저 천연인지 양식인지, 아코야·남양·타히티·담수 등 어떤 유형인지, 크기와 광택·표면을 어떤 기준으로 설명했는지 확인하세요. 비교 대상의 유형과 조건을 맞춰야 가격 차이를 만드는 요소가 보입니다.',
    ],
    bullets: [
      '판매처가 사용하는 문자 등급의 자체 기준 공개 여부',
      '천연·양식과 진주 유형 표기',
      '낱알인지 귀걸이 한 쌍·목걸이인지 제품 구성',
      '크기·광택·표면 등 세부 항목 설명',
    ],
  },
  {
    title: '크기·형태·색은 눈에 보이는 기본 정보입니다',
    paragraphs: [
      '크기는 보통 밀리미터 단위의 실측으로 비교합니다. 같은 유형이고 다른 가치 요소가 비슷하다면 큰 진주가 더 희소할 수 있지만, 크기 하나만으로 전체 품질이 정해지는 것은 아닙니다. 목걸이는 가장 작은 알과 큰 알의 범위도 확인하세요.',
      '형태는 라운드뿐 아니라 니어라운드, 오벌, 버튼, 드롭과 바로크처럼 다양합니다. 색은 바탕색과 표면에 겹쳐 보이는 오버톤, 빛이 움직일 때 나타나는 오리엔트까지 구분할 수 있습니다. 선호와 희소성은 진주 유형과 시장에 따라 달라지므로 흰색이나 완전한 원형만 정답은 아닙니다.',
    ],
    bullets: [
      '크기: 지름 또는 길이·폭을 밀리미터로 비교',
      '형태: 대칭성과 의도한 디자인의 적합성 확인',
      '바탕색: 진주 전체에서 주로 보이는 색',
      '오버톤: 바탕색 위에 겹쳐 보이는 미묘한 색',
      '오리엔트: 일부 진주에서 보이는 무지갯빛 효과',
    ],
  },
  {
    title: '광택은 반사의 밝기와 선명도로 비교합니다',
    paragraphs: [
      '광택은 진주 표면과 아래 진주층에서 되돌아오는 빛이 만드는 외관입니다. 광택이 좋은 진주는 밝은 하이라이트가 또렷하고 비친 형상의 경계가 선명하며, 광택이 낮아질수록 반사가 흐리고 확산되어 표면이 분필처럼 평평해 보일 수 있습니다.',
      '광택을 비교할 때는 진주를 서로 가까이 두고 동일한 중성 조명 아래에서 천천히 돌려 보세요. 촬영 조명과 보정이 다른 상품 사진 두 장을 비교하면 실제 광택보다 노출과 대비 차이를 품질 차이로 오해하기 쉽습니다.',
    ],
    bullets: [
      '하이라이트가 밝고 경계가 선명한지 확인',
      '진주를 돌려도 반사 특성이 일관되는지 확인',
      '같은 조명과 배경에서 나란히 비교',
      '과도한 노출·샤픈·색 보정 사진은 참고 범위 제한',
    ],
  },
  {
    title: '표면과 진주층은 서로 다른 평가 요소입니다',
    paragraphs: [
      '표면 평가는 점, 융기, 주름, 긁힘처럼 눈에 보이는 특징의 수와 크기, 심한 정도와 위치를 살펴보는 과정입니다. 작은 특징이 드릴 구멍이나 세팅에 가려지는 위치라면 외관 영향이 적을 수 있지만, 깊거나 넓은 손상은 아름다움과 내구성에 영향을 줄 수 있습니다.',
      '진주층은 진주 특유의 광택을 만드는 층의 상태와 관련됩니다. 핵이 비쳐 보이거나 표면이 지나치게 흐리고 분필 같은 인상을 보이면 진주층 상태를 더 확인해야 합니다. 광택과 밀접하지만 같은 항목은 아니므로 두 요소를 따로 기록하는 편이 정확합니다.',
    ],
    bullets: [
      '표면 특징의 개수보다 크기·깊이·위치를 함께 확인',
      '정면에서 잘 보이는 부분과 세팅으로 가려지는 부분 구분',
      '핵이 비쳐 보이는 영역이나 분필 같은 외관 확인',
      '광택과 진주층을 하나의 항목으로 합쳐 판단하지 않기',
    ],
  },
  {
    title: '매칭은 여러 알로 만든 제품에서 평가합니다',
    paragraphs: [
      '매칭은 한 알의 품질이 아니라 목걸이, 팔찌, 귀걸이 한 쌍처럼 여러 진주가 함께 있을 때 외관이 얼마나 조화로운지를 설명합니다. 크기, 형태, 색, 광택, 표면과 진주층 상태가 의도한 배열 안에서 자연스럽게 이어지는지 확인합니다.',
      '모든 알이 똑같아야 한다는 뜻은 아닙니다. 중앙에서 끝으로 크기가 줄어드는 그라데이션이나 색이 단계적으로 변하는 디자인은 변화 자체가 의도된 것입니다. 이때는 변화 간격과 좌우 균형, 귀걸이 한 쌍의 정면 인상이 일관되는지를 봅니다.',
    ],
    bullets: [
      '목걸이 좌우의 크기 변화가 대칭적인지 확인',
      '바탕색과 오버톤이 갑자기 끊기지 않는지 확인',
      '광택이 낮은 한 알이 눈에 띄지 않는지 확인',
      '귀걸이는 크기·형태·색과 드릴 방향을 한 쌍으로 비교',
      '의도한 그라데이션과 우연한 불균일 구분',
    ],
  },
  {
    title: '같은 조건에서 7요소를 순서대로 기록하세요',
    paragraphs: [
      '실물 비교는 진주 유형과 제품 구성을 먼저 맞춘 뒤 크기, 형태, 색, 광택, 표면, 진주층, 매칭 순서로 기록하면 빠뜨리는 항목이 줄어듭니다. 특히 가격이 다른 두 제품은 크기만 비슷하게 보지 말고 광택과 표면, 목걸이 전체 매칭까지 나란히 확인하세요.',
      '감별서나 품질 설명이 있다면 발행 기관, 진주 정체와 처리 정보, 측정값, 분류 항목을 실물과 대조하세요. 판매처의 문자 등급은 해당 기준표와 함께 읽고, 서로 다른 체계의 문자를 일대일로 환산하지 않는 것이 안전합니다.',
    ],
    bullets: [
      '1단계: 천연·양식과 진주 유형, 처리 정보 확인',
      '2단계: 밀리미터 크기와 형태 기록',
      '3단계: 중성 조명에서 색과 광택 비교',
      '4단계: 표면과 진주층 상태를 가까이 확인',
      '5단계: 여러 알 제품은 전체 매칭과 좌우 균형 확인',
    ],
    image: {
      src: '/Image/guide/pearl-quality-inspection.webp',
      alt: '감정 작업자가 중성 조명 아래에서 진주 목걸이의 광택과 매칭을 비교하고 캘리퍼로 크기를 확인하는 모습',
      caption: '진주 유형과 조명을 맞춘 뒤 크기·색·광택·표면을 같은 순서로 기록하면 제품 간 차이를 객관적으로 비교하기 쉽습니다.',
    },
  },
]

const cautions = [
  'A·AA·AAA 같은 문자 표기는 판매처별 기준이 다를 수 있으므로 다른 체계끼리 직접 환산하지 마세요.',
  '크기와 가격을 비교할 때는 아코야·남양·타히티·담수 등 진주 유형과 나머지 품질 요소를 같은 조건으로 맞추세요.',
  '화면 밝기와 사진 보정은 색·광택·표면 인상을 바꿀 수 있으므로 중요한 구매는 중성 조명의 실물 확인을 권합니다.',
]

const relatedLinks = [
  { to: '/guide/pearl-necklace-restringing', label: '진주 목걸이 줄 교체', description: '매듭과 잠금장식 점검 기준' },
  { to: '/guide/birthstone-necklace-gift-guide', label: '탄생석 종류와 의미', description: '월별 보석과 목걸이 선택 기준' },
  { to: '/guide/pearl-real-vs-fake-identification', label: '진주 진짜 가짜 구별법', description: '천연·양식·모조 진주 확인 순서' },
]

const gmSourceNote = 'GIA의 진주 가치 평가 7요소와 분류 용어를 확인할 수 있는 원문입니다. 2021년 논문의 세부 분류 체계는 아코야·남양·타히티 해수 양식 진주를 대상으로 하므로 모든 진주에 같은 등급표가 적용된다는 뜻은 아닙니다.'
const gmSources = [
  {
    "label": "Gemological Institute of America — Pearl Buyer’s Guide",
    "url": "https://www.gia.edu/pearl/buyers-guide",
    "note": "크기·형태·색·광택·표면·진주층·매칭을 설명하는 소비자 안내"
  },
  {
    "label": "Gemological Institute of America — Pearl Classification: The GIA 7 Pearl Value Factors",
    "url": "https://www.gia.edu/gems-gemology/summer-2021-pearl-classification-the-gia-7-pearl-value-factors",
    "note": "7요소의 분류 용어와 해수 양식 진주에 대한 적용 범위"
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
        { name: '진주 등급 보는 법', path: pagePath },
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
    category="소재·보석"
    keyword="진주 등급 보는 법"
    inquiry-type="custom"
    inquiry-topic="진주 품질과 가치 요소 비교"
    title="진주 등급 보는 법, GIA 가치 평가 7요소 정리"
    lead="진주에는 모든 판매처가 공유하는 단일 A·AAA 등급표가 없습니다. GIA가 제시하는 크기·형태·색·광택·표면·진주층·매칭 7요소와 실물 비교 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="크기와 형태, 색, 광택과 표면 상태가 서로 다른 일곱 개의 양식 진주 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
