<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/yellow-gold-ring-discoloration-causes'
const pageTitle = '옐로골드 금반지가 검거나 붉게 보이는 원인과 관리 순서 | 귀족'
const pageDescription = '옐로골드 금반지가 검게, 붉게 또는 칙칙하게 보일 때 표면 오염과 변색, 합금 색, 도금 마모 가능성을 나누어 살펴보고 안전하게 관리하는 순서를 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/yellow-gold-ring-discoloration-causes-hero.webp`
const publishedAt = '2026-08-13'
const updatedAt = ''
const faqItems = [
  {
    "question": "옐로골드 금반지가 검게 변하면 가짜 금인가요?",
    "answer": "검은색만으로 진품 여부를 판단할 수 없습니다. 표면 오염이나 황과 관련된 변색이 원인일 수 있으므로 먼저 순한 세척을 시도하고, 자국이 남으면 전문 확인을 받아야 합니다."
  },
  {
    "question": "붉게 보이면 구리가 많이 들어간 금인가요?",
    "answer": "붉은 기운은 구리 함량이 상대적으로 높은 합금의 색 특성일 수 있지만, 마찰 부위의 도금 마모로 아래층이 드러난 경우도 있습니다. 붉은색의 범위와 색 경계를 함께 확인해야 합니다."
  },
  {
    "question": "칙칙해진 금반지는 집에서 닦아도 되나요?",
    "answer": "각인과 보석, 도금 상태에 특별한 문제가 없다면 마른 부드러운 천으로 닦은 뒤 미지근한 물과 소량의 중성 세제로 가볍게 세척할 수 있습니다. 충분히 헹구고 부드럽게 건조하세요."
  },
  {
    "question": "세척했는데도 검은 자국이 남으면 어떻게 하나요?",
    "answer": "자가 연마로 문지르지 말고 전문점에서 합금, 도금, 표면 손상 여부를 확인하는 것이 우선입니다. 외관만으로 원인을 확정하기 어렵기 때문입니다."
  }
]
const quickAnswers = [
  "전체적으로 칙칙하다면 먼지, 기름, 세정제 잔류물 같은 표면 오염을 먼저 확인하세요.",
  "검은색이나 갈색 자국이 특정 부위에 모여 있다면 표면 오염 또는 황과 관련된 변색 가능성을 살펴볼 수 있습니다.",
  "붉은색이 모서리와 마찰 부위에만 나타나거나 경계가 뚜렷하면 도금 마모 가능성이 있어 자가 연마보다 전문 확인이 우선입니다."
]
const sections = [
  {
    "title": "색 변화의 위치와 형태부터 살펴보기",
    "paragraphs": [
      "먼저 색이 반지 전체에 퍼져 있는지 확인하고, 손가락과 닿는 안쪽이나 모서리에만 나타나는지도 살펴봅니다. 전체적으로 흐려진 경우에는 사용에 따른 표면 마모뿐 아니라 표면에 쌓인 먼지와 기름, 세정제 잔류물과 관련될 수 있습니다.",
      "검은색이나 갈색 자국이 한 곳에 모여 있는 경우에는 표면 오염이나 황과 관련된 변색 가능성을 생각할 수 있습니다. 금 함량만으로 변색 가능성을 배제하기는 어렵습니다. 고순도 금 장신구에서도 변색 부위에서 은과 황이 검출된 연구가 있기 때문입니다."
    ],
    "bullets": [
      "전체적으로 색이 흐려졌는지 확인합니다.",
      "검은 자국이 홈, 안쪽 면, 보석 주변에 모였는지 살펴봅니다.",
      "붉은색이 반지 전체의 색인지 특정 마찰 부위의 색인지 구분합니다."
    ]
  },
  {
    "title": "검게 보일 때 확인할 원인",
    "paragraphs": [
      "표면에 남은 오염이나 황과 관련된 표면 변색은 검은색 또는 갈색의 국소 자국으로 나타날 수 있습니다. 다만 변색 성분은 사진이나 육안만으로 확정할 수 없습니다.",
      "자국이 반지 안쪽, 보석 아래, 홈처럼 닦기 어려운 곳에 집중되어 있다면 먼저 세척을 해 봅니다. 순한 세척으로 표면 잔류물이 줄어드는지 확인하고, 세척 뒤에도 자국이 남는다면 표면 손상이나 합금 상태를 전문점에서 확인하는 편이 안전합니다."
    ],
    "bullets": [
      "마른 부드러운 천으로 가볍게 닦아 변화가 있는지 봅니다.",
      "자국을 긁거나 거친 연마제로 문지르지 않습니다.",
      "세척 뒤에도 남는 국소 자국은 전문 점검 대상으로 봅니다."
    ],
    "image": {
      "src": "/Image/guide/yellow-gold-ring-discoloration-causes-section-2.webp",
      "alt": "검게 보일 때 확인할 원인 예시 이미지",
      "caption": "검게 보일 때 확인할 원인에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "붉게 보일 때 확인할 원인",
    "paragraphs": [
      "붉은 기운은 구리 함량이 상대적으로 높은 금 합금에서 나타나는 색 특성일 수 있습니다. 반지 전체에 고르게 보이는지, 아니면 특정 면이나 모서리에만 나타나는지 함께 살펴야 합니다.",
      "붉은색이 모서리와 손이 자주 닿는 부위에만 나타나고 색 경계도 뚜렷하다면, 도금이 닳아 아래층 합금 또는 바탕 재료가 드러났을 가능성도 확인해야 합니다. 다만 외관만으로 도금 마모를 확정하기는 어렵습니다."
    ],
    "bullets": [
      "붉은 기운이 전체적으로 균일한지 확인합니다.",
      "모서리, 바닥면, 손가락과 닿는 부위의 색을 비교합니다.",
      "색 경계나 벗겨짐이 보이면 자가 광택 작업을 멈춥니다."
    ]
  },
  {
    "title": "안전하게 관리하는 순서",
    "paragraphs": [
      "먼저 반지의 각인과 보석의 종류, 고정 상태, 도금 여부를 확인합니다. 확인이 어렵거나 보석이 약해 보일 때에는 물에 담그기보다 전문점에 문의하는 편이 적절할 수 있습니다.",
      "확인에 문제가 없다면 마른 부드러운 천으로 표면부터 닦습니다. 그다음 미지근한 물에 소량의 중성 세제를 풀어 가볍게 세척하고, 세정제가 남지 않도록 충분히 헹군 뒤 부드러운 천으로 물기를 제거합니다.",
      "염소가 포함된 강한 화학물질이나 향수, 화장품, 세정제가 직접 닿는 상황은 줄여야 합니다. 세척한 뒤에도 검거나 붉은 자국이 남거나 표면이 벗겨진 듯하다면, 연마나 재도금을 직접 시도하지 말고 상태 확인을 의뢰해야 합니다."
    ],
    "bullets": [
      "각인, 보석, 도금 여부를 먼저 확인합니다.",
      "부드러운 천으로 닦은 뒤 미지근한 물과 소량의 중성 세제를 사용합니다.",
      "충분히 헹구고 부드럽게 건조합니다.",
      "남은 자국이나 벗겨짐은 전문점에서 합금, 도금, 표면 상태를 확인합니다."
    ],
    "image": {
      "src": "/Image/guide/yellow-gold-ring-discoloration-causes-section-4.webp",
      "alt": "부드러운 천과 미지근한 중성 세제로 옐로골드 금반지를 관리하는 순서",
      "caption": "강한 연마보다 부드러운 닦기와 충분한 헹굼이 기본입니다."
    }
  }
]
const cautions = [
  "금반지의 색만 보고 금 함량, 진품 여부, 도금 여부를 확정하지 마세요.",
  "치약, 거친 수세미, 강한 연마제, 염소계 세정제를 사용하면 표면이나 보석, 도금에 영향을 줄 수 있으므로 피하세요.",
  "보석이 흔들리거나 깨짐이 보이거나 도금 벗겨짐이 의심되면 물세척과 자가 연마를 중단하세요.",
  "순한 세척 뒤에도 특정 부위의 검은색이나 붉은색이 남으면 상태에 따라 점검이나 표면 처리가 필요할 수 있습니다."
]
const relatedLinks = [
  {
    "to": "/guide/white-gold-discoloration-care",
    "label": "화이트골드 변색 원인과 도금 관리, 반지·목걸이 맡기기 전 기준",
    "description": "화이트골드가 다르게 보이는 원인과 세척, 광택, 재도금 전 확인할 기준을 정리했습니다."
  },
  {
    "to": "/guide/diamond-ring-cleaning-care",
    "label": "다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서",
    "description": "다이아 반지를 세척하기 전 세팅을 확인하고 안전하게 헹구고 건조하는 순서를 안내합니다."
  },
  {
    "to": "/guide/gold-magnet-test-limitations",
    "label": "금이 자석에 붙으면 가짜일까? 자석 테스트 한계와 확인 순서",
    "description": "자석 반응만으로 금제품을 판단하기 어려운 이유와 각인, 분석, 전문 확인 순서를 설명합니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '옐로골드 금반지가 검거나 붉게 보이는 원인과 관리 순서'
const gmArticleLead = '옐로골드 금반지의 색 변화는 하나의 원인으로만 단정하기 어렵습니다. 검은 자국의 경우 표면 오염이나 황과 관련된 변색일 수 있으며, 붉은 기운은 합금의 색 특성 또는 마찰 부위에서 도금이 마모된 상태와 관련될 수 있습니다. 반지의 각인과 보석, 도금 여부를 먼저 확인하고 순한 세척을 시도합니다. 그래도 특정 부위의 색 변화가 남으면 전문 확인을 권합니다.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '옐로골드 금반지 변색 원인 관리'
const gmInquiryType = 'other' as const
const gmInquiryTopic = '옐로골드 금반지가 검거나 붉거나 칙칙하게 보일 때 원인 구분과 관리 방법'
const gmHeroAlt = '검은 자국과 붉은 기운이 부분적으로 보이는 옐로골드 금반지'
const gmSourceNote = '변색과 관리 원칙은 제공된 GIA 공식 자료를 바탕으로 정리했습니다. 반지의 실제 합금, 도금, 보석 상태와 필요한 처리는 제품을 직접 확인한 뒤 달라질 수 있습니다.'
const gmSources = [
  {
    "label": "GIA, Characterization of Tarnish Spots in Chinese High-Purity Gold Jewelry",
    "url": "https://www.gia.edu/gems-gemology/winter-2015-characterization-tarnish-spots-chinese-high-purity-gold-jewelry",
    "note": "고순도 금 장신구의 변색 부위에서 은과 황이 검출된 연구 자료입니다."
  },
  {
    "label": "GIA, Tips on Caring for Jewelry",
    "url": "https://www.gia.edu/articles/gia-news-research-tips-caring-jewelry",
    "note": "화학물질을 피하고 세척 후 안전하게 헹구며 필요할 때 전문 세척을 고려하는 관리 원칙을 설명합니다."
  },
  {
    "label": "GIA 4Cs, Guide to White, Yellow, and Rose Gold Engagement Rings",
    "url": "https://4cs.gia.edu/en-us/blog/buying-guide-white-yellow-rose-gold-engagement-rings/",
    "note": "옐로골드의 합금과 순한 세척, 염소 및 강한 화학물질 회피 원칙을 안내합니다."
  },
  {
    "label": "GIA, Gold-Plated Gold",
    "url": "https://www.gia.edu/gia-website/gems-gemology/summer-2025-lab-notes-gold-plated-gold0",
    "note": "도금이 사용으로 닳아 아래층이 드러날 수 있는 사례를 설명합니다."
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
