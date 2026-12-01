<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/turquoise-bracelet-matrix-treatment'
const pageTitle = '터키석 팔찌, 검은 무늬와 안정화 처리 보는 법 | 귀족'
const pageDescription = '터키석 팔찌에 보이는 검은 선은 무엇일까요? 매트릭스 무늬와 안정화·염색 표기를 읽고, 12월 탄생석 팔찌를 주문할 때 실제로 세팅할 돌을 확인하는 방법입니다.'
const ogImage = `${siteConfig.url}/Image/guide/turquoise-bracelet-matrix-treatment-hero.webp`
const publishedAt = '2026-12-02'
const updatedAt = ''
const faqItems = [
  {
    "question": "무늬가 없는 터키석도 천연일 수 있나요?",
    "answer": "네. 고른 푸른색을 띠고 매트릭스가 보이지 않는 천연 터키석도 있습니다. 무늬의 유무만으로 소재를 판별할 수는 없습니다."
  },
  {
    "question": "안정화 터키석이면 염색한 건가요?",
    "answer": "안정화는 강도 등을 보완하는 처리이고 염색은 색을 더하는 처리입니다. 안정화 표기가 있다면 그 돌에 염색도 했는지 별도로 확인하세요."
  },
  {
    "question": "터키석을 12월 탄생석 선물로 골라도 되나요?",
    "answer": "네. GIA가 소개하는 12월 탄생석에는 터키석, 탄자나이트, 지르콘이 있습니다. 푸른 바탕의 색과 무늬가 주인공인 팔찌를 선호한다면 터키석을 비교해 보세요."
  },
  {
    "question": "원석 사진과 완성품에서 무늬가 달라 보일 수 있나요?",
    "answer": "같은 돌도 세팅 방향과 금테가 덮는 가장자리에 따라 보이는 무늬가 달라집니다. 고른 돌에 번호를 붙이고 손목 위에서 보고 싶은 방향을 표시해 주세요."
  },
  {
    "question": "터키석 팔찌 제작 문의에는 어떤 사진이 좋나요?",
    "answer": "좋아하는 무늬 사진과 평소 편하게 차는 팔찌 사진을 보내 주세요. 원하는 중심석 크기, 손목 둘레와 수령 희망일을 알려 주시면 최소 3주 기준으로 가능 범위를 상담합니다."
  }
]
const quickAnswers = [
  "매트릭스는 터키석에 남은 주변 암석의 흔적입니다. 가는 선이 그물처럼 이어지면 스파이더웹 무늬라고 부르기도 합니다.",
  "안정화는 다공성 터키석에 수지 등을 넣어 단단하게 하는 처리입니다. 염색 여부는 별도로 물어보세요. 천연 터키석이라는 설명만으로 처리 이력까지 알 수는 없습니다.",
  "한 알을 세팅하는 팔찌라면 후보석에 번호를 붙인 사진을 요청하세요. 고른 돌의 실측 크기와 체인에 연결할 방향까지 남겨 두면 주문할 때 무늬가 바뀌는 혼선을 줄일 수 있습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "검은 선이 있는 돌과 하늘색이 고른 돌, 어느 쪽이 좋을까요?",
    "paragraphs": [
      "가는 선이 한쪽으로 흐르면 시선이 그 선을 따라가고, 바탕색이 고르면 타원형이나 둥근 금테의 윤곽이 눈에 들어옵니다. 대표 이미지의 두 팔찌를 손목에 얹는다고 생각해 보세요. 평소 차는 시계 옆에 파란색 한 점을 더하고 싶은지, 돌의 무늬 자체를 가까이 보고 싶은지에 따라 고를 알이 달라집니다.",
      "미국보석연구소(GIA)는 터키석의 품질을 살필 때 색, 질감, 매트릭스 유무를 함께 봅니다. 시장에서는 고른 중간 농도의 푸른색이 높은 평가를 받지만 그물처럼 퍼진 무늬를 찾는 사람도 있습니다. 검은 선의 개수를 세기보다 실제 후보 두 알을 같은 조명에서 나란히 보는 편이 취향을 정하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "안정화와 염색은 주문서에서 어떻게 확인하나요?",
    "paragraphs": [
      "상품명에 ‘천연석’이라고 쓰여 있는데 상세 설명에는 ‘안정화’라고 적혀 있을 수 있습니다. 땅에서 나온 터키석에도 수지를 넣어 강도를 보완할 수 있기 때문입니다. 염료로 색을 더했는지는 다른 질문입니다. “이 돌은 어떤 소재이며 안정화와 염색 중 확인된 처리는 무엇인가요?”라고 두 항목을 짚어 물어보세요.",
      "판매자가 확인한 범위를 주문서에 남겨 달라고 해보세요. 상세 사진은 무늬를 고르는 데 좋고, 처리 표기는 보석 상태와 관리법을 이해하는 데 쓰입니다. 공급처가 처리 여부를 확인해 주지 못한다면 미확인으로 기록하고, 무처리가 선물의 조건이라면 그 조건을 확인할 수 있는 후보를 요청하세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "구매할 때 본 표현",
        "알 수 있는 내용",
        "추가로 물어볼 것"
      ],
      "rows": [
        [
          "스파이더웹",
          "거미줄처럼 보이는 무늬를 가리키는 표현",
          "실제로 받을 알의 정면 사진"
        ],
        [
          "안정화 처리",
          "돌의 강도 등을 보완하기 위한 처리를 했다는 설명",
          "사용한 처리 방법과 염색 여부"
        ],
        [
          "터키석 컬러",
          "청록 계열의 색을 가리킬 수 있는 표현",
          "보석의 실제 소재명과 처리 표기"
        ]
      ]
    }
  },
  {
    "title": "사진 속 무늬를 그대로 주문할 수 있나요?",
    "paragraphs": [
      "디자인을 보여주는 대표 사진과 주문에 쓸 돌의 사진을 구별하세요. 같은 크기의 터키석도 선이 갈라지는 위치와 바탕색이 다를 수 있습니다. “사진과 비슷한 색”으로 주문하는지, 여러 후보 중 사진 속 한 알을 지정하는지에 따라 받을 팔찌의 인상이 달라집니다.",
      "예를 들어 가로 10mm, 세로 8mm인 타원형 돌을 골랐다면 10mm인 쪽을 체인과 나란히 둘지 먼저 정하세요. 마음에 드는 무늬가 가장자리에 있다면 금테에 얼마나 가려질지도 물어보세요. 알 번호, 위쪽 방향, 금테를 씌운 뒤 보일 면적을 한 장에 표시하면 상담 내용을 다시 확인하기 편합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "터키석 팔찌를 손목시계와 함께 차도 될까요?",
    "paragraphs": [
      "손목을 돌릴 때 시계 케이스나 다른 팔찌가 터키석 표면을 반복해서 치는지 보세요. 자주 닿는다면 서로 다른 손목에 차는 방법이 간단합니다. 팔찌가 자꾸 돌아간다면 단순히 체인을 짧게 주문하기 전에 중심 장식의 무게와 손목에서 놓이는 자리를 함께 살펴보세요.",
      "터키석은 화장품이나 땀 등에 색이 달라질 수 있습니다. 핸드크림은 팔찌를 풀고 바르세요. GIA가 안내하는 세척 방법은 미지근한 비눗물이며, 스팀이나 초음파 세척은 피해야 합니다. 접착 부품이나 줄이 있는 제품은 완성품에 맞는 세척법도 함께 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 12월 탄생석 팔찌를 맞출 때",
    "paragraphs": [
      "“푸른 바탕에 가는 갈색 선이 한두 줄 보이는 터키석을 찾습니다. 금 체인 가운데에 한 알만 가로로 넣고 싶어요. 후보석의 정면 사진과 크기, 안정화나 염색에 대해 확인된 내용을 함께 볼 수 있을까요?” 원하는 무늬와 확인하고 싶은 처리 내역을 같이 전하면 후보석을 고르기 수월합니다.",
      "여기에 손목 둘레, 편하게 차는 팔찌 길이, 희망 예산과 선물 날짜를 덧붙여 주세요. 귀족 주문제작은 최소 3주가 필요합니다. 원하는 무늬의 돌을 확보할 수 있는지와 실제 치수를 먼저 확인한 뒤 체인, 금테, 수령 일정을 안내합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "검은 선이 벌어져 보이거나 표면 상태가 걱정될 때는 옆면 사진과 실물 확인을 요청하세요. 사진에 보이는 무늬만으로 손상 여부를 확정하기 어렵습니다.",
  "퇴색 여부를 확인하려고 용제나 열을 가하면 표면과 처리 부위가 손상될 수 있습니다. 처리 이력은 판매 내역이나 해당 보석의 감별 자료로 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/gemstone-grading-vs-identification-report",
    "label": "감별 자료에서 보석명 확인하기",
    "description": "보석의 소재와 처리 표기를 읽을 때 참고하세요."
  },
  {
    "to": "/guide/bracelet-size-measuring-guide",
    "label": "손목 둘레와 팔찌 길이 재기",
    "description": "중심 장식에 어울리는 착용 여유를 정해 보세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "참고 사진과 희망 수령일로 제작 가능 범위를 확인하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '터키석 팔찌, 검은 무늬와 안정화 처리 보는 법'
const gmArticleLead = '터키석 팔찌의 갈색이나 검은 선은 터키석이 자란 주변 암석의 흔적인 매트릭스일 수 있습니다. 선의 모양만으로 균열이나 처리 여부를 판별하기는 어렵습니다. 마음에 드는 무늬는 실제로 세팅할 돌의 사진에서 고르고, 안정화나 염색 여부는 그 돌에 대해 판매자가 확인한 내역을 요청하세요.'
const gmArticleCategory = '소재·보석'
const gmArticleKeyword = '터키석 팔찌'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '터키석 팔찌 제작 상담'
const gmHeroAlt = '금빛 체인에 타원형 돌을 하나씩 물린 두 팔찌. 위는 고른 하늘색이고 아래는 청록색 위에 갈색 무늬가 보인다.'
const gmHeroCaption = '무늬를 비교하는 AI 생성 디자인 예시입니다. 위쪽 돌은 푸른색이 고르고, 아래쪽 돌에는 갈색 선이 가지처럼 뻗어 있습니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '터키석의 매트릭스와 색, 수지 처리·염색, 세척법은 미국보석연구소(GIA) 자료를 참고했습니다. 본문의 돌 치수와 문의 문구는 주문 예시입니다.'
const gmSources = [
  {
    "label": "GIA — 터키석 품질 요소",
    "url": "https://www.gia.edu/turquoise-quality-factor",
    "note": "색, 질감, 매트릭스 유무를 살피며 주변 암석의 흔적이 거미줄 무늬를 이루기도 합니다."
  },
  {
    "label": "GIA — 12월 탄생석과 터키석 처리",
    "url": "https://www.gia.edu/birthstones/december-birthstones",
    "note": "터키석의 외관과 내구성을 개선하기 위한 염색 또는 에폭시·아크릴 수지 처리 사례를 설명합니다."
  },
  {
    "label": "GIA — 터키석 관리와 세척",
    "url": "https://www.gia.edu/turquoise-care-cleaning",
    "note": "화장품이나 땀으로 변색될 수 있으며 미지근한 비눗물을 사용하고 스팀·초음파를 피하도록 안내합니다."
  },
  {
    "label": "귀족 — 종로 주얼리 주문제작",
    "url": "https://noblessegold.com/custom",
    "note": "사진과 사양으로 제작 가능 범위를 상담하며 제작은 최소 3주 기준입니다."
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
