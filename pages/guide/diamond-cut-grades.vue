<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-cut-grades'
const pageTitle = '다이아몬드 컷 등급, Excellent·Very Good·Good 차이 | 귀족'
const pageDescription = 'GIA 다이아몬드 컷 등급 5단계와 밝기·파이어·신틸레이션, 중량비·내구성·폴리시·대칭 평가 및 실물 비교법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-cut-grades-hero.webp`
const publishedAt = '2026-07-20'

const faqItems = [
  {
    question: 'GIA 다이아몬드 컷 등급은 몇 단계인가요?',
    answer: '표준 라운드 브릴리언트 다이아몬드의 GIA 컷 등급은 Excellent, Very Good, Good, Fair, Poor의 다섯 단계입니다. 컷 등급은 단순한 외곽 모양이 아니라 패싯이 빛과 상호작용하는 방식, 디자인과 연마 완성도를 종합해 평가합니다.',
  },
  {
    question: '컷 등급과 라운드·오벌 같은 컷 종류는 다른가요?',
    answer: '다릅니다. 라운드, 오벌, 쿠션, 페어는 위에서 본 외곽 형태인 셰이프를 뜻합니다. 컷 등급은 정해진 패싯의 비율과 마감이 밝기, 파이어, 신틸레이션 같은 외관을 얼마나 잘 만드는지 평가하는 품질 항목입니다.',
  },
  {
    question: '3EX 또는 트리플 엑설런트는 무슨 뜻인가요?',
    answer: '일반적으로 GIA 감정서에서 Cut Grade, Polish, Symmetry가 모두 Excellent인 라운드 브릴리언트를 3EX라고 부릅니다. 세 항목이 같아도 각 스톤의 실제 밝고 어두운 패턴과 비율은 다를 수 있으므로 실물 비교를 생략하는 표현은 아닙니다.',
  },
  {
    question: 'Excellent 등급이면 항상 가장 많이 반짝이나요?',
    answer: 'Excellent는 최상위 범주이지만 하나의 비율 조합만을 뜻하지는 않습니다. 같은 등급 안에서도 밝고 어두운 패턴과 정면 크기, 관찰자의 취향이 달라질 수 있으므로 같은 조명에서 후보를 기울이고 움직여 비교하는 것이 좋습니다.',
  },
  {
    question: '컷 등급이 낮으면 다이아몬드가 작아 보이나요?',
    answer: '항상 그런 것은 아니지만 깊이가 지나치게 깊거나 거들이 매우 두꺼워 중량이 안쪽에 남으면 같은 캐럿보다 정면 지름이 작게 보일 수 있습니다. 컷 등급과 함께 감정서 실측 치수, 전체 깊이와 거들 정보를 확인하세요.',
  },
]

const quickAnswers = [
  'GIA 다이아몬드 컷 등급은 표준 라운드 브릴리언트를 Excellent·Very Good·Good·Fair·Poor의 5단계로 평가합니다.',
  '평가에는 밝기·파이어·신틸레이션과 중량비·내구성·폴리시·대칭의 일곱 요소가 사용됩니다.',
  '감정서 등급만 보지 말고 같은 조명에서 정면 패턴, 움직일 때의 반짝임과 캐럿 대비 실제 지름을 함께 비교하세요.',
]

