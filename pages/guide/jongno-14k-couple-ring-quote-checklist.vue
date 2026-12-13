<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/jongno-14k-couple-ring-quote-checklist'
const pageTitle = '종로 14K 커플링 견적은 중량·디자인·공임을 나눠 비교하세요 | 귀족'
const pageDescription = '종로에서 14K 커플링 견적을 비교할 때 금속 중량, 디자인 사양, 공임, 보석과 장식 비용, 세금과 기타 조건을 같은 기준으로 확인하는 방법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/jongno-14k-couple-ring-quote-checklist-hero.webp`
const publishedAt = '2026-08-27'
const updatedAt = ''
const faqItems = [
  {
    "question": "14K 커플링은 14K 표기만 같으면 가격도 비슷한가요?",
    "answer": "아닙니다. 14K는 금의 함량 기준을 나타내지만, 실제 금속 중량과 반지의 폭과 두께, 표면 마감, 각인, 보석 포함 여부, 공임이 다르면 최종 금액도 달라질 수 있습니다."
  },
  {
    "question": "견적을 받을 때 가장 먼저 물어볼 항목은 무엇인가요?",
    "answer": "각 반지의 14K 순도와 중량, 두 반지의 합산 중량, 금속값과 공임의 구분, 보석과 장식 비용, 세금과 기타 비용을 먼저 확인하는 것이 좋습니다."
  },
  {
    "question": "디자인이 다른 커플링도 비교할 수 있나요?",
    "answer": "비교할 수 있지만 폭, 두께, 모서리 형태, 표면 마감, 각인, 보석과 장식 조건을 가능한 한 같은 기준으로 정리해야 합니다. 조건이 다르면 총액만으로 어느 쪽이 저렴한지 판단하기 어렵습니다."
  },
  {
    "question": "주문서에는 어떤 내용을 적어야 하나요?",
    "answer": "순도, 각 반지 중량, 제작 사양, 공임 산정 방식, 포함과 제외 비용, 수령 조건, 환불과 교환, 사이즈 조정과 수리 조건을 확인해 적는 것이 좋습니다. 확정되지 않은 내용은 상담 시점에 다시 확인하세요."
  }
]
const quickAnswers = [
  "14K는 전체 금속 가운데 금이 차지하는 비율이 약 58.3퍼센트이므로, 표기만 보지 말고 각 반지의 실제 금속 중량을 함께 확인하세요.",
  "견적을 비교할 때는 폭, 두께, 표면 마감, 각인, 보석과 장식 포함 여부를 같게 맞춘 뒤 금속값과 공임을 나눠 기록하세요.",
  "주문 전에는 순도, 각 반지 중량, 공임 산정 방식, 포함 비용, 교환과 수리 조건을 견적서나 주문서에 남겨 달라고 요청하세요."
]
const sections = [
  {
    "title": "14K 표기와 중량을 먼저 맞추기",
    "paragraphs": [
      "14K는 스물네 부분 중 금 열네 부분을 의미하며, 중량 기준 금 함량은 약 58.3퍼센트입니다. 두 견적의 14K 표기가 같아도 반지에 사용된 금속 중량이 서로 다르면 금속값을 단순히 비교하기 어렵습니다.",
      "각 반지의 중량과 두 반지의 합산 중량은 따로 적어 달라고 요청하는 것이 좋습니다. 또한 주문 전에 해당 중량이 예상치인지, 완성 후 확정되는지 확인하는 편이 좋습니다."
    ],
    "bullets": [
      "14K 순도 표기",
      "왼쪽과 오른쪽 반지의 개별 중량",
      "두 반지의 총 금속 중량",
      "중량 측정 시점과 확정 방식"
    ]
  },
  {
    "title": "디자인 사양을 같은 조건으로 비교하기",
    "paragraphs": [
      "디자인이 서로 다를 때에는 총액만으로 가격 차이를 해석하기 어렵습니다. 반지의 폭과 두께부터 안쪽과 바깥쪽 형태, 모서리 형태, 표면 마감, 각인, 보석이나 장식의 포함 여부까지 같은 기준으로 맞춰 비교해 보세요.",
      "같은 이름으로 불리는 디자인도 실제 제작 사양은 다를 수 있습니다. 따라서 상담할 때 사진만 비교하기보다 치수와 마감 방법을 함께 확인하고, 각인 위치와 글자 수까지 기록하는 것이 좋습니다."
    ],
    "bullets": [
      "반지의 폭과 두께",
      "유광 또는 무광 등 표면 마감",
      "모서리 형태와 안쪽 형태",
      "각인 위치와 문구 조건",
      "보석과 장식의 종류 및 포함 여부"
    ],
    "image": {
      "src": "/Image/guide/jongno-14k-couple-ring-quote-checklist-section-2.webp",
      "alt": "폭과 두께와 표면 마감이 다른 커플링 디자인을 비교하는 모습",
      "caption": "디자인 차이는 금속 사용량과 제작 작업의 차이로 이어질 수 있습니다."
    }
  },
  {
    "title": "금속값과 공임을 분리해 보기",
    "paragraphs": [
      "견적서에는 금속값과 공임을 별도 항목으로 적어 달라고 요청하세요. 먼저 금속 중량과 순도를 같은 기준으로 맞춰 금속값을 비교한 뒤, 디자인 제작과 마감에 드는 공임을 비교하면 총액의 차이를 더 구체적으로 볼 수 있습니다.",
      "보석과 장식 비용, 세금, 별도 작업비처럼 추가되는 항목도 빠짐없이 확인하세요. 상담할 때는 공임이 개당인지 두 반지 합산인지 물어보고, 정액인지 사양에 따라 달라지는지도 함께 확인하는 것이 좋습니다."
    ],
    "bullets": [
      "금속값",
      "공임과 공임 산정 단위",
      "보석과 장식 비용",
      "세금과 기타 필수 비용",
      "최종 결제액"
    ]
  },
  {
    "title": "견적 비교표를 만들어 상담하기",
    "paragraphs": [
      "여러 곳의 견적을 비교할 때는 매장이나 모델 이름보다 확인한 조건을 같은 순서로 적는 것이 중요합니다. 총액이 낮은 이유가 중량 차이인지, 디자인 차이인지, 공임 차이인지 구분하기 쉽도록 아래 항목을 한 줄씩 기록하면 됩니다.",
      "실제로 받은 견적서와 상담 내용을 기준으로 비교하세요. 특정 매장의 가격이나 종로의 모든 거래 방식이 같다고 전제하지 않는 것이 좋습니다."
    ],
    "bullets": [
      "매장 또는 모델",
      "14K 표기",
      "각 반지 중량과 총 금속 중량",
      "디자인 사양",
      "공임",
      "보석과 장식 비용",
      "세금과 기타 비용",
      "최종 결제액과 문서에 적힌 조건"
    ],
    "image": {
      "src": "/Image/guide/jongno-14k-couple-ring-quote-checklist-section-4.webp",
      "alt": "견적 비교표를 만들어 상담하기 예시 이미지",
      "caption": "견적 비교표를 만들어 상담하기에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "주문 전에 문서로 남길 내용",
    "paragraphs": [
      "최종 주문 전에는 적용되는 순도, 각 반지의 예상 또는 확정 중량, 공임 산정 방식, 포함과 제외 작업을 주문서나 견적서에 적어 달라고 요청하세요. 구매 결정에 영향을 준 조건은 상담 중 들은 내용 가운데서도 문서에 남기는 편이 안전합니다.",
      "환불과 교환, 사이즈 조정, 각인 변경, 수리 가능 여부와 비용은 제품과 매장 조건에 따라 달라질 수 있습니다. 확정된 조건이 없다면 가능하다고 단정하지 말고 상담 시점에 확인하세요."
    ],
    "bullets": [
      "순도와 중량",
      "제작 사양과 완성 기준",
      "공임과 추가 비용",
      "수령과 확인 절차",
      "환불·교환·사이즈 조정 조건",
      "수리 가능 여부와 비용"
    ]
  }
]
const cautions = [
  "14K라는 표기만으로 두 커플링의 가격이 같아지지는 않습니다. 금속 중량과 디자인 사양이 다르면 금속값과 공임이 달라질 수 있습니다.",
  "제작 기간, 재고, 수리 가능 여부, 교환과 환불 조건은 사업자와 제품 상태에 따라 달라질 수 있으므로 견적 상담 때 확인하고 문서로 남기세요.",
  "금 시세나 최종 결제액은 확인하는 시점과 주문 조건에 따라 달라질 수 있어 특정 금액을 미리 단정하기 어렵습니다."
]
const relatedLinks = [
  {
    "to": "/guide/couple-ring-14k-18k-price-difference",
    "label": "14K·18K 커플링 가격 차이: 금 함량·중량·공임 비교",
    "description": "14K와 18K 커플링을 금 함량, 완성 중량, 시세, 세팅과 공임 조건으로 비교하는 방법입니다."
  },
  {
    "to": "/guide/jongno-custom-couple-ring-order",
    "label": "종로 커플링 주문제작, 상담부터 수령까지 확인할 것",
    "description": "주문 제작 전 소재, 폭, 두께, 호수, 마감, 각인과 제작 확인서를 정리하는 방법입니다."
  },
  {
    "to": "/guide/couple-ring-engraving-guide",
    "label": "커플링 각인, 문구·위치·서체 정하는 법",
    "description": "각인 문구, 위치, 서체와 글자 수를 정할 때 확인할 조건을 소개합니다."
  },
  {
    "to": "/guide/jongno-wedding-jewelry-consultation-checklist",
    "label": "결혼예물 상담 전 확인할 체크리스트",
    "description": "예산, 금속과 보석 사양, 반지 치수, 계약 조건과 증빙자료를 확인하는 상담 준비법입니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '종로 14K 커플링 견적은 중량·디자인·공임을 나눠 비교하세요'
const gmArticleLead = '14K 커플링은 총액만 보고 어느 견적이 유리한지 판단하기 어렵습니다. 먼저 14K 표기가 같은지 확인하고, 각 반지의 중량과 폭·두께, 표면 마감, 각인, 보석 포함 여부, 공임 산정 방식을 항목별로 기록해야 합니다. 매장이나 주문 제작 조건에 따라 최종 금액과 작업 범위가 달라질 수 있으므로 상담 전에 비교할 항목을 정해 두는 것이 좋습니다.'
const gmArticleCategory = '가격'
const gmArticleKeyword = '종로 14K 커플링 견적 비교'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '14K 커플링 주문 제작 견적 상담'
const gmHeroAlt = '중량과 디자인 조건을 기록하며 14K 커플링 견적을 비교하는 상담 장면'
const gmSourceNote = '이 글은 승인된 소비자 안내와 보석 교육 자료를 바탕으로 견적 항목을 비교하는 방법을 정리한 것입니다. 특정 매장의 가격, 재고, 제작 기간이나 수리 조건을 보장하지 않으며 실제 조건은 상담 시점에 확인해야 합니다.'
const gmSources = [
  {
    "label": "Federal Trade Commission — Buying Platinum, Gold, and Silver Jewelry",
    "url": "https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry",
    "note": "금의 캐럿 표기와 14K의 구성, 제품 표시와 구매 전 확인사항을 설명하는 미국 연방거래위원회 소비자 안내입니다."
  },
  {
    "label": "Federal Trade Commission — Jewelry Guides",
    "url": "https://www.ftc.gov/news-events/topics/tools-consumers/jewelry-guides",
    "note": "귀금속의 종류, 함량, 중량, 가격과 서비스 가능성 등을 사실대로 표시해야 한다는 공식 지침의 개요입니다."
  },
  {
    "label": "Federal Trade Commission — All That Glitters: The Jive on Jewelry",
    "url": "https://www.ftc.gov/news-events/news/press-releases/1998/04/bouquets-bangles-new-ftc-brochures-offer-tips-consumes-merchants",
    "note": "단순한 금제품을 그램 중량과 금 가격을 기준으로 비교하고 구매에 의존한 정보를 영수증에 기재하도록 권고하는 소비자 자료입니다."
  },
  {
    "label": "GIA — Methods for Determining the Gold Content of Jewelry Metals",
    "url": "https://www.gia.edu/doc/Methods-for-Determining-Gold-Content-of-Jewelry-Metals.pdf",
    "note": "캐럿과 중량 기준 금 함량, 14K와 583의 대응 관계를 설명하는 자료입니다."
  },
  {
    "label": "Bureau of Indian Standards — Common Consumer FAQs",
    "url": "https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/common-consumer-faq/?lang=en",
    "note": "거래 명세서에 순금속 중량, 순도와 세공 관련 비용을 구분해 표시하는 사례를 제시하는 소비자 안내입니다."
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
