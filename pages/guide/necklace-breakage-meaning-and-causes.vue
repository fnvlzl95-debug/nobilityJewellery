<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/necklace-breakage-meaning-and-causes'
const pageTitle = '목걸이 끊어짐은 징조일까? 의미보다 먼저 확인할 물리적 원인과 수리 점검 | 귀족'
const pageDescription = '목걸이가 끊어졌을 때 불운이나 이별의 징조인지 궁금하다면, 객관적으로 확인할 수 있는 손상 원인과 보관 및 수리 상담 전 점검 순서를 살펴보세요.'
const ogImage = `${siteConfig.url}/Image/guide/necklace-breakage-meaning-and-causes-hero.webp`
const publishedAt = '2026-08-11'
const updatedAt = ''
const faqItems = [
  {
    "question": "목걸이가 끊어지면 이별의 징조인가요?",
    "answer": "목걸이 끊어짐만으로 이별이나 불운을 뜻한다고 볼 객관적 근거는 확인되지 않습니다. 개인적인 의미를 느낄 수는 있지만, 먼저 체인과 잠금장치의 마모, 충격, 보관 상태를 확인하는 것이 적절합니다."
  },
  {
    "question": "끊어진 목걸이는 바로 어떻게 보관해야 하나요?",
    "answer": "체인, 펜던트, 잠금장치, 작은 고리와 진주를 가능한 한 모두 모아 부드러운 천이나 작은 밀폐 봉투에 보관하세요. 추가 분실을 막기 위해 억지로 당기거나 임시로 붙이지 않는 편이 좋습니다."
  },
  {
    "question": "진주 목걸이는 왜 줄이 끊어질 수 있나요?",
    "answer": "진주 목걸이의 실은 시간이 지나며 어두워지거나 늘어나거나 마모되어 가늘어질 수 있습니다. 실제 상태에 따라 줄 교체가 필요할 수 있으므로 실의 색과 굵기, 진주 사이 간격을 확인해 보세요."
  },
  {
    "question": "사진만으로 목걸이 수리 가능 여부를 알 수 있나요?",
    "answer": "사진은 끊어진 위치와 분실 부속을 파악하는 데 도움이 되지만, 내부 마모와 금속 변형까지 충분히 판단하기 어려울 수 있습니다. 최종적인 수리 가능 여부와 작업 범위는 실물 상태를 확인한 뒤 달라질 수 있습니다."
  }
]
const quickAnswers = [
  "목걸이 끊어짐만으로 불운이나 이별을 뜻한다고 단정할 객관적 근거는 확인되지 않습니다.",
  "먼저 끊어진 위치, 연결 고리, 잠금장치, 체인이나 실의 마모와 외부 충격 흔적을 확인하세요.",
  "조각과 부속을 따로 보관하고 억지로 당기거나 접착제로 붙이지 않은 채 재질과 손상 상태를 상담받는 편이 안전합니다."
]
const sections = [
  {
    "title": "목걸이 끊어짐에 정해진 의미가 있나요",
    "paragraphs": [
      "우연히 일어난 사건에 사람이 상징이나 초자연적 의미를 부여하는 경우가 있습니다. 다만 목걸이가 끊어진 사실만으로 불운, 이별, 액운 또는 미래 사건을 예고한다고 판단할 객관적 근거는 확인되지 않습니다.",
      "목걸이에 개인적인 추억과 의미를 담을 수는 있습니다. 그러나 그 해석을 확정적인 징조로 받아들이기보다는 실제 손상 상태를 먼저 확인하는 것이 좋습니다."
    ],
    "bullets": []
  },
  {
    "title": "먼저 살펴볼 물리적 원인",
    "paragraphs": [
      "충격, 화학물질, 부적절한 보관과 같은 환경이 주얼리에 영향을 줄 수 있습니다. 끊어진 지점이 체인 중간인지, 아니면 잠금장치와 연결된 고리인지에 따라 확인할 항목은 달라집니다.",
      "먼저 작은 연결 고리가 벌어졌는지 확인합니다. 이어서 잠금장치의 변형 여부와 체인 한 마디가 닳거나 눌렸는지를 살펴보고, 펜던트 고리에 비정상적인 당김 흔적이 있는지도 차례로 확인합니다."
    ],
    "bullets": [
      "체인 중간의 한 마디가 끊어졌는지 확인하기",
      "잠금장치와 연결 고리의 벌어짐이나 변형 살펴보기",
      "최근 걸림, 당김, 낙하 또는 강한 충격이 있었는지 떠올리기",
      "화장품, 세제, 수영장 물과 같은 화학물질에 노출되었는지 확인하기",
      "보관 중 다른 장신구와 엉키거나 눌렸는지 살펴보기"
    ],
    "image": {
      "src": "/Image/guide/necklace-breakage-meaning-and-causes-section-2.webp",
      "alt": "목걸이 체인 중간과 잠금장치 연결 고리를 확대해 확인하는 점검 장면",
      "caption": "끊어진 위치를 확인하면 상담에 필요한 정보가 더 분명해집니다."
    }
  },
  {
    "title": "진주 목걸이라면 실의 상태를 따로 확인하세요",
    "paragraphs": [
      "금속 체인과 달리 진주 목걸이는 연결 실의 상태를 중요하게 점검해야 합니다. 시간이 지나면 진주 목걸이의 실이 어두워지거나 늘어나고, 마모되어 가늘어질 수 있습니다. 상태에 따라서는 줄 교체가 필요할 수 있습니다.",
      "실이 끊어진 경우에는 진주와 잠금장치를 모두 잃지 않도록 바닥과 주변부터 확인하시기 바랍니다. 진주 사이의 실이 늘어졌거나 마모된 부분이 있는지는 사진으로 남겨 두는 것이 좋습니다."
    ],
    "bullets": [
      "실이 어두워졌거나 가늘어진 부분이 있는지 확인하기",
      "진주 사이 간격이 예전보다 넓어졌는지 살펴보기",
      "진주와 잠금장치가 모두 있는지 개수를 확인하기",
      "진주를 억지로 다시 꿰거나 접착제로 고정하지 않기"
    ]
  },
  {
    "title": "끊어진 직후 보관과 상담 준비",
    "paragraphs": [
      "움직이는 동안 끊어진 목걸이에서 작은 고리나 장식이 더 빠질 수 있습니다. 따라서 체인과 펜던트, 잠금장치, 진주와 실 조각을 한 곳에 모은 뒤 부드러운 천이나 작은 밀폐 봉투에 따로 보관하시기 바랍니다.",
      "재질과 손상 상태를 확인하는 데 도움이 되도록 끊어진 위치와 전체 모습, 분리된 부속을 각각 촬영해 두시기 바랍니다. 다만 수리 가능 여부와 필요한 작업은 실제 상태와 재질을 확인한 뒤 달라질 수 있습니다."
    ],
    "bullets": [
      "부속을 찾은 뒤 한 봉투에 섞지 말고 종류별로 보관하기",
      "끊어진 단면을 문지르거나 펴지 않기",
      "손상 부위를 가까이서 촬영하고 전체 형태도 함께 남기기",
      "구매 또는 착용 이력과 최근 충격 여부를 상담 때 전달하기"
    ],
    "image": {
      "src": "/Image/guide/necklace-breakage-meaning-and-causes-section-4.webp",
      "alt": "끊어진 직후 보관과 상담 준비 예시 이미지",
      "caption": "끊어진 직후 보관과 상담 준비에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "수리 상담에서 확인할 내용",
    "paragraphs": [
      "상담 시에는 끊어진 위치와 원인으로 추정되는 상황을 먼저 알리고, 목걸이의 재질과 보석 또는 진주 구성, 분실한 부속의 유무도 함께 알려 주시기 바랍니다. 사진만으로는 내부 마모나 변형을 충분히 판단하기 어려울 수 있습니다.",
      "체인과 잠금장치의 연결부가 반복적으로 약해졌거나 진주 실이 늘어난 경우에는 한 지점만 잇는 작업이 적절한지 전체 상태를 함께 살펴볼 필요가 있습니다. 실제 수리 가능 여부와 작업 범위는 점검을 마친 뒤 안내받아야 합니다."
    ],
    "bullets": [
      "수리 전 손상 부위와 보유 부속을 함께 확인하기",
      "재질과 장식의 손상 위험을 상담하기",
      "부분 수리와 전체 점검이 필요한지 비교해 묻기",
      "작업 전 예상 범위와 주의사항을 확인하기"
    ]
  }
]
const cautions = [
  "목걸이가 끊어진 일을 불운이나 이별의 확정적인 징조로 단정하지 마세요. 상징적 해석과 확인 가능한 물리적 원인은 구분할 필요가 있습니다.",
  "끊어진 체인을 세게 당기거나 펜치와 접착제로 직접 고치면 연결부 변형이나 추가 손상이 생길 수 있습니다.",
  "분리된 작은 부속은 분실하기 쉬우므로 수리 상담 전까지 한 곳에 모아 보관하세요.",
  "진주 목걸이는 실의 늘어남과 마모가 겉으로 뚜렷하지 않을 수 있으므로, 끊어진 부분만 임시로 묶기보다 전체 줄 상태를 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/necklace-bracelet-chain-repair",
    "label": "목걸이 끊어짐 수리 전 확인할 곳 | 팔찌 체인·잠금장치 상담",
    "description": "목걸이와 팔찌가 끊어졌을 때 체인 중간, 잠금장치 연결부, 고리와 분실 부속을 확인하는 순서를 정리했습니다."
  },
  {
    "to": "/guide/necklace-clasp-types",
    "label": "목걸이 잠금장치 종류, 스프링링·랍스터·토글 차이",
    "description": "잠금장치와 연결 구조를 살펴보고 목걸이 중량과 조작성에 따른 점검 항목을 비교했습니다."
  },
  {
    "to": "/guide/pearl-necklace-restringing",
    "label": "진주 목걸이 줄 교체, 종로 수리 전 확인할 것",
    "description": "진주 목걸이 실의 늘어남과 마모를 확인하고 줄 교체 상담 전에 준비할 내용을 정리했습니다."
  },
  {
    "to": "/guide/necklace-chain-types-guide",
    "label": "목걸이 체인 종류, 베네치아·커브·로프·스네이크 차이",
    "description": "체인 구조와 연결 방식에 따른 착용 및 관리 기준을 살펴볼 수 있습니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '목걸이 끊어짐은 징조일까? 의미보다 먼저 확인할 물리적 원인과 수리 점검'
const gmArticleLead = '목걸이 끊어짐 자체에 불운, 이별, 액운 같은 특정한 초자연적 의미가 있다는 객관적 근거는 확인되지 않습니다. 개인적으로 추억이나 상징성을 부여할 수는 있지만, 사실 기반으로 접근하려면 연결 고리와 잠금장치부터 확인하고 체인이나 실의 마모, 충격 및 보관 상태도 살펴보는 것이 좋습니다.'
const gmArticleCategory = '수리'
const gmArticleKeyword = '목걸이 끊어짐 의미'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '끊어진 목걸이의 손상 원인과 수리 상담'
const gmHeroAlt = '끊어진 목걸이와 잠금장치를 흰색 점검 천 위에 놓고 손상 부위를 살펴보는 모습'
const gmSourceNote = '목걸이 손상의 물리적 원인과 진주 목걸이 실 관리 내용은 미국보석감정연구소 자료를 참고했습니다. 목걸이 끊어짐에 초자연적 의미를 부여하는 관점은 미신과 우연에 관한 공개 교육 자료를 참고했으며, 특정 징조를 사실로 단정하지 않습니다.'
const gmSources = [
  {
    "label": "GIA — Tips on Caring for Jewelry",
    "url": "https://www.gia.edu/articles/gia-news-research-tips-caring-jewelry",
    "note": "화학물질, 충격, 부적절한 보관이 주얼리 손상에 영향을 줄 수 있으며 점검과 전문적인 관리를 안내합니다."
  },
  {
    "label": "GIA — How should I care for my pearls?",
    "url": "https://www.gia.edu/FAQ/gia-faq-about-gemstones-how-to-care-for-pearls",
    "note": "진주 목걸이 실의 변색, 늘어남, 마모와 줄 교체가 필요할 수 있는 상황을 설명합니다."
  },
  {
    "label": "The Open University — Why are people superstitious?",
    "url": "https://www.open.edu/openlearn/history-the-arts/philosophy/why-are-people-superstitious",
    "note": "사건에 초자연적 의미를 부여하는 미신의 개념과 배경을 설명합니다."
  },
  {
    "label": "University of California, Berkeley — Coincidences",
    "url": "https://www.stat.berkeley.edu/~aldous/Real_World/coincidences.html",
    "note": "우연한 사건에 영적 의미를 부여하는 관점과 우연으로 설명하려는 관점을 구분해 설명합니다."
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