const sections = [
  {
    title: '컷 등급은 다이아몬드 모양 이름이 아닙니다',
    paragraphs: [
      '다이아몬드에서 컷이라는 말은 두 가지 의미로 사용됩니다. 라운드·오벌·쿠션처럼 외곽 형태를 가리킬 때도 있지만, 감정서의 Cut Grade는 패싯의 비율과 배열, 마감이 빛을 어떻게 되돌려 보내는지를 평가하는 품질 등급입니다.',
      'GIA의 종합 컷 등급은 표준 라운드 브릴리언트에 적용됩니다. 팬시 셰이프는 감정서에 폴리시와 대칭이 표시되더라도 같은 방식의 종합 컷 등급이 제공되지 않을 수 있으므로, 셰이프 이름과 등급 항목을 분리해서 읽어야 합니다.',
    ],
    bullets: [
      '셰이프: 위에서 본 라운드·오벌·쿠션 등의 외곽 형태',
      '컷 등급: 비율·빛 반응·디자인·마감의 종합 품질',
      '주요 적용 대상: 표준 라운드 브릴리언트',
      '팬시 셰이프: 실측 비율과 실물 외관을 별도로 비교',
    ],
  },
  {
    title: 'Excellent부터 Poor까지 다섯 단계입니다',
    paragraphs: [
      'GIA 컷 척도는 Excellent, Very Good, Good, Fair, Poor의 다섯 범주입니다. Excellent는 등급을 결정하는 요소 전반에서 최상위 범주에 해당하고, 아래 단계로 갈수록 밝기와 대비 패턴, 불꽃 같은 색 분산 또는 중량 대비 정면 크기에서 제한 요소가 나타날 수 있습니다.',
      '등급명은 가격 순서만을 의미하지 않습니다. 컷은 다이아몬드가 보이는 방식과 관련된 평가이므로 컬러, 투명도, 캐럿이 같아도 컷 등급과 비율이 다르면 정면 인상이 달라질 수 있습니다. 예산을 비교할 때는 나머지 4C를 비슷하게 맞춘 후보끼리 봐야 합니다.',
    ],
    bullets: [
      'Excellent: 최상위 컷 범주',
      'Very Good: 매우 우수한 범주',
      'Good: 우수한 범주',
      'Fair: 보통 범주',
      'Poor: 낮은 컷 범주',
    ],
  },
  {
    title: '빛의 외관을 판단하는 세 요소',
    paragraphs: [
      '밝기 Brightness는 다이아몬드에서 눈으로 돌아오는 내부·외부의 흰빛을 말합니다. 파이어 Fire는 흰빛이 스펙트럼 색으로 나뉘어 보이는 현상이고, 신틸레이션 Scintillation은 다이아몬드나 관찰자가 움직일 때 나타나는 반짝임과 밝고 어두운 패턴을 뜻합니다.',
      '세 요소는 한 장의 정지 사진만으로 충분히 평가하기 어렵습니다. 조명 위치가 고정된 상태에서 다이아몬드를 정면으로 본 뒤 천천히 기울이거나 움직여 밝은 영역과 어두운 영역이 균형 있게 바뀌는지 확인해야 합니다.',
    ],
    bullets: [
      'Brightness: 정면으로 돌아오는 흰빛의 밝기',
      'Fire: 흰빛이 여러 색으로 분산되어 보이는 현상',
      'Scintillation: 움직일 때 생기는 반짝임과 명암 패턴',
      '비교 조건: 같은 조명·거리·배경에서 후보를 움직여 관찰',
    ],
  },
  {
    title: '디자인과 연마 완성도도 함께 평가합니다',
    paragraphs: [
      'GIA 시스템은 정면 외관 세 요소 외에 중량비, 내구성, 폴리시와 대칭을 함께 봅니다. 중량비는 원석의 무게가 정면 크기와 외관에 효율적으로 배분됐는지를 살피고, 내구성은 지나치게 얇은 부분처럼 손상 위험을 높이는 설계를 평가합니다.',
      '폴리시는 패싯 표면을 얼마나 매끄럽게 연마했는지, 대칭은 패싯의 형태와 배열이 얼마나 정확히 맞는지를 나타냅니다. 감정서에는 폴리시와 대칭이 별도 항목으로 적히며, 종합 컷 등급과 관련되지만 서로 같은 뜻은 아닙니다.',
    ],
    bullets: [
      'Weight ratio: 캐럿 중량과 정면 크기의 균형',
      'Durability: 거들 등 취약 부위의 손상 위험',
      'Polish: 패싯 표면의 연마 상태',
      'Symmetry: 패싯 모양과 배열의 정밀도',
      '종합 평가: 외관·디자인·제작 완성도를 함께 반영',
    ],
  },
  {
    title: '3EX도 비율과 정면 패턴은 다를 수 있습니다',
    paragraphs: [
      'Cut, Polish, Symmetry가 모두 Excellent인 조합을 시장에서 3EX 또는 트리플 엑설런트라고 부릅니다. 하지만 Excellent 범주 안에는 여러 비율 조합이 포함될 수 있어 3EX라는 표기만으로 모든 스톤이 같은 정면 패턴과 지름을 가진다고 볼 수 없습니다.',
      '감정서의 Measurements에서 최소·최대 지름과 전체 깊이를 확인하고 프로포션 도표에서 테이블, 크라운, 퍼빌리언과 거들 정보를 함께 보세요. 특정 숫자 하나를 절대 기준으로 사용하기보다 여러 비율이 만든 실제 빛 반응을 마지막에 확인하는 편이 정확합니다.',
    ],
    bullets: [
      'Cut·Polish·Symmetry 세 항목을 각각 확인',
      'Measurements의 최소·최대 지름과 깊이 확인',
      '테이블·크라운·퍼빌리언·거들 비율 함께 비교',
      '같은 등급 후보의 정면 명암 패턴 비교',
      '캐럿 대비 실제 지름과 세팅 후 인상 확인',
    ],
  },
  {
    title: '감정서와 실물을 같은 순서로 비교하세요',
    paragraphs: [
      '먼저 감정서에서 셰이프가 라운드 브릴리언트인지, Cut Grade와 Polish, Symmetry가 각각 무엇인지 확인합니다. 다음으로 컬러·투명도·캐럿이 비슷한 후보를 고르고 실측 지름과 깊이를 비교하면 컷 외의 차이가 판단을 흐리는 일을 줄일 수 있습니다.',
      '실물은 확산된 중성 조명과 일상 조명에서 모두 보세요. 정면의 어두운 영역이 한곳에 과도하게 모이는지, 기울일 때 반짝임이 고르게 이동하는지, 팔 길이 거리에서도 밝기가 유지되는지를 확인합니다. 사진이나 영상은 노출 설정에 따라 달라질 수 있으므로 최종 판단은 같은 조건의 실물 비교가 좋습니다.',
    ],
    bullets: [
      '셰이프와 종합 Cut Grade 적용 여부 확인',
      'Polish·Symmetry를 별도 항목으로 확인',
      '비슷한 4C 후보의 실측 지름과 깊이 비교',
      '중성 조명에서 정면 명암과 움직임 관찰',
      '일상 조명과 실제 착용 거리에서 최종 확인',
    ],
    image: {
      src: '/Image/guide/diamond-cut-grade-inspection.webp',
      alt: '보석 감정 전문가가 중성 조명 아래 여러 라운드 다이아몬드를 기울여 컷의 빛 반응을 비교하는 모습',
      caption: '등급표를 확인한 뒤 같은 조명에서 후보를 천천히 기울여 밝기와 명암 패턴이 어떻게 바뀌는지 비교하세요.',
    },
  },
]

