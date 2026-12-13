<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-color-grades'
const pageTitle = '다이아몬드 컬러 등급 뜻: D·E·F부터 Z까지 23단계 | 귀족'
const pageDescription = '다이아몬드 컬러 등급은 D부터 Z까지의 일반 색 범위 평가입니다. D–F·G–J 등 다섯 범주, 감정서 Color 확인법과 세팅·형광 비교 기준을 정리합니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-color-grades-hero.webp`
const publishedAt = '2026-07-19'

const faqItems = [
  {
    "question": "다이아몬드 컬러 등급은 몇 단계인가요?",
    "answer": "일반적인 D–Z 체계는 D부터 Z까지 23개 알파벳 등급입니다. D에 가까울수록 무색에 가깝고 Z에 가까워질수록 색이 더 뚜렷해집니다."
  },
  {
    "question": "D–F와 G–J는 어떻게 다른가요?",
    "answer": "D–F는 무색, G–J는 준무색 범주입니다. 인접 등급의 차이는 미세할 수 있어 일반 관찰자에게 쉽게 보이지 않을 수 있으며, 감정서에는 범주명보다 개별 알파벳 등급이 기록됩니다."
  },
  {
    "question": "감정서의 Color 등급은 세팅 후에 바뀌나요?",
    "answer": "세팅 금속이나 조명이 감정서에 기록된 Color 등급 자체를 바꾸지는 않습니다. 다만 금속의 주변색 반사와 조명에 따라 착용 시 보이는 인상은 달라질 수 있습니다."
  },
  {
    "question": "컬러 등급과 형광은 같은 항목인가요?",
    "answer": "아닙니다. Color는 D–Z 일반 색 범위의 평가이고, Fluorescence는 자외선에 대한 반응을 기록하는 별도 항목입니다."
  },
  {
    "question": "노란색 다이아몬드는 모두 Z 등급인가요?",
    "answer": "아닙니다. D–Z는 일반 색 범위이며, Z 범위를 넘어 강한 노란색이나 갈색을 보이거나 분홍색·파란색처럼 일반 범위 밖의 색을 보이는 다이아몬드는 팬시 컬러 다이아몬드로 별도 평가될 수 있습니다."
  }
]

const quickAnswers = [
  "다이아몬드 컬러 등급은 일반 색 범위에서 색이 얼마나 적은지를 D부터 Z까지 기록하는 기준입니다.",
  "D–F는 무색, G–J는 거의 무색이며 감정서에는 범주명보다 개별 알파벳 등급이 기록됩니다.",
  "감정서의 Color 등급은 세팅 후에도 바뀌지 않지만, 금속 색·조명·컷에 따라 착용 시 색감은 다르게 보일 수 있습니다."
]

