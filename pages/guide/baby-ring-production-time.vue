<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/baby-ring-production-time'
const pageTitle = '돌반지 주문제작 기간 최소 4주｜수령일 맞추는 확인 순서 | 귀족'
const pageDescription = '돌반지 주문제작은 최소 4주 이상 소요됩니다. 디자인·각인·검수와 수령 방법을 확인하고 희망 수령일에 맞춰 상담하세요.'
const ogImage = `${siteConfig.url}/Image/ring/SB0102.webp`
const publishedAt = '2026-02-14'
const faqItems = [
  {
    "question": "돌반지 주문제작 기간은 얼마나 걸리나요?",
    "answer": "귀족의 돌반지 주문제작은 최소 4주 이상 소요됩니다. 정확한 수령 가능일은 디자인, 각인, 주문 확정일을 확인한 뒤 전화 또는 카카오톡 상담으로 안내합니다."
  },
  {
    "question": "돌잔치 날짜가 정해져 있으면 무엇을 먼저 알려야 하나요?",
    "answer": "행사일과 희망 수령일, 수령 방법을 먼저 전달하세요. 이후 반드시 필요한 조건과 각인 내용을 정한 뒤 디자인 옵션을 상담하면 됩니다."
  },
  {
    "question": "급하게 필요하면 더 빠르게 받을 수 있나요?",
    "answer": "촉박한 일정의 수령 가능 여부는 디자인, 각인, 주문 확정일 등 실제 작업 조건을 확인한 뒤 안내받아야 합니다. 사전에 가능 여부를 단정하기는 어렵습니다."
  },
  {
    "question": "제작 중 디자인이나 각인을 바꿀 수 있나요?",
    "answer": "사양 변경 가능 여부는 실제 작업 단계와 선택 조건을 확인한 뒤 상담으로 안내받아야 합니다. 변경 여부에 따라 수령 가능일도 다시 확인이 필요할 수 있습니다."
  }
]

const updatedAt = '2026-11-07'
const quickAnswers = [
  "귀족의 돌반지 주문제작은 최소 4주가 필요하며, 정확한 수령 가능일은 디자인·각인·주문 확정일 확인 후 안내합니다.",
  "돌잔치나 선물 날짜가 있으면 희망 수령일을 가장 먼저 알려주세요.",
  "가능한 일정과 선택 범위는 실제 작업 조건을 확인한 뒤 안내받으세요."
]

const sections = [
  {
    "title": "주문제작은 최소 4주 이상 소요됩니다",
    "paragraphs": [
      "귀족의 모든 주문제작 제품은 최소 4주가 필요하며, 돌반지도 동일합니다. 정확한 수령 가능일은 디자인, 각인, 주문 확정일을 확인한 뒤 전화 또는 카카오톡 상담으로 안내합니다.",
      "주문제작 장신구에는 설계, 가공, 주조, 세팅, 연마처럼 여러 제작 작업이 포함될 수 있습니다. 실제 돌반지에 적용되는 작업 범위와 일정은 선택한 디자인 및 사양에 따라 상담 시 확인이 필요합니다."
    ],
    "bullets": [
      "희망 수령일을 상담 시작 시 함께 전달하세요.",
      "주문이 확정되는 시점도 수령일 안내에 영향을 줄 수 있습니다.",
      "14K·18K 등 소재 사양은 상세 상담으로 확인하세요."
    ]
  },
  {
    "title": "제작 기간이 달라지는 이유",
    "paragraphs": [
      "돌반지는 디자인과 각인 조건을 정한 뒤 제작과 마감, 검수 과정을 거쳐 수령하게 됩니다. 따라서 최소 제작 기간과 별도로 정확한 수령 가능일은 선택 조건을 모두 확인한 뒤 판단해야 합니다.",
      "각인 문구나 위치, 디자인의 형태처럼 최종 확인이 필요한 사항은 상담 전에 미리 정리해두면 수령일 안내를 받을 때 도움이 됩니다."
    ],
    "bullets": [
      "원하는 디자인 또는 참고 이미지",
      "각인 문구와 각인 위치",
      "소재 사양과 꼭 유지해야 할 조건",
      "희망 수령일과 수령 방법"
    ]
  },
  {
    "title": "상담할 때 이 순서로 말씀해주세요",
    "paragraphs": [
      "상담에서는 희망 수령일을 먼저 공유한 뒤, 반드시 유지해야 할 조건을 정하세요. 그다음 디자인과 기타 옵션을 가능한 일정 안에서 조율합니다.",
      "희망 날짜가 있더라도 수령 가능 여부를 미리 단정하기보다 디자인, 각인, 주문 확정일을 확인한 뒤 안내받는 것이 좋습니다."
    ],
    "bullets": [
      "희망 수령일을 먼저 전달하기",
      "반드시 필요한 조건과 각인 내용 정하기",
      "디자인과 기타 옵션 상담하기",
      "전화 또는 카카오톡으로 정확한 수령 가능일 확인하기"
    ]
  },
  {
    "title": "돌잔치가 정해져 있다면",
    "paragraphs": [
      "돌잔치 또는 선물 날짜가 정해졌다면 행사일, 희망 수령일, 수령 방법을 함께 전달하세요. 제작 완료 이후의 확인과 수령에 관한 사항도 상담 시 함께 확인하는 것이 좋습니다.",
      "행사일에 가까운 주문은 선택 조건과 실제 작업 단계에 따라 안내 범위가 달라질 수 있습니다. 촉박한 일정의 수령 가능 여부는 상담을 통해 확인해야 합니다."
    ],
    "bullets": [
      "행사일",
      "희망 수령일",
      "수령 방법",
      "각인 문구와 최종 확인이 필요한 조건"
    ]
  },
  {
    "title": "다른 주문제작 품목의 일정도 비교해보세요",
    "paragraphs": [
      "다른 주문제작 품목의 일정 확인 흐름은 귀걸이 주문제작 기간 가이드에서도 비교해 볼 수 있습니다. 품목별 제작 조건은 다를 수 있으므로 돌반지의 정확한 수령일은 별도로 상담해 확인하세요."
    ],
    "bullets": []
  }
]