const cautions = [
  'GIA 종합 컷 등급은 모든 다이아몬드 모양에 동일하게 적용되는 항목이 아니므로 감정서의 셰이프와 보고서 항목을 먼저 확인하세요.',
  'Excellent 또는 3EX 표기만으로 정면 크기와 명암 패턴이 모두 같다고 판단하지 마세요.',
  '촬영 노출과 조명 방향은 반짝임을 크게 바꿀 수 있으므로 서로 다른 판매 사진만으로 컷 성능을 비교하지 마세요.',
]

const relatedLinks = [
  { to: '/guide/diamond-cut-shapes-guide', label: '다이아몬드 컷 종류', description: '라운드·오벌·쿠션 등 모양 비교' },
  { to: '/guide/diamond-color-grades', label: '다이아몬드 컬러 등급', description: 'D부터 Z까지 색 깊이 기준' },
  { to: '/guide/gemstone-grading-vs-identification-report', label: '보석 감정서·감별서 차이', description: '4C와 종류·처리 보고서 범위' },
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
        { name: '다이아몬드 컷 등급', path: pagePath },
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
    source-note="이 글의 용어와 선택 기준은 아래 자료를 참고하세요. 귀족에서 상담할 때는 실제 제품의 사양과 희망 조건을 함께 확인합니다."
    :sources="[
      { label: 'GIA · 다이아몬드 컷 등급', url: 'https://4cs.gia.edu/en-us/diamond-cut/', note: '표준 라운드 브릴리언트의 컷 평가 범위와 등급을 설명합니다.' },
    ]"
    category="소재·보석"
    keyword="다이아몬드 컷 등급"
    inquiry-type="custom"
    inquiry-topic="다이아몬드 컷 등급과 감정서 비교"
    title="다이아몬드 컷 등급, Excellent·Very Good·Good 차이"
    lead="다이아몬드 컷 등급은 패싯이 빛을 되돌리는 외관과 디자인, 연마 완성도를 함께 평가합니다. GIA 라운드 브릴리언트 5단계와 일곱 평가 요소, 3EX와 실물 비교 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="같은 조명에서 밝고 어두운 정면 패턴이 단계적으로 달라지는 다섯 개의 라운드 다이아몬드"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
