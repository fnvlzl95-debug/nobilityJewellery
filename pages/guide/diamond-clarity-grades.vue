<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-clarity-grades'
const pageTitle = '다이아몬드 투명도 등급 11단계: FL·IF·VVS·VS·SI·I 뜻 | 귀족'
const pageDescription = '다이아몬드 투명도는 10배 확대에서 내포물과 표면 특징을 보는 기준입니다. FL부터 I3까지 11단계, 같은 등급도 달라지는 내포물 위치와 감정서 확인법을 정리합니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-clarity-grades-hero.webp`
const publishedAt = '2026-07-16'

const faqItems = [
  {
    "question": "GIA 다이아몬드 투명도 등급은 모두 몇 단계인가요?",
    "answer": "GIA 투명도 척도는 FL, IF, VVS1, VVS2, VS1, VS2, SI1, SI2, I1, I2, I3의 11개 등급입니다. 투명도는 숙련된 감정사가 10배 확대에서 내포물과 표면 특징을 관찰해 평가합니다."
  },
  {
    "question": "FL과 IF 등급은 무엇이 다른가요?",
    "answer": "FL은 10배 확대에서 내포물과 표면 특징이 보이지 않는 등급입니다. IF는 내부 내포물은 보이지 않지만 표면 특징은 관찰될 수 있다는 차이가 있습니다."
  },
  {
    "question": "VVS와 VS는 육안으로 구분할 수 있나요?",
    "answer": "투명도 등급은 10배 확대 관찰을 기준으로 하므로 육안만으로 정확히 구분하기는 어렵습니다. 육안 인상은 내포물 위치와 대비, 다이아몬드 크기, 컷, 조명과 관찰 거리에 따라 달라질 수 있습니다."
  },
  {
    "question": "SI 등급이면 모두 눈에 내포물이 보이나요?",
    "answer": "그렇지 않습니다. SI는 10배 확대에서 내포물이 눈에 띄는 범주이지만, 육안 가시성은 내포물의 위치·색 또는 선명도·대비와 스톤의 조건에 따라 달라집니다. 같은 SI1이라도 세척된 실물을 정면과 측면에서 확인하는 것이 좋습니다."
  },
  {
    "question": "아이클린은 공식 투명도 등급인가요?",
    "answer": "아이클린은 GIA의 공식 투명도 등급명이 아닙니다. 맨눈 관찰에 관한 유통 표현으로 쓰일 수 있으므로, 감정서의 투명도 등급과 특징 위치를 확인하고 정면·측면 및 자연스러운 착용 거리에서 실물을 함께 살펴보세요."
  }
]

const quickAnswers = [
  "GIA 투명도 척도는 FL, IF, VVS1·VVS2, VS1·VS2, SI1·SI2, I1·I2·I3의 11개 등급입니다.",
  "투명도는 내포물 개수만이 아니라 크기, 성격, 위치, 색 또는 선명도를 함께 보고 판단합니다.",
  "아이클린은 공식 투명도 등급명이 아니므로 감정서 등급과 세척된 실물의 정면·측면 관찰을 함께 확인해야 합니다."
]