const cautions = [
  "주문 확정 뒤 디자인이나 각인 등 사양 변경 가능 여부는 실제 작업 단계와 선택 조건을 확인한 뒤 안내받아야 합니다.",
  "돌잔치나 선물 일정이 촉박한 경우 수령 가능 여부를 보장할 수 없으므로 희망 수령일을 먼저 알리고 상담으로 확인하세요.",
  "14K·18K 등 소재 사양은 상세 상담이 필요합니다."
]

const relatedLinks = [
  {
    "to": "/guide/baby-ring-order-method",
    "label": "돌반지 주문 방법｜문의 전 예산·각인·수령일 체크리스트",
    "description": "돌반지 상담 전에 정리할 예산, 각인, 희망 수령일과 수령 방식의 확인 항목을 살펴보세요."
  },
  {
    "to": "/guide/baby-ring-engraving-cost",
    "label": "돌반지 각인 비용｜글자 수·위치·작업 방식 확인",
    "description": "돌반지 각인 문구와 위치, 주문제작 여부에 따라 확인할 내용을 정리했습니다."
  },
  {
    "to": "/guide/custom-earrings-production-time",
    "label": "귀걸이 주문제작 기간, 디자인 확정부터 한쌍 수령까지",
    "description": "다른 주문제작 품목에서 디자인 확정부터 수령까지의 일정 확인 흐름을 비교해 볼 수 있습니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '돌반지 주문제작 기간 최소 4주｜수령일 맞추는 확인 순서'
const gmArticleLead = '귀족의 돌반지 주문제작은 최소 4주 이상 소요됩니다. 정확한 수령 가능일은 디자인, 각인, 주문 확정일을 확인한 뒤 전화 또는 카카오톡 상담으로 안내합니다. 돌잔치나 선물 날짜가 있다면 희망 수령일을 먼저 알려주세요.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '돌반지 주문제작 기간'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '돌반지 주문제작 기간'
const gmHeroAlt = '아기 이름과 날짜 각인을 준비한 돌반지 주문제작 상담 이미지'
const gmSourceNote = '주문제작 장신구에 여러 제작 작업이 포함될 수 있다는 일반적인 설명은 아래의 승인 출처를 참고했습니다. 귀족 돌반지의 최소 제작 기간과 정확한 수령일 안내 방식은 사업자 제공 사실을 바탕으로 작성했습니다.'
const gmSources = [
  {
    "label": "Jewelers of America · Bench Jeweler",
    "url": "https://www.jewelers.org/career-development/careers-guide/career-pathways/bench-jeweler/",
    "note": "세공사의 제작·수리 업무 범위를 설명합니다. 귀족의 제작 기간은 매장 주문 안내를 기준으로 합니다."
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
        { name: '돌반지 주문제작 기간', path: pagePath },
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
