<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/akoya-pearl-necklace-price-comparison'
const pageTitle = '8mm 아코야 진주 목걸이 가격이 다른 이유 | 귀족'
const pageDescription = '아코야 진주 목걸이 가격을 비교할 때는 진주 지름의 범위와 잠금장식을 뺀 길이를 확인하세요. 7.5~8.0mm와 8.0~8.5mm 표기의 차이와 광택, 색의 조화를 두 가지 견적 예시로 설명합니다.'
const ogImage = `${siteConfig.url}/Image/guide/akoya-pearl-necklace-price-comparison-hero.webp`
const publishedAt = '2026-12-19'
const updatedAt = ''
const faqItems = [
  {
    "question": "8mm라고 적혀 있으면 모든 진주가 8mm인가요?",
    "answer": "상품명만으로는 알 수 없습니다. 전체 알의 최소·최대 지름을 묻고, 가운데 알의 크기를 따로 표시한 제품인지 확인하세요."
  },
  {
    "question": "아코야 진주와 담수 진주는 크기가 같으면 가격을 바로 비교해도 될까요?",
    "answer": "아코야는 바다에서 양식하는 진주이고 담수 양식진주와 종류가 다릅니다. 두 제품 중 마음에 드는 쪽을 고를 수는 있지만, 크기에 따른 가격 차이를 보려면 같은 종류끼리 비교하세요."
  },
  {
    "question": "진주 개수가 많을수록 비싼 목걸이인가요?",
    "answer": "같은 길이에 작은 알을 꿰면 개수가 더 많아질 수 있습니다. 진주 개수와 함께 지름 범위와 매듭 간격, 잠금장식을 뺀 진주 구간을 확인하세요."
  },
  {
    "question": "진주 한 줄 가격에 잠금장식도 들어 있나요?",
    "answer": "진주만 임시로 꿰어 놓은 줄의 견적인지, 바로 착용할 수 있는 완성 목걸이 견적인지 물어보세요. 장식 소재와 매듭 작업이 포함되는지도 확인하면 좋습니다."
  },
  {
    "question": "예산이 정해져 있으면 어느 항목부터 바꿔 볼까요?",
    "answer": "원하는 착용 길이를 먼저 정하고 진주 크기와 잠금장식 중 한 가지씩만 바꿔 견적을 받아 보세요. 알의 크기를 유지하고 싶다면 장식만 바꾼 총액부터 물어보는 방법이 있습니다."
  }
]
const quickAnswers = [
  "7.5~8.0mm에서 8mm는 범위의 윗값이고, 8.0~8.5mm에서는 아랫값입니다. 두 목걸이에 8mm라는 숫자가 모두 보여도 한 줄을 구성하는 알의 크기는 다를 수 있습니다.",
  "완성 길이가 42cm로 같아도 잠금장식이나 연장 체인이 차지하는 길이에 따라 진주가 이어지는 구간은 달라집니다. 진주 부분만 몇 cm인지 물어보세요.",
  "두 제품을 같은 조명 아래 나란히 놓고 가운데부터 양 끝까지 훑어보세요. 유독 빛이 흐리거나 다른 색으로 보이는 알이 있는지 비교하기 좋습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "8mm 아코야 목걸이 두 개를 어떻게 비교할까요?",
    "paragraphs": [
      "검색 결과에서 먼저 사진을 보세요. 가는 금 체인에 진주 한 알을 단 펜던트와 진주가 목을 따라 이어지는 비드 목걸이가 함께 나올 수 있습니다. 아래는 한 줄 비드 목걸이 두 개의 견적을 받았다고 가정한 예시입니다.",
      "B가 더 비싸더라도 진주 크기 때문에 얼마가 더 붙었는지 이 표만으로는 알기 어렵습니다. 두 제품은 진주 구간과 잠금장식도 다릅니다. 크기에 따른 차이가 궁금하면 두 견적 모두 진주 구간을 40cm로, 잠금장식을 같은 소재와 디자인으로 맞춰 다시 물어보세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "견적 항목",
        "목걸이 A",
        "목걸이 B"
      ],
      "rows": [
        [
          "아코야 진주 지름",
          "7.5~8.0mm",
          "8.0~8.5mm"
        ],
        [
          "잠금장식 포함 전체 길이",
          "42cm",
          "42cm"
        ],
        [
          "진주가 이어진 구간",
          "40cm",
          "41cm"
        ],
        [
          "잠금장식",
          "실버 장식 2cm",
          "14K 장식 1cm"
        ]
      ]
    }
  },
  {
    "title": "큰 알을 고르면 가격이 얼마나 오를까요?",
    "paragraphs": [
      "미국보석연구소(GIA)는 같은 종류의 진주에서 다른 품질 조건이 같을 때 큰 진주가 더 희소하고 가치가 높다고 설명합니다. 다만 지름이 0.5mm 커졌다는 사실만으로 가격이 몇 퍼센트 오를지 계산할 수는 없습니다.",
      "알이 작은 목걸이가 더 비싸다면 두 줄의 광택과 표면부터 비교해 보세요. 한 줄에서 유난히 눈에 띄는 흠이 있는지, 옆 알과 비교했을 때 반사된 빛의 윤곽이 고르게 선명한지 보면 크기 외에 무엇이 다른지 알 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "사진으로 견적을 받을 때는 어떤 컷을 요청할까요?",
    "paragraphs": [
      "아코야 진주는 흰 바탕에 은은한 분홍빛이나 은빛이 돌 수 있습니다. 두 후보를 따로 촬영한 사진은 조명과 배경 차이까지 섞여 보입니다. 같은 배경에 두 줄을 나란히 놓고 잠금장식까지 한 화면에 담은 사진을 요청하세요.",
      "전체 사진에서는 한 줄을 따라 색과 광택이 자연스럽게 이어지는지 봅니다. 이어서 가운데와 잠금장식 근처를 확대한 사진을 받아 보세요. 두 곳의 알이 비슷한 크기인지, 가운데로 갈수록 커지게 배열했는지도 구분할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "길이를 바꾸면 견적에서 무엇이 달라질까요?",
    "paragraphs": [
      "예를 들어 42cm 목걸이를 45cm로 맞출 때 진주를 더 꿰는 방법과 뒤에 3cm 연장 체인을 다는 방법이 있습니다. 두 방법 모두 길어지지만 목 뒤까지 진주가 이어지는 모습은 달라집니다.",
      "진주를 더 꿴다면 기존 진주와 빛깔이 어울리는 알을 추가할 수 있는지 물어보세요. 체인을 원한다면 연결 가능한 잠금장식인지 확인하세요. 두 경우 모두 줄을 꿰고 매듭을 짓는 작업과 장식 비용을 포함한 완성품 총액을 요청하면 비교하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 가격을 문의할 때는 이렇게 적어 보세요",
    "paragraphs": [
      "“아코야 진주 한 줄 목걸이를 선물하려고 합니다. 잠금장식 포함 42cm로, 7.5~8.0mm와 8.0~8.5mm를 고민 중입니다. 같은 14K 잠금장식으로 맞추면 두 견적이 어떻게 달라지나요? 두 줄을 나란히 볼 수 있는지도 궁금합니다.”",
      "원하는 길이를 아직 모른다면 평소 자주 착용하는 목걸이를 펼쳐 잠금장식까지 잰 길이와 착용 사진을 보내주세요. 귀족의 새 주문제작은 최소 4주 이상 소요됩니다. 선물할 날짜가 정해져 있다면 원하는 진주를 구할 수 있는지와 실제 수령일을 함께 확인하세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "표는 견적 비교 방법을 보여 주는 가상 구성입니다. 진주와 잠금장식의 재고, 제작 가능 여부, 금액은 상담 시 확인하세요.",
  "사진만으로 진주의 종류나 품질을 확정하기 어렵습니다. 실제로 받을 목걸이의 사양과 제공되는 감별 자료를 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/pearl-value-factors",
    "label": "진주 등급과 광택을 보는 법",
    "description": "빛의 선명도와 표면, 여러 알의 조화를 비교해 보세요."
  },
  {
    "to": "/guide/pearl-real-vs-fake-identification",
    "label": "양식진주와 모조 진주 구분하기",
    "description": "제품 설명에 적힌 진주의 종류를 확인할 때 참고하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "희망 길이와 진주 크기, 예산에 맞는 제작 조건을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '8mm 아코야 진주 목걸이 가격이 다른 이유'
const gmArticleLead = '아코야 진주 목걸이 가격을 가르는 주요 요소는 진주 크기와 광택, 한 줄 전체의 색과 모양의 균일도, 잠금장식의 소재입니다. 같은 8mm 표기도 한 줄에서는 가장 큰 알을, 다른 줄에서는 가장 작은 알을 뜻할 수 있습니다. 먼저 진주 지름의 범위와 진주가 이어진 길이를 맞춰 견적을 비교하세요.'
const gmArticleCategory = '가격'
const gmArticleKeyword = '아코야 진주 목걸이 가격'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '아코야 진주 한 줄 목걸이 견적 비교'
const gmHeroAlt = '회갈색 천 위에 나란히 놓인 두 줄의 흰색 진주와 알 사이의 작은 매듭'
const gmHeroCaption = '두 줄을 나란히 놓고 알의 크기와 빛깔을 비교하는 AI 생성 예시입니다. 실제 판매 제품이나 실측 비율을 나타내지 않습니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '진주 크기와 광택, 여러 알의 조화를 평가하는 기준은 미국보석연구소(GIA)의 진주 자료를 참고했습니다. 견적표와 문의 문구는 비교를 위한 예시이며, 제작 기간은 귀족의 주문제작 안내를 따릅니다.'
const gmSources = [
  {
    "label": "GIA — Pearl Quality Factors",
    "url": "https://www.gia.edu/pearl-quality-factor",
    "note": "같은 종류와 품질 조건에서 크기가 가치에 미치는 영향, 반사광의 선명도와 여러 알의 조화를 설명합니다."
  },
  {
    "label": "GIA — Different Pearl Types Explained",
    "url": "https://www.gia.edu/gia-news-research/differences-between-pearl-types",
    "note": "아코야 양식진주의 색과 광택, 여러 알을 연결한 주얼리에서 진주 간 조화를 평가하는 기준을 설명합니다."
  },
  {
    "label": "귀족 — 종로 주얼리 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "귀족의 주문제작은 최소 4주가 필요하며 사양을 확인한 뒤 수령 일정을 안내합니다."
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