const sections = [
  {
    "title": "FL부터 I3까지 한눈에 보는 투명도 등급",
    "paragraphs": [
      "GIA 투명도 척도는 여섯 범주, 11개 세부 등급으로 구성됩니다. FL과 IF에서 시작해 VVS, VS, SI, I 순으로 특징을 관찰하기 쉬워지는 방향입니다. 숫자 1과 2가 붙는 범주에서는 1이 2보다 높은 등급이며, I 범주는 I1·I2·I3으로 구분됩니다.",
      "아래 설명은 10배 확대 관찰을 기준으로 한 범주 이해를 돕기 위한 내용입니다. 육안에서 보이는 정도는 내포물의 위치와 대비, 다이아몬드 크기, 컷, 조명과 관찰 거리에 따라 달라질 수 있습니다."
    ],
    "bullets": [
      "FL: 10배 확대에서 내포물과 표면 특징이 보이지 않는 등급입니다.",
      "IF: 10배 확대에서 내부 내포물은 보이지 않으며, 표면 특징은 관찰될 수 있습니다.",
      "VVS1·VVS2: 내포물이 매우 작아 숙련된 감정사도 찾기 매우 어려운 범주입니다.",
      "VS1·VS2: 내포물은 작으며, 10배 확대에서 관찰 난도에 차이가 있는 범주입니다.",
      "SI1·SI2: 10배 확대에서 내포물이 눈에 띄는 범주입니다.",
      "I1·I2·I3: 내포물이 뚜렷하게 관찰되는 범주입니다."
    ]
  },
  {
    "title": "다이아몬드 투명도는 무엇을 평가하나요",
    "paragraphs": [
      "다이아몬드 투명도는 내부의 내포물과 표면 특징을 평가하는 4C 항목입니다. 다이아몬드는 생성 과정과 이후 가공 과정에서 고유한 특징을 가질 수 있으며, 투명도는 이런 특징의 종합적인 가시성을 바탕으로 판단합니다.",
      "GIA는 숙련된 감정사가 10배 확대에서 특징을 관찰해 투명도를 평가한다고 설명합니다. 맨눈에 깨끗해 보인다는 이유만으로 공식 등급을 정할 수 없으며, 확대에서 특징이 보인다고 해서 일상 착용 거리에서 반드시 눈에 띄는 것도 아닙니다."
    ],
    "bullets": [
      "내포물: 다이아몬드 내부에 있거나 내부에서 표면까지 이어진 특징입니다.",
      "표면 특징: 다이아몬드 외부 표면에서 관찰되는 특징입니다.",
      "관찰 기준: 숙련된 감정사의 10배 확대 검사입니다.",
      "평가 요소: 특징의 크기, 수, 위치, 성격, 색 또는 선명도를 함께 고려합니다."
    ]
  },
  {
    "title": "내포물 개수만으로 등급을 정하지 않습니다",
    "paragraphs": [
      "투명도 판정에는 특징의 개수뿐 아니라 크기, 성격, 위치, 색 또는 선명도가 함께 반영됩니다. 작은 특징 하나라도 테이블 중앙에서 주변과 뚜렷이 구분되면 시선이 모일 수 있고, 여러 특징이 있어도 가장자리 쪽에 흩어져 있으면 관찰 인상이 달라질 수 있습니다.",
      "다이아몬드 크기와 컷 모양도 실물 인상에 영향을 줄 수 있습니다. 따라서 같은 투명도 등급이라도 외관이 같다고 보기는 어렵고, 감정서의 특징 위치와 실제 스톤을 함께 비교하는 과정이 필요합니다."
    ],
    "bullets": [
      "크기: 특징이 다이아몬드 전체에서 차지하는 정도입니다.",
      "성격: 결정, 깃털 모양, 구름 형태처럼 특징의 종류를 말합니다.",
      "위치: 중앙, 가장자리, 거들 부근처럼 특징이 관찰되는 자리입니다.",
      "색 또는 선명도: 특징이 주변과 구분되는 정도에 영향을 줍니다."
    ]
  },
  {
    "title": "아이클린 표현과 감정서 등급은 다릅니다",
    "paragraphs": [
      "아이클린은 일반적인 관찰 거리에서 맨눈으로 내포물이 잘 보이지 않는다는 뜻으로 유통 과정에서 쓰일 수 있는 표현입니다. 이는 GIA의 공식 투명도 등급명과는 다르며, 거리·조명·시력·관찰 방향이 정해지지 않으면 판단이 사람마다 달라질 수 있습니다.",
      "특히 SI 등급을 비교할 때는 아이클린이라는 설명만으로 판단하기보다 어느 거리와 방향에서 확인했는지 살펴보는 편이 좋습니다. 스톤을 세척한 뒤 정면과 측면, 자연스러운 착용 거리에서 관찰하면 사용 중의 인상을 비교하는 데 도움이 됩니다."
    ],
    "bullets": [
      "감정서 등급: 통제된 10배 확대 조건에서 전문가가 판정한 표기입니다.",
      "아이클린: 맨눈 관찰에 관한 비공식적인 설명입니다.",
      "확인 조건: 조명, 거리, 정면·측면 방향을 맞춰 비교합니다.",
      "주의할 점: 표면의 먼지나 지문을 내포물로 오인하지 않도록 세척 상태를 확인합니다."
    ]
  },
  {
    "title": "감정서와 실물을 확인하는 순서",
    "paragraphs": [
      "먼저 감정서에서 Clarity Grade 표기와 보고서 번호를 확인합니다. 내포물 도식이 제공되는 문서라면 주요 특징의 위치도 살펴볼 수 있습니다. 다만 도식이 없거나 모든 특징이 표시되지 않는 문서도 있을 수 있으므로, 등급과 도식만으로 실물 상태를 단정하지 않습니다.",
      "다음으로 스톤을 세척한 상태에서 정면과 측면을 육안으로 보고, 가능하면 10배 루페 또는 현미경으로 감정서의 주요 특징과 대조합니다. 세팅된 반지는 발이나 반사 때문에 특징 위치가 다르게 보일 수 있어 가장자리와 세팅 상태도 함께 살펴보는 것이 좋습니다.",
      "특정 다이아몬드의 등급과 감정 문서 제공 여부는 실물과 문서를 확인한 뒤 상담합니다. 투명도는 단독으로 판단하기보다 컷, 색상, 캐럿과 함께 비교하세요."
    ],
    "bullets": [
      "Clarity Grade와 보고서 번호를 먼저 확인합니다.",
      "도식이 있다면 중심과 가장자리의 주요 특징 위치를 봅니다.",
      "먼지를 제거한 뒤 정면, 측면, 자연스러운 착용 거리에서 관찰합니다.",
      "루페로 특징의 위치와 주변 대비를 대조합니다.",
      "컷·색상·캐럿을 함께 놓고 비교합니다."
    ]
  }
]