const sections = [
  {
    "title": "다이아몬드 컬러 등급은 색이 얼마나 적은지를 봅니다",
    "paragraphs": [
      "일반적인 D–Z 다이아몬드에서 컬러 평가는 눈에 보이는 색이 얼마나 적은지를 판단하는 4C 항목입니다. D는 무색에 가까운 시작점이고 알파벳이 Z에 가까워질수록 색이 더 뚜렷해집니다.",
      "컬러 차이는 인접한 두 등급 사이에서 매우 미세할 수 있습니다. 컬러만으로 다이아몬드 전체를 판단하지 말고 컷, 투명도, 캐럿과 실제 외관을 함께 비교하세요. 컷의 반짝임과 등급 기준은 [다이아몬드 컷 등급, Excellent·Very Good·Good 차이](/guide/diamond-cut-grades)에서 확인할 수 있습니다.",
      "출처: Gemological Institute of America, GIA 4Cs Color"
    ],
    "bullets": [
      "평가 대상: D–Z 일반 색 범위의 색",
      "D 방향: 무색에 가까운 범위",
      "Z 방향: 색이 더 뚜렷해지는 범위",
      "별도 항목: 컷, 투명도, 캐럿과 형광 반응"
    ]
  },
  {
    "title": "D부터 Z까지 23개 등급과 다섯 범주",
    "paragraphs": [
      "D부터 Z까지는 모두 23개 알파벳 등급입니다. GIA는 이를 무색, 준무색, 희미한 색, 매우 옅은 색, 옅은 색의 다섯 범주로 나누어 설명합니다.",
      "범주 안에서도 각 알파벳은 서로 다른 등급입니다. 예를 들어 G와 J가 같은 준무색 범주에 속해도 같은 등급은 아니므로 감정서의 Color 항목에서 개별 알파벳을 확인해야 합니다.",
      "출처: Gemological Institute of America, Official GIA Color Scale"
    ],
    "bullets": [
      "D–F: 무색",
      "G–J: 준무색",
      "K–M: 희미한 색",
      "N–R: 매우 옅은 색",
      "S–Z: 옅은 색"
    ],
    "image": {
      "src": "/Image/guide/diamond-color-grades-section-2.webp",
      "alt": "D부터 Z까지 23개 등급과 다섯 범주 예시 이미지",
      "caption": "D부터 Z까지 23개 등급과 다섯 범주에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "감정은 통제 조명과 기준석 비교로 진행합니다",
    "paragraphs": [
      "색이 알려진 기준석과 검사할 다이아몬드를 통제된 조명 및 정해진 관찰 조건에서 비교해 컬러 등급을 판정합니다. 일반 매장 조명이나 스마트폰 사진만으로 비교하면 인접 등급의 차이를 정확히 판단하기 어려울 수 있습니다.",
      "몸체의 색은 다이아몬드를 정해진 관찰 방향에서 비교해 확인합니다. 감정 등급을 판정할 때의 조건과 실제 착용 상태에서 정면으로 보이는 인상은 서로 목적이 다르므로 구분해서 이해해야 합니다.",
      "출처: Gemological Institute of America, GIA 4Cs Color"
    ],
    "bullets": [
      "색 등급이 확인된 기준석과 비교",
      "통제된 조명과 일정한 관찰 조건 유지",
      "몸체의 색을 비교하는 방향으로 관찰",
      "인접 등급은 같은 조건의 실물 비교"
    ]
  },
  {
    "title": "같은 등급도 정면 인상이 달라질 수 있습니다",
    "paragraphs": [
      "정면에서 보이는 다이아몬드의 색은 컷 모양과 비율, 크기, 패싯 반사에 따라 느껴지는 정도가 달라질 수 있습니다. 같은 등급 후보를 비교할 때는 실제 크기와 컷 조건을 맞추는 편이 좋습니다.",
      "주변색을 반사할 수 있는 화이트·옐로·로즈 계열 금속 위에서 같은 후보를 비교해야 하며, 정면과 측면을 함께 확인하는 것이 좋습니다. 이는 감정서의 Color 등급을 바꾸는 것이 아니라 착용 인상에 영향을 줄 수 있는 조건입니다."
    ],
    "bullets": [
      "크기와 컷 모양을 비슷하게 맞춰 비교",
      "정면과 측면에서 색이 모이는 위치 확인",
      "선택할 세팅 금속 위에서 비교",
      "매장 조명과 다른 생활 조명에서도 확인"
    ],
    "image": {
      "src": "/Image/guide/diamond-color-grades-section-4.webp",
      "alt": "같은 등급도 정면 인상이 달라질 수 있습니다 예시 이미지",
      "caption": "같은 등급도 정면 인상이 달라질 수 있습니다에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "컬러 등급과 형광은 같은 항목이 아닙니다",
    "paragraphs": [
      "컬러 등급은 다이아몬드 몸체의 색을 평가한 결과입니다. 형광은 자외선에 대한 반응을 기록한 별도 특성이므로, 감정서에서는 Color와 Fluorescence를 서로 다른 항목으로 확인해야 합니다.",
      "형광이 있는 다이아몬드는 조명 조건에 따라 외관이 다르게 느껴질 수 있습니다. 따라서 감정서의 두 항목만으로 실제 착용 모습을 단정하지 말고, 후보 스톤을 여러 조명에서 확인하세요. 형광 표기 읽는 법은 [다이아몬드 형광 등급, None·Faint·Medium·Strong 뜻](/guide/diamond-fluorescence-grades)에서 이어서 확인하세요."
    ],
    "bullets": [
      "Color: D–Z 알파벳으로 기록하는 몸체 색 평가",
      "Fluorescence: 자외선 반응을 별도로 기록",
      "두 항목은 감정서에서 따로 확인",
      "실제 외관은 사용할 조명에서 비교"
    ]
  },
  {
    "title": "감정서와 실물을 비교하는 순서",
    "paragraphs": [
      "감정 기관과 보고서 번호를 먼저 확인하고, Color 항목의 알파벳도 살펴보세요. 후보를 비교할 때 컬러 차이를 보기 쉽도록 캐럿, 컷 모양과 투명도가 비슷한 스톤끼리 놓아야 합니다. 내포물과 투명도 표기는 [다이아몬드 투명도 등급, FL·IF·VVS·VS·SI·I 뜻](/guide/diamond-clarity-grades)에서 비교할 수 있습니다.",
      "가능하면 같은 조건에서 후보를 나란히 비교하세요. 그런 다음 실제 반지와 같은 금속 위에 올려 정면 외관을 봅니다. 컬러 등급과 형광은 물론 나머지 4C도 함께 확인하되, 사진만으로 인접 등급을 단정하지 않는 것이 좋습니다."
    ],
    "bullets": [
      "보고서 번호와 Color 알파벳 확인",
      "크기·컷·투명도가 비슷한 후보끼리 비교",
      "같은 조명에서 정면과 측면 관찰",
      "선택할 세팅 금속 위에서 정면 외관 확인",
      "형광과 나머지 4C를 함께 확인"
    ]
  }
]

const cautions = [
  "D–Z는 일반 색 범위입니다. Z 범위를 넘어 색이 강하거나 분홍색·파란색처럼 일반 범위 밖의 색을 보이는 다이아몬드는 팬시 컬러 다이아몬드로 별도 평가될 수 있습니다.",
  "스마트폰 화면과 매장 조명은 색을 다르게 보이게 할 수 있으므로 사진만으로 인접 컬러 등급을 판단하지 마세요.",
  "컬러 등급이 같아도 컷, 크기, 형광과 세팅 금속에 따라 정면에서 느껴지는 색감이 달라질 수 있습니다."
]

const relatedLinks = [
  {
    "to": "/guide/diamond-cut-grades",
    "label": "다이아몬드 컷 등급, Excellent·Very Good·Good 차이",
    "description": "컷의 반짝임과 등급 기준을 비교합니다."
  },
  {
    "to": "/guide/diamond-clarity-grades",
    "label": "다이아몬드 투명도 등급, FL·IF·VVS·VS·SI·I 뜻",
    "description": "내포물과 투명도 표기를 확인합니다."
  },
  {
    "to": "/guide/diamond-fluorescence-grades",
    "label": "다이아몬드 형광 등급, None·Faint·Medium·Strong 뜻",
    "description": "형광 표기와 조명에 따른 외관을 살펴봅니다."
  }
]

const updatedAt = '2026-08-15'
// guide-manager:data:start
const gmArticleTitle = '다이아몬드 컬러 등급 뜻: D·E·F부터 Z까지 23단계'
const gmArticleLead = '다이아몬드 컬러 등급은 일반 색 범위에서 색이 얼마나 적은지를 D부터 Z까지 기록하는 4C 기준입니다. D에 가까울수록 무색에 가깝고, D–F·G–J처럼 다섯 범주로 이해할 수 있습니다.'
const gmArticleCategory = '소재·보석'
const gmArticleKeyword = '다이아몬드 컬러 등급'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '다이아몬드 컬러와 감정서 비교'
const gmHeroAlt = '무색에 가까운 다이아몬드부터 옅은 색감이 보이는 다이아몬드까지 나란히 놓인 모습'
const gmSourceNote = 'D–Z 컬러 체계와 다섯 범주, 기준석 비교 및 팬시 컬러 구분은 승인된 공식 출처를 바탕으로 정리했습니다.'
const gmSources = [
  {
    "label": "Gemological Institute of America, GIA 4Cs Color",
    "url": "https://www.gia.edu/gia-about/4cs-color",
    "note": "GIA의 공식 D-to-Z 컬러 등급 설명과 판정 방법을 제공합니다."
  },
  {
    "label": "Gemological Institute of America, Official GIA Color Scale",
    "url": "https://4cs.gia.edu/en-us/blog/diamond-color-chart-official-gia-color-scale/",
    "note": "D-to-Z 23개 등급과 다섯 가지 범주를 공식적으로 설명합니다."
  },
  {
    "label": "International Organization for Standardization, ISO 24016:2020",
    "url": "https://www.iso.org/standard/79795.html",
    "note": "연마 다이아몬드의 등급 분류와 시험 방법에 관한 국제 표준을 설명합니다."
  },
  {
    "label": "Gemological Institute of America, Colored Diamond Grading FAQ",
    "url": "https://www.gia.edu/gia-faq-colored-diamond-grading-system-differ-d-to-z-diamond-grading-system",
    "note": "팬시 컬러 다이아몬드와 D-to-Z 체계의 차이를 설명합니다."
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
        { name: '다이아몬드 컬러 등급', path: pagePath },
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
