<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/opal-doublet-triplet-price-comparison'
const pageTitle = '오팔 가격, 더블릿·트리플릿은 어떻게 비교할까? | 귀족'
const pageDescription = '오팔 펜던트 견적을 볼 때 통오팔·더블릿·트리플릿의 층 구성부터 확인하세요. 같은 크기와 캐럿에서도 색이 보이는 면적, 받침 재료, 체인 포함 여부가 가격 비교에 어떤 영향을 주는지 설명합니다.'
const ogImage = `${siteConfig.url}/Image/guide/opal-doublet-triplet-price-comparison-hero.webp`
const publishedAt = '2026-12-06'
const updatedAt = ''
const faqItems = [
  {
    "question": "오팔 더블릿과 트리플릿의 차이는 무엇인가요?",
    "answer": "더블릿은 오팔층과 받침의 두 겹입니다. 트리플릿은 그 위에 투명한 수정이나 유리 등의 덮개를 더한 세 겹입니다."
  },
  {
    "question": "더블릿은 전부 합성 오팔인가요?",
    "answer": "더블릿은 두 재료를 붙인 구조를 가리키는 말입니다. 오팔층이 천연인지 합성인지와 전체가 접합석인지는 판매처에 각각 확인하세요."
  },
  {
    "question": "통오팔과 트리플릿의 가격 차이는 몇 배인가요?",
    "answer": "구조만으로 정해지는 고정 배수는 없습니다. 접합석은 얇은 오팔층을 활용할 수 있어 가격을 낮출 여지가 있지만, 실제 비교에는 정면 치수와 색의 밝기, 보석 상태, 세팅 조건이 필요합니다."
  },
  {
    "question": "볼더 오팔의 모암도 나중에 붙인 받침인가요?",
    "answer": "천연 볼더 오팔은 오팔이 생성된 모암이 자연스럽게 남은 경우입니다. 별도로 붙인 층이나 덮개가 있는지는 해당 보석의 설명을 확인하세요."
  },
  {
    "question": "사진만 있어도 오팔 펜던트 주문 상담이 가능한가요?",
    "answer": "원하는 색과 크기, 체인 포함 예산이 있으면 디자인 상담을 시작할 수 있습니다. 가지고 있는 보석의 구조가 불분명하면 정면·옆면 사진과 구입 자료를 함께 보내 주세요. 최종 세팅 가능 여부와 금액은 보석 상태를 확인한 뒤 정합니다."
  }
]
const quickAnswers = [
  "더블릿과 트리플릿은 얇은 오팔층을 받침에 붙여 넓은 정면의 색을 즐길 수 있게 만든 보석입니다. 견적서에서 오팔층과 받침, 투명 덮개의 유무를 먼저 확인하세요.",
  "접합석의 전체 무게에는 받침과 덮개가 들어갑니다. 캐럿당 가격으로 바로 순위를 매기기보다, 같은 구조끼리 정면 치수와 색의 밝기·분포를 비교하세요.",
  "완성 펜던트의 금액이라면 금의 함량과 테두리, 체인 포함 여부도 맞춰 보세요. 보석만의 가격과 목걸이를 실제로 착용하기까지 드는 총액은 각각 물어볼 수 있습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "견적서에 적힌 통오팔·더블릿·트리플릿은 무슨 뜻일까요?",
    "paragraphs": [
      "오팔 펜던트 두 개가 정면에서는 비슷해도 옆면은 다를 수 있습니다. 얇은 오팔층에 어두운 받침을 붙이면 정면에서 색이 또렷해 보일 수 있고, 위에 둥근 투명 덮개를 더하면 볼록한 윗면을 만들 수 있습니다. 어느 부분까지 오팔인지 이해하려면 상품명에 적힌 구조를 먼저 읽어 보세요.",
      "아래 표의 통오팔은 접합하지 않고 한 덩이의 오팔을 연마한 경우를 뜻합니다. 볼더 오팔처럼 오팔이 생긴 원래 바위가 함께 남아 있는 경우는 판매처에 자연적으로 이어진 부분인지 별도로 물어보세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "판매 표기",
        "정면에서 옆면까지의 구성",
        "가격 비교 전 물어볼 것"
      ],
      "rows": [
        [
          "통오팔(비접합)",
          "오팔 자체를 연마한 윗면과 몸체",
          "보석의 가로·세로·높이와 상태"
        ],
        [
          "더블릿(doublet)",
          "위쪽 오팔층과 아래쪽에 붙인 받침",
          "오팔층의 옆모습과 받침 재료"
        ],
        [
          "트리플릿(triplet)",
          "투명 덮개, 오팔층, 받침",
          "덮개의 재료와 세 층 전체의 높이"
        ]
      ]
    }
  },
  {
    "title": "같은 1캐럿이면 보석값을 나란히 비교해도 될까요?",
    "paragraphs": [
      "예를 들어 통오팔과 트리플릿에 모두 1캐럿이라고 적혀 있다고 해보세요. 트리플릿을 통째로 잰 무게에는 색을 내는 얇은 층 외에 투명 덮개와 받침도 들어갑니다. 이 숫자만으로 두 제품에 같은 양의 오팔이 들어갔다고 계산하면 비교의 출발점이 어긋납니다.",
      "목에 걸었을 때 보이는 크기가 중요하다면 정면의 가로와 세로를 mm 단위로 받아 보세요. 예를 들어 두 후보가 모두 8×6mm라면 같은 조명에서 살짝 기울인 영상을 요청하세요. 색이 어느 방향에서 살아나는지, 원하는 색이 중앙에 모였는지 가장자리에도 보이는지를 비교하기 좋습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "뒷면에 어두운 돌이 보이면 더블릿일까요?",
    "paragraphs": [
      "천연 볼더 오팔은 색을 띠는 오팔이 자라난 모암과 이어진 채 연마되기도 합니다. 더블릿은 사람이 받침을 붙인 구조입니다. 뒷면이 갈색 또는 검게 보인다는 공통점만으로 둘을 구분하거나 가격을 판단하기는 어렵습니다.",
      "특히 금 테두리가 옆면을 덮거나 뒷판이 막힌 펜던트는 사진에서 경계가 잘 보이지 않습니다. 판매처에 접합 여부와 받침 재료를 물어보고, 가능하면 세팅 전 옆면 사진이나 보석 설명을 함께 받아 두세요. 답을 받기 전에는 견적 메모에 ‘구조 확인 전’이라고 적어 두면 됩니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "가격 차이가 보석에서 생겼는지 확인하는 법",
    "paragraphs": [
      "먼저 같은 구조의 후보끼리 보석만 놓고 보세요. GIA는 오팔의 품질을 볼 때 바탕색, 보는 각도에 따라 나타나는 색의 밝기와 무늬, 투명도와 상태 등을 살핍니다. 정면 크기가 비슷해도 돌을 돌렸을 때 색이 선명하게 보이는 범위가 달라지면 선택할 이유도 달라집니다.",
      "다음으로 펜던트 조건을 맞추세요. 한 견적은 14K 펜던트 단품이고 다른 견적은 체인까지 포함한 목걸이라면, 각 판매처에 펜던트 단품 금액과 원하는 길이의 체인을 포함한 총액을 요청하세요. 이때 테두리 뒷면까지 금으로 감싸는지도 함께 보면 완성품 가격 차이를 더 쉽게 읽을 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 오팔 펜던트 견적을 문의할 때",
    "paragraphs": [
      "“정면이 8×6mm 안팎이고 푸른빛이 보이는 타원형 펜던트를 원합니다. 예산은 체인을 포함한 기준입니다. 제안해 주실 보석이 접합석인지, 펜던트만 맞출 때는 얼마인지도 알고 싶습니다.” 원하는 색과 크기, 총액에 포함할 항목을 이렇게 적어 주시면 상담을 시작하기 좋습니다.",
      "이미 오팔을 가지고 있다면 정면·옆면 사진과 구입 당시 설명을 함께 보내 주세요. 귀족에서는 실물 상태와 구조를 살펴 제작 가능한 테두리와 견적을 안내합니다. 새 주문제작은 최소 3주이며, 보석 수급이 필요한 경우에는 희망 수령일까지 가능한지도 함께 확인하세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "상품명의 ‘천연 오팔’이라는 표현만으로 접합 여부까지 알 수는 없습니다. 천연 오팔층을 사용한 더블릿이나 트리플릿도 있으므로 보석 전체의 구조를 확인하세요.",
  "예시의 캐럿과 치수는 비교 방법을 설명하기 위한 값입니다. 접합석에 고정 할인율을 적용해 통오팔 가격을 역산하기보다는 실제 후보별로 견적을 받아 보세요."
]
const relatedLinks = [
  {
    "to": "/guide/opal-types-guide",
    "label": "블랙·화이트·볼더 오팔의 차이",
    "description": "바탕색과 모암에 따른 오팔 종류를 살펴보세요."
  },
  {
    "to": "/guide/opal-hardness-daily-wear-care",
    "label": "오팔을 일상에서 착용하고 관리하는 법",
    "description": "펜던트와 귀걸이를 착용할 때 주의할 점을 확인하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "오팔 사진과 원하는 디자인으로 펜던트 제작 가능 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '오팔 가격, 더블릿·트리플릿은 어떻게 비교할까?'
const gmArticleLead = '오팔 가격은 먼저 보석이 한 덩이인지, 얇은 오팔에 다른 재료를 붙인 접합석인지 확인한 뒤 비교하세요. 더블릿은 오팔층과 받침을 붙인 두 겹이고, 트리플릿은 위에 투명한 덮개까지 올린 세 겹입니다. 두 제품의 캐럿이 같아도 그 무게에서 오팔이 차지하는 몫은 다를 수 있습니다.'
const gmArticleCategory = '가격'
const gmArticleKeyword = '오팔 가격'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '오팔 펜던트 구성별 견적 상담'
const gmHeroAlt = '금빛 테두리의 타원형 오팔 펜던트와 종이 위에 놓인 푸른빛 오팔'
const gmHeroCaption = '오팔 펜던트와 세팅 전 보석의 AI 생성 예시입니다. 실제 보석의 접합 여부는 판매 설명과 실물로 확인하세요.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '접합 오팔의 구조와 품질 비교 항목은 미국보석연구소(GIA)의 오팔 품질 안내를, 볼더 오팔의 모암 설명은 GIA의 호주 산지 연구를 참고했습니다. 제작 기간은 귀족 주문제작 기준입니다.'
const gmSources = [
  {
    "label": "GIA · 오팔 품질과 접합석의 구조",
    "url": "https://www.gia.edu/opal-quality-factor",
    "note": "더블릿은 오팔층과 받침을 접합하며, 트리플릿은 투명한 덮개를 더합니다. 색의 분포와 무늬 등도 품질 평가에 반영됩니다."
  },
  {
    "label": "GIA · 호주 볼더 오팔의 형성",
    "url": "https://www.gia.edu/gems-gemology/winter-2015-splendor-outback-australia-opal-fields",
    "note": "천연 볼더 오팔의 모암은 오팔이 생긴 자리에서 자연스럽게 이어진 바위입니다."
  },
  {
    "label": "귀족 · 주얼리 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "귀족은 디자인과 소재를 확인해 견적을 안내하며 새 주문제작 기간을 최소 3주로 안내합니다."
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
