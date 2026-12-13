<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/custom-ring-consultation-checklist'
const pageTitle = '일반 반지 주문제작 상담 체크리스트 | 귀족'
const pageDescription = '일반 반지를 주문제작할 때 상담 전에 정할 내용과 주문 확정 전에 문서로 확인할 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/custom-ring-consultation-checklist-hero.webp`
const publishedAt = '2026-08-18'
const updatedAt = ''
const faqItems = [
  {
    "question": "반지 사이즈는 종이나 끈으로 재도 되나요?",
    "answer": "간이 측정은 참고용으로만 보고, 손가락용 사이즈 게이지나 표준화된 측정 방법을 사용하는지 확인하는 편이 좋습니다. 반지 폭과 보석 돌출부도 착용감에 영향을 줄 수 있습니다."
  },
  {
    "question": "상담 때 금속에 관해 무엇을 물어봐야 하나요?",
    "answer": "금속 종류, 귀금속 함량, 합금 또는 도금 여부, 각인이나 표시 방법을 확인하세요. 플래티넘이라면 함량과 합금에 사용된 금속 및 제품 특성도 함께 물어보는 것이 좋습니다."
  },
  {
    "question": "보석을 넣은 반지는 어떤 정보를 확인해야 하나요?",
    "answer": "보석의 종류, 천연·합성·모조 여부, 중량 단위, 적용되는 색상·투명도·컷 정보, 처리나 향상 여부와 관리 조건을 확인하세요."
  },
  {
    "question": "주문 확정 전에 반드시 문서로 받아야 하는 내용은 무엇인가요?",
    "answer": "최종 도면이나 이미지, 사이즈, 금속과 보석 사양, 각인 문구, 제공 서류, 검수 기준을 확인하세요. 변경·취소·교환·보증·관리 조건도 사업자에게 문서로 확인하는 것이 좋습니다."
  }
]
const quickAnswers = [
  "착용할 손가락, 반지 폭과 형태, 평소 착용 목적을 먼저 정하고 사이즈 측정 방법을 확인하세요.",
  "금속의 종류와 함량, 합금 또는 도금 여부, 보석의 종류와 처리 여부를 상담 기록에 남기세요.",
  "주문 확정 전 최종 도면, 사양, 각인, 서류, 검수 기준과 변경·취소·교환·관리 조건을 문서로 확인하세요."
]
const sections = [
  {
    "title": "상담 전에 정할 기본 조건",
    "paragraphs": [
      "착용할 손가락과 사용 시기를 먼저 정리합니다. 매일 착용할지 특별한 날에 사용할지 구분한 뒤, 원하는 반지 폭과 전체 형태도 적어 두는 것이 좋습니다. 사진이나 손그림을 준비해 두면 원하는 분위기와 피하고 싶은 요소를 설명하기 쉽습니다.",
      "사이즈를 확인할 때는 종이나 끈으로만 측정하기보다 손가락용 사이즈 게이지나 표준화된 측정 방법을 사용하는지 살펴보는 편이 좋습니다. 반지 폭과 보석의 돌출 정도에 따라 착용감이 달라질 수 있으며, 적합한 측정 방법도 달라질 수 있습니다."
    ],
    "bullets": [
      "착용 손가락과 왼손·오른손 구분",
      "원하는 폭, 두께, 표면 마감과 모서리 형태",
      "평소 착용 여부와 작업·운동·물 사용 습관",
      "사이즈 측정 도구, 측정 시점과 적용 기준",
      "손가락 마디 통과감과 안쪽 돌출부에 대한 선호"
    ]
  },
  {
    "title": "금속과 보석 사양 확인",
    "paragraphs": [
      "금속은 종류만 확인하지 말고 합금 또는 도금 여부와 귀금속 함량도 함께 살펴봐야 합니다. 각인이나 표시 방법도 확인한 뒤 상담 기록에 남기는 것이 좋습니다. 플래티넘을 선택하는 경우에는 함량뿐 아니라 합금에 사용된 금속과 제품 특성에 관한 설명도 요청하는 것이 좋습니다.",
      "보석을 넣는 경우에는 먼저 보석의 정확한 종류를 확인하고, 천연·합성·모조 여부도 구분해야 합니다. 적용되는 경우에는 중량 단위와 색상, 투명도, 컷 등 품질 정보도 함께 기록합니다. 다이아몬드의 중량 단위인 캐럿과 금의 함량을 나타내는 캐럿은 서로 다른 개념입니다.",
      "보석에 처리나 향상이 적용되었는지 먼저 확인하세요. 그 처리가 영구적인지, 특별한 관리가 필요한지, 가치에 중대한 영향을 줄 수 있는지도 함께 확인하세요."
    ],
    "bullets": [
      "금속 종류, 함량과 합금 또는 도금 여부",
      "금속 각인이나 표시 방법",
      "보석의 종류와 천연·합성·모조 여부",
      "보석 중량 단위와 적용되는 품질 정보",
      "처리·향상 여부와 관리 조건",
      "보석 고정 방식과 손가락 안쪽 돌출부"
    ],
    "image": {
      "src": "/Image/guide/custom-ring-consultation-checklist-section-2.webp",
      "alt": "금속 견본과 보석 사양을 확인하는 주문제작 상담 장면",
      "caption": "금속과 보석의 구분 및 관리 조건을 상담 기록에 남기세요."
    }
  },
  {
    "title": "주문 확정 전 문서 확인",
    "paragraphs": [
      "최종 주문 전에는 말로 합의한 내용을 도면이나 이미지와 함께 확인하세요. 상담 내용과 비교해 반지 사이즈, 금속과 보석 사양, 각인 문구, 포함되는 서류와 검수 기준이 일치하는지 확인하는 것이 좋습니다.",
      "사업자와 주문 내용에 따라 변경·취소·교환·보증·관리 조건은 달라질 수 있습니다. 따라서 일반적인 기간이나 가능 여부를 임의로 판단하지 말고 문서로 확인하세요. 수령 뒤 확인할 외관, 사이즈, 각인과 보석 고정 상태의 기준도 미리 물어보세요."
    ],
    "bullets": [
      "최종 도면 또는 제작 이미지",
      "반지 사이즈와 폭·두께",
      "금속 종류와 함량, 보석 세부 사양",
      "각인 문구와 위치",
      "제공되는 서류와 표시 내용",
      "수령 시 검수 기준",
      "변경·취소·교환·보증·관리 조건"
    ]
  }
]
const cautions = [
  "사이즈는 손가락 붓기, 측정 시간, 반지 폭과 구조에 따라 착용감이 달라질 수 있으므로 한 번의 간이 측정만으로 확정하지 마세요.",
  "금속 함량, 보석의 천연·합성·모조 구분, 처리 여부와 관리 조건은 제품별로 다를 수 있으므로 상담 기록과 제공 서류의 표현을 서로 비교하세요.",
  "제작 가능 여부, 변경·취소·교환·수리와 보증 조건은 주문 내용과 사업자 정책에 따라 달라질 수 있어 상담 전에 확인이 필요합니다."
]
const relatedLinks = [
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준",
    "description": "손가락 붓기, 측정 시간, 반지 폭과 마디 통과감을 고려해 사이즈를 확인하는 방법을 정리했습니다."
  },
  {
    "to": "/guide/ring-metal-allergy-guide",
    "label": "반지 금속 알레르기, 소재별로 덜 생기는 기준",
    "description": "반지 금속을 고를 때 합금과 피부 반응에 관해 상담할 항목을 확인할 수 있습니다."
  },
  {
    "to": "/guide/jongno-custom-couple-ring-order",
    "label": "종로 커플링 주문제작, 상담부터 수령까지 확인할 것",
    "description": "커플링 주문 전 소재, 폭, 두께, 사이즈, 각인과 제작 확인서를 정하는 순서를 정리했습니다."
  },
  {
    "to": "/guide/platinum-ring-drawbacks-wear-guide",
    "label": "백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다",
    "description": "플래티넘 반지를 상담할 때 생활 착용과 마감 변화에 관해 확인할 내용을 정리했습니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '일반 반지 주문제작 상담 체크리스트'
const gmArticleLead = '반지 주문제작 상담에서는 디자인만 선택하지 않습니다. 착용할 손가락과 사이즈를 먼저 확인하고, 반지 폭과 형태, 금속과 보석의 세부 사양도 살펴봐야 합니다. 각인과 관리 조건까지 기록해 두면 완성품을 비교하고 검수하기 수월합니다. 아래 항목은 상담 기록이나 계약서에 남기는 것이 좋습니다.'
const gmArticleCategory = '주문'
const gmArticleKeyword = '일반 반지 주문제작 상담 체크리스트'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '일반 반지 주문제작 상담 및 주문 확정 전 확인'
const gmHeroAlt = '일반 반지 주문제작 상담을 위해 디자인과 소재를 확인하는 모습'
const gmSourceNote = '사이즈 측정, 금속과 보석의 표시, 처리 및 관리 조건에 관한 공식 안내를 바탕으로 작성했습니다. 실제 제작 가능 여부와 주문 조건은 상담 대상 제품과 사업자 정책에 따라 달라질 수 있습니다.'
const gmSources = [
  {
    "label": "Federal Trade Commission Jewelry Guides",
    "url": "https://www.ftc.gov/news-events/topics/tools-consumers/jewelry-guides",
    "note": "귀금속·다이아몬드·보석·진주 제품의 종류, 품질, 함량, 처리와 관리 조건을 정확히 표시하도록 안내하는 공식 자료입니다."
  },
  {
    "label": "Federal Trade Commission Consumer Advice: Buying Gemstones, Diamonds, and Pearls",
    "url": "https://consumer.ftc.gov/articles/buying-gemstones-diamonds-and-pearls",
    "note": "보석의 중량 단위와 처리 및 관리 조건의 고지에 관한 소비자용 공식 안내입니다."
  },
  {
    "label": "Federal Trade Commission: Advertising Platinum Jewelry",
    "url": "https://www.ftc.gov/business-guidance/resources/advertising-platinum-jewelry",
    "note": "플래티넘 함량과 합금에 사용된 금속, 제품 특성에 관해 확인할 정보의 중요성을 안내합니다."
  },
  {
    "label": "International Organization for Standardization: ISO 8653:2016",
    "url": "https://www.iso.org/standard/65408.html",
    "note": "반지 사이즈의 측정 및 표시 방법을 규정한 국제표준의 공식 페이지입니다."
  },
  {
    "label": "Gemological Institute of America: Accurate Determination of Finger and Ring Sizes",
    "url": "https://my.gia.edu/quality-assurance-benchmark/accurate-determination-finger-ring-size",
    "note": "손가락과 반지 사이즈 측정, 반지 폭과 보석 돌출부를 고려한 측정상의 주의점을 설명하는 공식 자료입니다."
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
