<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/baby-ring-half-don-one-don-selection'
const pageTitle = '대표성은 1돈, 부담을 줄인 의미 있는 선물은 반돈으로 고르세요 | 귀족'
const pageDescription = '돌반지 1돈과 반돈 중 무엇을 고를지 선물 목적과 중량 차이를 기준으로 정리했습니다. 정해진 예절보다 받는 분과 준비하는 분의 상황에 맞춰 선택해 보세요.'
const ogImage = `${siteConfig.url}/Image/guide/baby-ring-half-don-one-don-selection-hero.webp`
const publishedAt = '2026-08-17'
const updatedAt = ''
const faqItems = [
  {
    "question": "돌반지는 꼭 1돈으로 해야 하나요?",
    "answer": "아닙니다. 1돈은 대표성과 기념성을 우선할 때, 반돈은 의미를 갖추면서 부담을 줄이고 싶을 때 살펴볼 수 있습니다. 정해진 의무 예절보다 선물 목적과 상황을 기준으로 선택하세요."
  },
  {
    "question": "반돈을 선물하면 의미가 부족해 보일까요?",
    "answer": "반돈이라고 해서 의미가 부족하다고 단정할 수 없습니다. 디자인, 포장, 각인과 전달하는 마음까지 함께 고려해 선택할 수 있습니다."
  },
  {
    "question": "1돈과 반돈은 중량만 비교하면 되나요?",
    "answer": "중량은 중요한 기준이지만 디자인, 장식, 각인, 제품 구성에 따라 실제 보이는 크기와 조건이 달라질 수 있습니다. 상담할 때 실제 중량과 세부 사양을 함께 확인하세요."
  },
  {
    "question": "돌잔치 전에 무엇을 문의해야 하나요?",
    "answer": "원하는 중량, 디자인, 각인 여부, 수령 희망일, 포장 방식을 먼저 정리해 문의하는 것이 좋습니다. 제작 기간과 가능 여부는 제품별로 확인이 필요합니다."
  }
]
const quickAnswers = [
  "대표적인 기념 선물로 준비하려면 1돈을 우선 살펴볼 수 있습니다.",
  "의미는 갖추면서 부담을 줄이고 싶다면 반돈을 고려할 수 있습니다.",
  "정해진 의무 예절보다 받는 분과 준비하는 분의 상황, 예산, 디자인을 함께 확인하는 것이 좋습니다."
]
const sections = [
  {
    "title": "중량 차이부터 이해하기",
    "paragraphs": [
      "이름에서 알 수 있듯이 1돈과 반돈은 중량이 서로 다른 선택지입니다. 더 큰 중량과 존재감을 기대한다면 일반적으로 1돈을 살펴볼 수 있으며, 반돈은 상대적으로 가볍게 의미를 전하는 방향으로 선택할 수 있습니다.",
      "제품의 크기감과 실제로 보이는 인상은 돈 단위만으로 정해지지 않으며, 디자인과 장식, 표면 마감에 따라서도 달라질 수 있습니다. 따라서 상담할 때에는 돈 단위와 함께 실제 중량 및 제품 구성을 확인하시면 됩니다."
    ],
    "bullets": [
      "중량만으로 실제 크기와 착용감을 단정하기 어렵습니다.",
      "제품별 중량과 세부 구성은 상담 시 확인해야 합니다."
    ]
  },
  {
    "title": "대표적인 기념 선물이라면 1돈",
    "paragraphs": [
      "가족이나 가까운 분에게 돌잔치의 대표적인 기념 선물로 준비할 경우에는 1돈을 먼저 고려할 수 있습니다. 이때에는 더 큰 중량을 선택해 기념성과 존재감을 우선하는 방향으로 살펴보게 됩니다.",
      "그렇다고 1돈이 모든 상황에 맞는 정답이라고 보기는 어렵습니다. 선물을 받는 가족의 선호를 먼저 살피고 준비하는 분의 부담도 함께 고려하면서, 디자인과 각인 여부를 조율하는 것이 좋습니다."
    ],
    "bullets": [
      "기념성과 대표성을 우선할 때 살펴볼 선택입니다.",
      "중량 외에 디자인, 각인, 포장 여부를 함께 상담하세요."
    ],
    "image": {
      "src": "/Image/guide/baby-ring-half-don-one-don-selection-section-2.webp",
      "alt": "돌잔치 선물로 준비한 대표적인 금반지의 정면 모습",
      "caption": "대표적인 기념 선물은 중량과 디자인의 균형을 함께 살핍니다."
    }
  },
  {
    "title": "의미는 갖추고 부담을 줄인다면 반돈",
    "paragraphs": [
      "준비하는 분의 부담은 줄이면서 선물의 의미를 전하고 싶을 때에는 반돈을 고려할 수 있습니다. 또한 가까운 관계에서만이 아니라 여러 가족 구성원이 함께 선물을 준비하는 상황에서도 비교 기준으로 살펴볼 수 있습니다.",
      "반돈을 선택해도 디자인과 포장, 전달 방식에 따라 정성스러운 선물로 준비할 수 있습니다. 다만 제품마다 실제 중량과 세부 사양이 다를 수 있으므로, 주문하기 전에 확인이 필요합니다."
    ],
    "bullets": [
      "부담을 줄인 의미 있는 선물을 원할 때 살펴볼 선택입니다.",
      "반돈이라는 중량만으로 제품의 크기나 가격을 추정하지 마세요."
    ]
  },
  {
    "title": "선택 전에 확인할 상담 항목",
    "paragraphs": [
      "1돈과 반돈을 정한 다음에는 원하는 디자인과 각인 여부를 비롯해 선물 전달일과 포장 방식을 함께 정리하면 상담이 수월합니다. 돌잔치 날짜가 정해진 경우에는 제작과 수령 가능 여부도 미리 문의해야 합니다.",
      "디자인에 따라 제품별 중량과 금속 구성, 각인 가능 여부와 비용, 주문제작 조건이 달라질 수 있습니다. 최종 선택을 할 때에는 상담 시 확인된 제품 정보와 조건을 기준으로 정하는 것이 필요합니다."
    ],
    "bullets": [
      "원하는 중량 단위와 디자인",
      "각인 문구와 각인 가능 여부",
      "수령 희망일과 포장 방식",
      "제품별 중량과 주문 조건"
    ],
    "image": {
      "src": "/Image/guide/baby-ring-half-don-one-don-selection-section-4.webp",
      "alt": "선택 전에 확인할 상담 항목 예시 이미지",
      "caption": "선택 전에 확인할 상담 항목에서 확인할 부분을 보여주는 이미지입니다."
    }
  }
]
const cautions = [
  "1돈과 반돈은 선물 선택을 위한 기준일 뿐, 돌잔치에 정해진 의무 예절이나 공식 기준을 뜻하지 않습니다.",
  "가격, 제작 기간, 재고, 각인 가능 여부와 세부 중량은 제품과 상담 시점에 따라 달라질 수 있으므로 확정 전에 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/gold-one-don-gram",
    "label": "금 1돈 몇 g? 중량 환산과 확인 기준",
    "description": "금 1돈을 확인할 때 중량과 순도, 공임과 구성까지 함께 살펴보는 기준을 정리했습니다."
  },
  {
    "to": "/guide/baby-ring-order-method",
    "label": "돌반지 주문 방법과 문의 전 체크리스트",
    "description": "돌반지 주문 전에 예산 범위, 각인 문구, 수령 희망일과 포장을 확인하는 방법을 안내합니다."
  },
  {
    "to": "/guide/baby-ring-production-time",
    "label": "돌반지 주문제작 기간과 일정 확인 방법",
    "description": "돌잔치 일정에 맞춰 돌반지를 준비할 때 디자인과 각인에 따른 제작 조건을 문의하는 방법을 정리했습니다."
  },
  {
    "to": "/guide/baby-ring-price",
    "label": "돌반지 가격 문의 전에 확인할 기준",
    "description": "돌반지 상담 전에 순도, 중량과 각인 등 가격에 영향을 줄 수 있는 항목을 확인하는 방법을 안내합니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '대표성은 1돈, 부담을 줄인 의미 있는 선물은 반돈으로 고르세요'
const gmArticleLead = '돌잔치에서 금반지는 전통적으로 자주 선택되는 선물 가운데 하나였습니다. 1돈과 반돈은 중량이 다르므로, 대표적인 기념 선물로 준비할지 부담을 줄인 의미 있는 선물로 준비할지 먼저 정하면 선택하기가 쉬워집니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '돌반지 1돈 반돈 선택'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '돌반지 1돈과 반돈 중 선물 목적에 맞는 선택 상담'
const gmHeroAlt = '돌잔치 선물용 금반지 두 개를 나란히 비교한 모습'
const gmSourceNote = '돌잔치와 금반지 선물의 문화적 맥락은 국립민속박물관 공식 자료를 참고했습니다. 1돈과 반돈의 선택 기준은 승인된 근거와 선물 목적에 따른 실용적 판단을 바탕으로 정리했으며, 제품별 조건은 상담 시 확인이 필요합니다.'
const gmSources = [
  {
    "label": "국립민속박물관 민속대백과사전 자료",
    "url": "https://folkency.nfm.go.kr/api/file/download/dictionary/422",
    "note": "돌잔치 선물로 금반지가 일반적이었다는 전통 관련 설명을 제공합니다."
  },
  {
    "label": "국립민속박물관 어린이박물관 돌잔치",
    "url": "https://www.nfm.go.kr/kids/user/content.do?pageId=PAGE_000000000000052",
    "note": "돌잔치와 돌잡이의 문화적 맥락을 설명하는 국립민속박물관 공식 자료입니다."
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
