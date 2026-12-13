<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/wedding-ring-vs-couple-ring-choice'
const pageTitle = '예물반지와 커플링 차이, 결혼 준비 구매 순서 정하기 | 귀족'
const pageDescription = '예물반지와 커플링은 정해진 국제 분류라기보다 결혼 준비 목적과 착용 관계를 설명하는 관습적 표현에 가깝습니다. 두 반지의 역할을 나누고, 결혼식과 혼인 후 착용 계획에 맞춰 구매 순서를 정하는 기준을 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/wedding-ring-vs-couple-ring-choice-hero.webp`
const publishedAt = '2026-08-26'
const updatedAt = ''
const faqItems = [
  {
    "question": "예물반지와 커플링은 반드시 따로 구매해야 하나요?",
    "answer": "아닙니다. 두 사람이 함께 착용할 반지를 결혼반지로 정할 수도 있고, 별도의 커플링을 추가할 수도 있습니다. 결혼식과 혼인 후 착용 목적을 기준으로 결정하세요."
  },
  {
    "question": "커플링을 먼저 사는 것이 좋은가요?",
    "answer": "정해진 순서는 없습니다. 결혼식과 혼인 후에 필요한 반지의 역할을 먼저 정한 뒤 커플링의 추가 필요성을 판단하는 방식이 무난합니다."
  },
  {
    "question": "예물반지는 한 사람만 다른 디자인으로 골라도 되나요?",
    "answer": "가능합니다. 두 사람이 같은 디자인을 선택할 수도 있지만, 손가락 형태와 취향, 착용감에 따라 서로 다른 디자인을 고를 수도 있습니다."
  },
  {
    "question": "반지 이름보다 무엇을 확인해야 하나요?",
    "answer": "금속 종류와 품위, 보석의 종류와 처리 여부, 중량, 각인, 보증 및 수리 조건을 제품 표시와 계약서에서 확인하는 것이 중요합니다."
  }
]
const quickAnswers = [
  "예물반지와 커플링은 국가나 국제 기관이 정한 엄격한 제품 분류가 아니라 결혼 준비 목적과 착용 관계를 설명하는 표현입니다.",
  "결혼식과 혼인 후 착용할 반지를 먼저 정하고, 두 사람이 함께 맞추는 커플링이 추가로 필요한지 판단하는 순서가 무난합니다.",
  "반지 이름보다 금속 종류와 품위, 보석과 처리 여부, 중량, 보증 및 수리 조건을 계약서와 제품 표시에서 확인해야 합니다."
]
const sections = [
  {
    "title": "예물반지와 커플링은 무엇이 다른가",
    "paragraphs": [
      "예물반지는 결혼을 준비하는 과정에서 주고받는 반지나 결혼식과 혼인 후 착용할 반지를 넓게 가리킬 때 사용됩니다. 반면 커플링은 두 사람이 같은 시기에 함께 착용할 수 있도록 맞추는 반지를 뜻하는 경우가 많습니다.",
      "두 표현의 경계가 모든 판매처에서 똑같이 정해져 있는 것은 아닙니다. 상담 목적과 구성에 따라 같은 제품이 예물반지 또는 커플링으로 소개될 수 있으므로, 이름만 보고 제품의 소재나 품질을 판단해서는 안 됩니다."
    ],
    "bullets": [
      "예물반지: 결혼 준비와 혼인 후 착용이라는 목적을 중심으로 이해할 수 있습니다.",
      "커플링: 두 사람이 함께 고르고 맞춰 착용하는 관계를 중심으로 이해할 수 있습니다.",
      "두 사람이 같은 디자인을 선택할 수도 있고, 서로 다른 반지를 고를 수도 있습니다."
    ]
  },
  {
    "title": "결혼 준비에서 반지의 역할 나누기",
    "paragraphs": [
      "결혼과 관련한 반지는 역할이 한 가지로만 정해지지 않습니다. Gemological Institute of America는 약혼반지를 청혼을 나타내는 반지로 설명하며, 결혼반지는 혼인에 대한 약속을 나타내는 반지로 설명합니다.",
      "두 반지를 반드시 함께 착용해야 하는 것은 아니며, 개인의 취향과 편안함에 따라 착용 방식은 달라질 수 있습니다. 이에 따라 결혼식용 반지와 평소 함께 착용할 반지를 같은 제품으로 할지 별도로 마련할지는 먼저 대화하는 것이 좋습니다."
    ],
    "bullets": [
      "청혼 단계의 반지가 필요한지 확인합니다.",
      "결혼식 당일과 혼인 후에 착용할 반지를 구분해 생각합니다.",
      "두 사람이 같은 디자인과 소재를 원하는지, 각자 다른 선택을 원하는지 정합니다.",
      "반지를 매일 착용할지 특별한 날에만 착용할지 생활 방식과 함께 검토합니다."
    ],
    "image": {
      "src": "/Image/guide/wedding-ring-vs-couple-ring-choice-section-2.webp",
      "alt": "결혼식용 반지와 일상 착용용 반지를 나누어 살펴보는 상담 장면",
      "caption": "반지의 역할과 착용 빈도를 먼저 정하면 선택 기준이 선명해집니다."
    }
  },
  {
    "title": "구매 순서를 정하는 실용적인 방법",
    "paragraphs": [
      "먼저 결혼식과 혼인 후 착용에 필요한 반지를 정하는 것이 좋습니다. 그다음 커플링을 별도로 추가할 이유가 있는지 판단하면 되며, 커플링을 반드시 먼저 사야 하는 규칙은 없습니다.",
      "약혼 단계에서 반지가 필요하다면 제안 시점과 착용 계획부터 살펴보는 것이 좋습니다. 결혼반지는 두 사람이 함께 선택하는 만큼, 결혼식 일정과 두 사람의 취향을 반영해 상담할 수 있습니다."
    ],
    "bullets": [
      "결혼식에 사용할 반지의 역할과 착용 시점을 먼저 정합니다.",
      "두 사람이 함께 고르는 반지가 필요한지 합의합니다.",
      "예산을 제품 이름별로 나누기보다 소재, 보석, 중량, 제작 조건별로 비교합니다.",
      "상담 전에 원하는 디자인, 손가락 치수 확인 방식, 착용 빈도를 정리합니다.",
      "결정 전 계약서에 제품 표시와 보증 및 수리 조건을 기록합니다."
    ]
  },
  {
    "title": "상담과 계약에서 확인할 항목",
    "links": [{"to": "/guide/eternity-ring-half-full-selection", "label": "결혼반지의 하프·풀 이터니티 배열과 호수 변경 조건"}],
    "paragraphs": [
      "실제 제품 표시와 계약 내용을 확인할 때는 반지 명칭만 기준으로 삼지 않는 것이 중요합니다. Federal Trade Commission은 귀금속의 소재와 품질, 내구성, 서비스 가능 여부 등에 관한 표시가 정확해야 한다고 안내합니다.",
      "상담에서 들은 내용은 계약서에 적힌 내용과 대조해 같은지 확인해야 합니다. 보증이나 수리 조건의 경우에는 판매처가 구체적으로 안내한 내용을 기준으로 확인해야 합니다."
    ],
    "bullets": [
      "금속 종류와 품위를 확인합니다.",
      "보석의 종류와 처리 여부가 표시되어 있는지 봅니다.",
      "제품 중량과 각인 내용을 기록합니다.",
      "보증 범위와 수리 가능 여부, 조건을 확인합니다.",
      "제작 또는 수령과 관련한 일정은 상담 시점의 안내를 계약서에서 다시 확인합니다."
    ],
    "image": {
      "src": "/Image/guide/wedding-ring-vs-couple-ring-choice-section-4.webp",
      "alt": "상담과 계약에서 확인할 항목 예시 이미지",
      "caption": "상담과 계약에서 확인할 항목에서 확인할 부분을 보여주는 이미지입니다."
    }
  }
]
const cautions = [
  "예물반지와 커플링이라는 명칭만으로 금속 품위, 보석 상태, 내구성 또는 가격을 판단하지 마세요.",
  "제품의 재고, 제작 기간, 수리 가능 여부와 비용은 판매처와 제품 상태에 따라 달라질 수 있으므로 상담 및 계약서에서 확인해야 합니다.",
  "보석의 처리 여부나 품질 관련 설명은 구두 안내만으로 결정하지 말고 제품 표시와 관련 서류를 함께 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/wedding-paemul-yesul-difference",
    "label": "결혼 패물과 예물의 차이, 준비 범위는 이렇게 정리하세요",
    "description": "결혼 예물과 패물의 의미와 준비 범위를 정리한 안내입니다."
  },
  {
    "to": "/guide/platinum-vs-white-gold-difference",
    "label": "백금·화이트골드 차이: 가격·무게·변색·예물 선택",
    "description": "예물반지 소재를 고를 때 살펴볼 백금과 화이트골드의 차이를 설명합니다."
  },
  {
    "to": "/guide/wedding-band-matte-gloss",
    "label": "웨딩밴드 무광 유광 차이, 종로 결혼반지 선택 기준",
    "description": "웨딩밴드의 표면 질감과 착용 및 관리 기준을 비교합니다."
  },
  {
    "to": "/guide/gemstone-grading-vs-identification-report",
    "label": "보석 감정서·감별서 차이, 다이아·유색보석 보고서 읽는 법",
    "description": "반지에 사용된 보석 관련 서류의 범위와 확인 방법을 안내합니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '예물반지와 커플링 차이, 결혼 준비 구매 순서 정하기'
const gmArticleLead = '예물반지와 커플링 중 무엇을 먼저 사야 하는지 정해진 규칙은 없습니다. 먼저 결혼식과 혼인 후 착용할 반지의 목적을 정하고, 두 사람이 함께 맞추는 반지가 추가로 필요한지 판단하는 순서가 실용적입니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '예물반지 커플링 차이'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '예물반지와 커플링의 역할 및 구매 순서 상담'
const gmHeroAlt = '결혼 준비를 위해 예물반지와 커플링을 비교하는 두 사람의 손과 상담 테이블'
const gmSourceNote = '반지 명칭의 일반적 의미와 구매 확인 항목은 아래 자료를 바탕으로 정리했습니다. 예물반지와 커플링의 구분 및 구매 순서에 관한 내용은 고정된 표준이 아닌 실무적 선택 기준으로 제시합니다.'
const gmSources = [
  {
    "label": "Gemological Institute of America, How to Wear Your Engagement Ring and Wedding Band",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-wear-engagement-ring-wedding-band/",
    "note": "약혼반지와 결혼반지의 상징적 역할, 두 반지를 함께 착용할지 여부가 개인 선택이라는 점을 설명합니다."
  },
  {
    "label": "GIA · 청혼과 반지 준비",
    "url": "https://4cs.gia.edu/en-us/blog/holiday-buying-guide-five-tips-plan-perfect-engagement-proposal/",
    "note": "청혼을 준비할 때 고려할 시점과 반지를 고르는 과정의 예시입니다."
  },
  {
    "label": "Federal Trade Commission, Jewelry Guides",
    "url": "https://www.ftc.gov/news-events/topics/tools-consumers/jewelry-guides",
    "note": "귀금속과 보석 제품의 소재, 품질, 내구성, 서비스 가능 여부 등의 표시를 확인하는 소비자 기준을 제공합니다."
  },
  {
    "label": "National Institute of Korean Language, Standard Korean Language Dictionary",
    "url": "https://stdict.korean.go.kr/",
    "note": "예물과 같은 일반어의 사전적 의미를 확인할 수 있는 국가 언어기관의 공식 사전입니다. 예물반지와 커플링의 결혼 준비상 구분을 표준화한 자료는 아닙니다."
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
        { name: gmArticleTitle, path: pagePath },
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
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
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
