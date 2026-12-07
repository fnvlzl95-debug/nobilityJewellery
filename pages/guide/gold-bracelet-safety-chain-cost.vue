<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-bracelet-safety-chain-cost'
const pageTitle = '금팔찌 안전체인 추가 비용, 무엇이 달라질까? | 귀족'
const pageDescription = '금팔찌에 안전체인을 달 때는 체인값과 연결 고리, 보조 잠금장식, 부착 공임을 함께 비교하세요. 양쪽 고정형과 한쪽 탈착형의 차이, 종로에서 견적을 물을 때 필요한 사진을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-bracelet-safety-chain-cost-hero.webp`
const publishedAt = '2026-12-07'
const updatedAt = ''
const faqItems = [
  {
    "question": "금팔찌 안전체인을 달면 얼마가 추가되나요?",
    "answer": "체인 소재·길이·굵기와 양 끝 부품, 부착 공임을 확인해야 금액을 정할 수 있습니다. 기존 팔찌 사진을 보내거나 새 팔찌의 기본 사양을 정한 뒤 안전체인을 더한 총액을 요청하세요."
  },
  {
    "question": "안전체인이 길면 더 편한가요?",
    "answer": "양쪽 고정형은 손이 지나갈 만큼 열려야 하지만, 지나치게 길면 착용했을 때 늘어질 수 있습니다. 팔찌를 닫았을 때의 처짐과 열었을 때의 여유를 함께 살펴보세요."
  },
  {
    "question": "팔찌에 이미 연장 체인이 있는데 겸용으로 쓸 수 있나요?",
    "answer": "한쪽 끝을 늘려 주는 연장 체인만으로는 주 잠금 양쪽이 이어지지 않습니다. 잠금이 열린 상태에서 두 끝이 계속 연결되는 구조인지 확인하세요."
  },
  {
    "question": "기존 고리에 작은 장식만 걸면 공임이 줄어드나요?",
    "answer": "기존 고리의 위치·두께·마모 상태가 맞으면 새로 달 부품이 줄 수 있습니다. 작은 장식이 그 고리에 들어가는지와 부착·마감 작업이 얼마나 필요한지까지 확인해야 비교가 가능합니다."
  },
  {
    "question": "종로 귀족에 처음 문의할 때 무엇을 보내면 되나요?",
    "answer": "팔찌 전체 사진, 잠금을 연 사진, 알고 있는 소재와 원하는 연결 방식을 알려주세요. 새 제작인지 기존 팔찌에 추가하는 것인지 적으면 작업 가능 범위와 견적을 확인하기 쉽습니다."
  }
]
const quickAnswers = [
  "안전체인은 주 잠금장식의 양쪽을 이어 주는 짧은 보조 체인입니다. 견적에서 체인만의 금액인지, 연결 고리와 부착·마감까지 포함한 금액인지 확인하세요.",
  "양쪽 고정형은 주 잠금을 열어도 팔찌가 고리처럼 이어집니다. 한쪽 탈착형은 작은 장식을 한 번 더 여닫는 대신 팔찌를 완전히 펼쳐 착용할 수 있습니다.",
  "기존 팔찌의 잠금이 저절로 풀린다면 먼저 그 원인을 확인하세요. 잠금 수리와 보조 체인 추가를 각각 견적에 표시하면 어느 작업에 얼마가 드는지 알기 쉽습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "두 견적에서 어떤 항목을 맞춰야 할까요?",
    "paragraphs": [
      "예를 들어 같은 14K 팔찌에 안전체인을 추가하는데 한 견적에는 ‘보조 체인’, 다른 견적에는 ‘잠금장식 포함’이라고만 적혀 있을 수 있습니다. 체인 길이와 굵기를 먼저 맞춘 뒤, 양 끝을 어디에 연결하는지와 어떤 부품을 새로 쓰는지 확인하세요.",
      "두 방식의 차액이 궁금하면 재료와 작업 범위를 같은 순서로 물어보세요. 특히 이미 가진 팔찌는 고리를 그대로 쓸 수 있는지, 새로 달아야 하는지에 따라 작업이 달라질 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "견적 항목",
        "양쪽 고정형",
        "한쪽 탈착형"
      ],
      "rows": [
        [
          "체인",
          "고정한 상태에서 손이 통과할 길이",
          "착용 후 걸 수 있는 길이"
        ],
        [
          "양 끝의 부품",
          "두 연결 지점과 고리",
          "한쪽 연결 고리, 반대쪽 작은 잠금장식과 걸 자리"
        ],
        [
          "공임·총액",
          "두 곳 부착과 마감 포함 여부",
          "잠금장식 조립과 부착·마감 포함 여부"
        ]
      ]
    }
  },
  {
    "title": "어떤 방식이 손에 더 편할까요?",
    "paragraphs": [
      "팔찌를 풀어 책상 위에 곧게 펼쳐 놓고 착용하는 분이라면 한쪽 탈착형의 쓰임이 분명합니다. 주 잠금을 채운 뒤 보조 체인의 끝을 반대편 고리에 걸면 됩니다. 단, 작은 장식을 다른 손 하나로 열 수 있는지와 걸 자리를 쉽게 찾을 수 있는지도 살펴보세요.",
      "양쪽 고정형은 보조 장식을 따로 채울 일이 적습니다. 대신 주 잠금을 열었을 때도 팔찌가 하나의 고리로 남습니다. 손목에 꼭 맞는 길이와 손등의 가장 넓은 부분을 통과하는 길이는 다르므로, 손목 둘레만으로 안전체인 길이를 정하지 않는 편이 좋습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "팔찌 길이를 늘리는 체인과 어떻게 구별할까요?",
    "paragraphs": [
      "연장 체인은 주 잠금장식을 거는 위치를 옮겨 팔찌의 착용 둘레를 늘려 줍니다. 안전체인은 주 잠금이 열려도 양쪽이 곧바로 떨어지지 않도록 이어 주는 역할을 합니다. 견적 사진에서 가는 체인이 보이면 끝이 어디에 걸리는지 따라가 보세요.",
      "예를 들어 17cm 팔찌를 18cm로 늘리고 싶다면 착용 둘레를 1cm 늘리는 작업을 문의하세요. 길이는 지금이 편하고 풀릴 때가 걱정이라면 원래 둘레를 유지하고 주 잠금 양옆에 보조 체인을 연결하는 사양으로 견적을 받으세요. 두 요청을 구분하면 의도와 다른 부품을 추가하는 일을 줄일 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "이미 쓰는 팔찌라면 왜 잠금 사진이 필요할까요?",
    "paragraphs": [
      "팔찌를 닫은 모습 한 장과 잠금을 열어 양쪽 끝을 나란히 놓은 사진 한 장을 준비하세요. 닫은 사진에서는 보조 체인이 놓일 위치를 보고, 열린 사진에서는 기존 연결 고리와 새 장식을 걸 공간을 살펴볼 수 있습니다. 각인을 읽을 수 있다면 소재 정보도 함께 알려주세요.",
      "잠금 레버가 돌아오지 않거나 연결 고리에 틈이 보인다면 어느 부분인지 표시해 주세요. 주 잠금의 상태에 따라 먼저 필요한 작업이 달라집니다. 사진으로 판단하기 어려운 마모나 고리 두께는 실물을 확인한 뒤 부착 가능 여부와 최종 비용을 안내할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 금팔찌 안전체인 견적을 문의하는 법",
    "paragraphs": [
      "“팔찌 길이는 지금이 편합니다. 주 잠금은 잘 닫히고, 양옆을 잇는 안전체인을 더하고 싶어요. 양쪽 고정형과 한쪽 탈착형으로 각각 부품과 부착까지 포함한 금액을 알려주세요.” 이 정도면 비교하려는 사양이 분명합니다. 특정 색이나 굵기를 원하면 참고 사진에서 해당 부분을 표시해 주세요.",
      "새 팔찌를 주문한다면 기본 디자인과 안전체인을 더한 디자인을 같은 소재·길이로 비교해 보세요. 귀족의 새 주문제작은 최소 3주가 걸립니다. 기존 팔찌에 부품을 추가하는 작업은 제품 상태와 작업 범위가 달라, 사진이나 실물을 보고 가능한 일정과 비용을 따로 확인합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "보조 체인도 연결 고리나 체인이 손상되면 제 역할을 하기 어렵습니다. 잠금이 반복해서 열리는 팔찌는 착용을 멈추고 주 잠금과 연결부 상태를 먼저 점검하세요.",
  "고정형과 탈착형의 금액 순서는 팔찌마다 달라질 수 있습니다. 견적에 새 부품, 기존 고리 활용 여부와 완성 상태가 함께 적혀 있는지 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/custom-gold-bracelet-order",
    "label": "금팔찌 주문 사양 정하기",
    "description": "팔찌 본체의 체인과 주 잠금장식을 먼저 골라 보세요."
  },
  {
    "to": "/guide/bracelet-size-measuring-guide",
    "label": "손목 둘레와 팔찌 길이 재기",
    "description": "손목에 맞는 둘레와 손을 통과할 때 필요한 여유를 살펴보세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "원하는 보조 체인과 팔찌 사진으로 제작 가능 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '금팔찌 안전체인 추가 비용, 무엇이 달라질까?'
const gmArticleLead = '금팔찌 안전체인 추가 비용은 보조 체인의 소재와 길이, 양 끝에 달 부품, 팔찌에 연결하는 공임으로 나누어 비교하면 됩니다. 양쪽을 고정할 때와 한쪽에 작은 잠금장식을 달 때는 필요한 부품이 달라집니다. 같은 팔찌를 기준으로 두 방식의 완성 금액을 물어보세요.'
const gmArticleCategory = '비용'
const gmArticleKeyword = '금팔찌 안전체인 추가 비용'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '금팔찌 안전체인 추가 견적'
const gmHeroAlt = '굵은 금빛 팔찌의 잠금장식 아래에 가는 안전체인이 U자 모양으로 연결된 모습'
const gmHeroCaption = '주 잠금장식 양옆을 가는 보조 체인으로 연결한 금팔찌의 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '안전체인의 용도와 연결 방식은 미국 주얼리협회(Jewelers of America)의 부품 용어집과 Fire Mountain Gems의 보조 체인 안내를 참고했습니다. 치수는 상담 예시이며 새 주문제작 기간은 귀족 공식 안내 기준입니다.'
const gmSources = [
  {
    "label": "Jewelers of America · 주얼리 부품 용어집",
    "url": "https://www.jewelers.org/2020/07/02/findings-glossary/",
    "note": "안전체인은 주 잠금이 풀릴 때를 대비해 보조로 연결하는 체인입니다."
  },
  {
    "label": "Fire Mountain Gems · 안전체인 연결 방식",
    "url": "https://www.firemountaingems.com/learn/categories/ask-the-experts/B16T-ask-the-experts.html",
    "note": "양 끝을 연결하는 경우 손이 통과할 여유를 고려하며 한쪽에 작은 잠금장식을 다는 구조도 있습니다."
  },
  {
    "label": "귀족 · 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "새 주문제작은 사양 확인 후 일정을 안내하며 최소 3주가 걸립니다."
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
        image: articleImages,
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        mainEntityOfPage: `${siteConfig.url}${pagePath}`,
        author: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
        reviewedBy: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: gmReviewedBy, url: siteConfig.url },
        publisher: {
          '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url,
          logo: { '@type': 'ImageObject', url: siteConfig.url + '/favicon.svg' },
        },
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
    :hero-caption="gmHeroCaption"
    :hero-width="gmHeroWidth"
    :hero-height="gmHeroHeight"
    :reviewed-by="gmReviewedBy"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
    :source-note="gmSourceNote"
    :sources="gmSources"
  />
</template>