const cautions = [
  "FL·IF·VVS·VS·SI·I 설명은 GIA 투명도 체계를 기준으로 하며, 감정 기관에 따라 표기와 세부 기준이 다를 수 있습니다.",
  "같은 투명도 등급이라도 내포물의 위치와 대비, 다이아몬드 크기와 컷, 조명과 관찰 거리에 따라 육안 인상이 달라질 수 있습니다.",
  "감정서 도식과 확대 사진만으로 상태를 단정하지 말고 세척된 실물을 정면·측면 및 자연스러운 착용 거리에서 확인하세요.",
  "특정 다이아몬드의 등급과 감정 문서 제공 여부는 실물과 문서를 확인한 뒤 상담합니다."
]

const relatedLinks = [
  {
    "to": "/guide/diamond-cut-grades",
    "label": "다이아몬드 컷 등급, Excellent·Very Good·Good 차이",
    "description": "투명도와 함께 비율·반짝임을 비교할 때 참고할 수 있는 컷 등급 가이드입니다."
  },
  {
    "to": "/guide/diamond-color-grades",
    "label": "다이아몬드 컬러 등급 뜻: D·E·F부터 Z까지 23단계",
    "description": "투명도와 함께 색 범위를 비교할 때 확인할 수 있는 컬러 등급 가이드입니다."
  },
  {
    "to": "/guide/diamond-fluorescence-grades",
    "label": "다이아몬드 형광 등급, None·Faint·Medium·Strong 뜻",
    "description": "감정서의 형광 표기와 여러 조명에서 확인하는 방법을 정리한 가이드입니다."
  }
]

const updatedAt = '2026-08-25'
// guide-manager:data:start
const gmArticleTitle = '다이아몬드 투명도 등급 11단계: FL·IF·VVS·VS·SI·I 뜻'
const gmArticleLead = '다이아몬드 투명도는 10배 확대에서 내포물과 표면 특징을 평가하는 기준이며, FL부터 I3까지 11단계로 나뉩니다. 등급은 내포물의 개수만이 아니라 크기, 위치, 성격, 색 또는 선명도를 함께 반영합니다. 구매할 때는 등급명만 보지 말고 감정서의 특징 위치와 세척된 실물을 정면·측면에서 확인하세요.'
const gmArticleCategory = '소재·보석'
const gmArticleKeyword = '다이아몬드 투명도 등급'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '다이아몬드 투명도와 감정서 비교'
const gmHeroAlt = '보석용 루페 옆에 놓인 라운드 브릴리언트 다이아몬드와 투명도 특징을 비교하는 장면'
const gmSourceNote = '투명도 등급 11단계와 10배 확대 기준, 다섯 평가 요소, 아이클린 표현의 범위는 GIA 공식 교육 자료로 확인했습니다. 개별 다이아몬드의 등급과 문서 제공 여부는 실물과 문서를 확인한 뒤 상담합니다.'
const gmSources = [
  {
    "label": "GIA Diamond Clarity",
    "url": "https://www.gia.edu/4cs-clarity",
    "note": "GIA 투명도 11개 등급과 10배 확대 평가 기준을 설명하는 공식 자료입니다."
  },
  {
    "label": "GIA Diamond Quality Factors",
    "url": "https://www.gia.edu/diamond-quality-factor",
    "note": "투명도 특징의 크기·수·위치·성격·색 또는 선명도 등 평가 요인을 설명하는 공식 자료입니다."
  },
  {
    "label": "GIA 4Cs Seven Things to Know About Diamond Clarity",
    "url": "https://4cs.gia.edu/en-us/blog/seven-things-to-know-about-diamond-clarity/",
    "note": "아이클린이 GIA 공식 등급이 아닌 업계 표현임을 설명합니다."
  }
]
// guide-manager:data:end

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
        { name: '다이아몬드 투명도 등급', path: pagePath },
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
    :category="gmArticleCategory"
    :keyword="gmArticleKeyword"
    :inquiry-type="gmInquiryType"
    :inquiry-topic="gmInquiryTopic"
    :title="gmArticleTitle"
    :lead="gmArticleLead"
    :published-at="publishedAt"
    :updated-at="updatedAt || undefined"
    :hero-image="ogImage"
    :hero-alt="gmHeroAlt"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
    :source-note="gmSourceNote"
    :sources="gmSources"
  />
</template>
