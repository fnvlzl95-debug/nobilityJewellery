<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/thin-necklace-breakage-causes'
const pageTitle = '목걸이가 자주 끊어질 때는 끊어진 위치와 착용·보관 환경부터 점검하세요 | 귀족'
const pageDescription = '목걸이가 반복해서 끊어진다면 체인 중간, 잠금장치 주변, 연결 고리 중 어디에서 문제가 생겼는지 먼저 확인하고 걸림·엉킴·꺾임·화학물질 노출·수리 이력을 함께 살펴보세요.'
const ogImage = `${siteConfig.url}/Image/guide/thin-necklace-breakage-causes-hero.webp`
const publishedAt = '2026-08-08'
const updatedAt = ''
const faqItems = [
  {
    "question": "목걸이가 끊어진 위치가 왜 중요한가요?",
    "answer": "체인 중간, 잠금장치 주변, 연결 고리는 구조와 수리 대상이 다를 수 있기 때문입니다. 파손 위치와 주변 링크의 상태를 함께 확인해야 합니다."
  },
  {
    "question": "수리한 목걸이가 다시 끊어지면 같은 곳만 고치면 되나요?",
    "answer": "반복 파손이라면 같은 부위뿐 아니라 주변 링크와 체인 전체의 상태를 함께 점검해야 합니다. 수리 후 강도와 상태는 제품 구조와 수리 범위에 따라 달라질 수 있습니다."
  },
  {
    "question": "진주 목걸이도 체인 끊어짐 원인을 확인해야 하나요?",
    "answer": "진주 목걸이는 금속 체인 외에 진주를 연결하는 실의 상태도 확인해야 합니다. 실은 시간이 지나 늘어나거나 마모될 수 있어 상태에 따라 교체 상담이 필요할 수 있습니다."
  },
  {
    "question": "목걸이가 끊어졌을 때 직접 접착제로 붙여도 되나요?",
    "answer": "직접 구부리거나 접착제로 붙이기보다 끊어진 부품을 보관한 뒤 전문 수리점에서 상태를 확인받는 편이 안전합니다. 임의 수리는 추가 손상이나 후속 작업의 어려움을 초래할 수 있습니다."
  }
]
const quickAnswers = [
  "먼저 체인 중간인지, 잠금장치 주변인지, 연결 고리인지 확인하세요.",
  "옷·가방·운동기구에 걸림, 보관 중 엉킴과 꺾임, 화학물질 노출 여부를 함께 점검하세요.",
  "반복 파손이나 변형이 보이면 직접 구부리거나 접착제로 고치지 말고 수리 전문가에게 상태를 보여주세요."
]
const sections = [
  {
    "title": "끊어진 위치부터 확인하기",
    "paragraphs": [
      "확인해야 할 부위는 같은 목걸이라도 체인 중간이 끊어졌는지, 잠금장치 주변인지, 연결 고리인지에 따라 달라집니다. 공식 수리 안내에서도 체인 수리와 연결 부위의 절단·납땜을 각각 별도의 수리 항목으로 다룹니다.",
      "상담할 때 사진을 찍어 두거나 끊어진 위치를 표시해 전달하면, 파손 부위뿐 아니라 주변 링크의 상태도 함께 확인하는 데 도움이 됩니다."
    ],
    "bullets": [
      "체인 중간의 링크가 끊어졌는지 확인",
      "잠금장치와 연결 고리 주변이 벌어졌는지 확인",
      "변형되거나 눌린 링크, 반복 수리 흔적이 있는지 확인"
    ]
  },
  {
    "title": "착용 중 걸림과 보관 중 꺾임 점검하기",
    "paragraphs": [
      "반복 파손 여부를 확인할 때는 옷, 가방, 운동기구 등에 목걸이가 걸린 상황을 먼저 살펴볼 필요가 있습니다. 운동·수작업 중 잡아당겨진 경우도 함께 확인해야 합니다. 목걸이를 착용한 채 활동한 상황이 있었다면 언제 당겨졌는지, 어떤 동작 중 당겨졌는지 기록해 두는 것이 좋습니다.",
      "여러 목걸이를 함께 보관할 경우 서로 엉키거나 체인이 꺾일 수 있습니다. 엉킴과 꺾임을 줄이려면 목걸이를 서로 분리하거나 걸어서 보관하는 방식이 도움이 됩니다."
    ],
    "bullets": [
      "운동, 수작업, 가방 착용 때 목걸이를 걸고 있었는지 확인",
      "여러 목걸이를 한 곳에 겹쳐 보관했는지 확인",
      "체인이 심하게 엉킨 상태에서 잡아당긴 적이 있는지 확인"
    ],
    "image": {
      "src": "/Image/guide/thin-necklace-breakage-causes-section-2.webp",
      "alt": "서로 분리된 목걸이를 걸어 보관하는 방법",
      "caption": "목걸이는 서로 닿고 엉키지 않도록 분리해 보관하는 것이 좋습니다."
    }
  },
  {
    "title": "체인 구조와 파손 이력 살펴보기",
    "paragraphs": [
      "체인이 가늘다는 사실만으로 원인을 확정하기는 어렵습니다. 다만 구조적으로 꼬이거나 꺾이기 쉬운 유형인지 확인할 필요가 있습니다. 일부 체인은 형태 특성 때문에 꼬임·꺾임에 취약할 수 있으며, 속이 빈 구조의 일부 로프 체인은 수리가 어려울 수 있습니다.",
      "이미 수리한 부위가 다시 끊어졌다면 같은 부위를 다시 연결하는 것만으로 판단해서는 안 됩니다. 주변 링크와 체인 전체의 상태까지 함께 확인해야 합니다. 공식 수리 안내에서도 수리된 체인이 끊어지기 전보다 강하지 않을 수 있다고 설명합니다."
    ],
    "bullets": [
      "체인의 굵기와 링크 형태를 확인",
      "꼬임이나 꺾임이 쉬운 구조인지 상담 시 문의",
      "이전 수리 위치와 파손 횟수를 함께 전달",
      "반복 파손 부위 주변 링크까지 점검 요청"
    ]
  },
  {
    "title": "물질 노출과 진주 목걸이의 실 상태 확인하기",
    "paragraphs": [
      "수영장, 해수, 화학제품, 로션, 향수 등에 자주 노출되었다면 착용 환경도 기록해 두는 것이 좋습니다. 이런 물질이 금속의 손상·변색이나 장신구 표면에 영향을 줄 수 있기 때문입니다. 따라서 반복 파손을 상담할 때는 해당 환경도 함께 확인할 필요가 있습니다.",
      "진주 목걸이는 금속 체인과 별도로 실의 상태를 살펴야 합니다. GIA에 따르면 진주 목걸이의 실은 시간이 지나면서 늘어나거나 마모되어 가늘어질 수 있습니다. 상태에 따라서는 실 교체가 필요할 수 있다고 안내합니다."
    ],
    "bullets": [
      "수영·목욕·가사 작업 중 착용했는지 확인",
      "향수·로션·세정제와 접촉한 빈도를 기록",
      "진주 목걸이는 실이 늘어지거나 가늘어졌는지 확인",
      "금속 체인과 진주 연결 방식이 다른지 확인"
    ],
    "image": {
      "src": "/Image/guide/thin-necklace-breakage-causes-section-4.webp",
      "alt": "진주 목걸이의 실과 금속 연결 부위를 확인하는 모습",
      "caption": "진주 목걸이는 체인뿐 아니라 연결 실의 마모 여부도 살펴보세요."
    }
  },
  {
    "title": "수리 상담 전에 준비할 정보",
    "paragraphs": [
      "육안으로 변형된 링크나 벌어진 연결 고리, 느슨한 잠금장치 또는 반복 파손 흔적이 보인다면 파손 상태를 그대로 보관하는 편이 좋습니다. 그런 상태로 상담을 진행하는 것이 좋습니다. 수리 가능 여부와 필요한 작업은 실제 제품의 구조와 상태를 확인한 뒤 달라질 수 있습니다.",
      "상담 시 파손 위치, 발생 상황, 이전 수리 여부, 물질 노출과 보관 방식, 진주 목걸이인지 여부를 함께 전달하면 점검에 필요한 정보를 정리하는 데 도움이 됩니다."
    ],
    "bullets": [
      "끊어진 부품을 버리지 말고 함께 보관",
      "파손 전후의 착용 상황을 메모",
      "이전 수리 시기와 부위를 전달",
      "제품을 직접 구부리거나 접착제로 붙이지 않기"
    ]
  }
]
const cautions = [
  "목걸이를 손으로 반복해서 구부리거나 당기면 파손 부위와 주변 링크에 추가 부담이 생길 수 있습니다.",
  "체인 수리 가능 여부, 필요한 작업, 수리 후 상태는 제품의 구조와 손상 정도를 실제로 확인한 뒤 달라질 수 있습니다.",
  "접착제나 임의의 열처리로 수리하면 이후 전문 점검과 마감 작업에 영향을 줄 수 있으므로 먼저 상담하세요."
]
const relatedLinks = [
  {
    "to": "/guide/diamond-ring-cleaning-care",
    "label": "다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서",
    "description": "장신구를 세척하고 관리할 때 세팅과 표면 손상을 줄이는 기본 순서를 확인할 수 있습니다."
  },
  {
    "to": "/guide/custom-gold-bracelet-order",
    "label": "금팔찌 주문제작, 길이·굵기·체인·잠금장치 정하는 법",
    "description": "체인과 잠금장치 구조를 선택할 때 확인할 주요 항목을 정리했습니다."
  },
  {
    "to": "/guide/jongno-ring-polishing-cost",
    "label": "종로 반지 광택 비용, 잔기스 제거와 새제품 마감 견적 기준",
    "description": "귀금속 표면 상태와 마감 작업을 상담할 때 확인할 기준을 소개합니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '목걸이가 자주 끊어질 때는 끊어진 위치와 착용·보관 환경부터 점검하세요'
const gmArticleLead = '목걸이가 자주 끊어지는 원인은 한 가지로 단정하기 어렵습니다. 상담할 때는 끊어진 위치와 체인 구조를 먼저 확인하고, 착용 중 걸림과 보관 방식, 이전 수리 부위, 진주 목걸이의 실 상태까지 순서대로 살펴보면 점검 범위를 좁히는 데 도움이 됩니다.'
const gmArticleCategory = '수리'
const gmArticleKeyword = '목걸이가 자주 끊어질 때 원인'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '반복적으로 끊어지는 목걸이의 원인 점검 및 수리 상담'
const gmHeroAlt = '끊어진 가는 금속 목걸이와 잠금장치를 가까이 보여주는 이미지'
const gmSourceNote = '원인 점검과 관리 방법은 Jewelers of America 및 GIA 공식 안내를 바탕으로 정리했습니다. 개별 목걸이의 수리 가능 여부와 작업 범위는 실제 제품 상태를 확인한 뒤 달라질 수 있습니다.'
const gmSources = [
  {
    "label": "Jewelers of America · Repairs",
    "url": "https://www.jewelers.org/find-a-jeweler/repair-care/repair/",
    "note": "일반적인 수리 작업과 사전 점검의 예시입니다. 개별 제품의 작업 범위와 일정은 실물 확인이 필요합니다."
  },
  {
    "label": "Jewelers of America · Care & Cleaning Tips",
    "url": "https://www.jewelers.org/find-a-jeweler/repair-care/care-cleaning-tips/",
    "note": "장신구의 손상 위험을 줄이는 착용·세척·보관 방법을 설명합니다."
  },
  {
    "label": "Gemological Institute of America — How should I care for my pearls?",
    "url": "https://www.gia.edu/faqs/gia-faq-about-gemstones-how-to-care-for-pearls",
    "note": "GIA의 공식 진주 관리 안내로, 진주 목걸이의 실이 시간에 따라 늘어나거나 마모될 수 있다는 내용을 제공합니다."
  },
  {
    "label": "Gemological Institute of America — Tips on Caring for Jewelry",
    "url": "https://www.gia.edu/articles/gia-news-research-tips-caring-jewelry",
    "note": "GIA의 공식 장신구 관리 안내로, 화학물질과 수영장·가사 작업 등이 장신구 손상에 영향을 줄 수 있음을 설명합니다."
  },
  {
    "label": "Jewelers of America · Chains",
    "url": "https://www.jewelers.org/find-a-jeweler/buying-guides/jewelry-styles/chains/",
    "note": "링크 모양과 연결 방식에 따른 체인 종류를 비교한 자료입니다."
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
