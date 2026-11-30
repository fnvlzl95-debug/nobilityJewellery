<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/princess-cut-diamond-kite-setting'
const pageTitle = '프린세스컷 반지, 카이트 세팅으로 맞추려면? | 귀족'
const pageDescription = '프린세스컷 다이아를 45도 돌린 카이트 세팅의 정면 폭과 꼭짓점 보호 방식을 살펴보세요. 같은 돌로 두 방향을 비교하고 종로에서 반지를 주문할 때 필요한 사진과 치수를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/princess-cut-diamond-kite-setting-hero.webp`
const publishedAt = '2026-12-01'
const updatedAt = ''
const faqItems = [
  {
    "question": "카이트 세팅을 하려면 다이아를 다시 깎아야 하나요?",
    "answer": "정사각 다이아를 45도 돌려 물리는 디자인은 세팅 방향으로 구현합니다. 보유석의 상태와 치수에 맞춰 새 받침이 필요한지 상담하세요."
  },
  {
    "question": "카이트컷과 카이트 세팅은 같은 뜻인가요?",
    "answer": "카이트컷은 연 모양으로 연마한 돌의 형태를 가리킬 수 있고, 카이트 세팅은 보석을 반지에 얹는 방향을 설명합니다. 원하는 돌의 외곽과 배치를 함께 보여 주세요."
  },
  {
    "question": "45도 돌리면 다이아가 실제로 커지나요?",
    "answer": "같은 돌의 중량과 면적은 그대로입니다. 정사각형에서 좌우 최대 폭을 재는 기준이 한 변에서 대각선으로 바뀌므로 손가락을 가로지르는 길이가 달라집니다."
  },
  {
    "question": "네 꼭짓점에 모두 같은 발을 쓸 수 있나요?",
    "answer": "디자인 시안에서 네 모퉁이의 발 모양을 맞출 수 있지만, 실제 금속이 덮을 범위는 돌의 윤곽과 모서리 상태에 따라 결정합니다."
  },
  {
    "question": "프린세스컷 반지 주문제작은 언제 문의하면 되나요?",
    "answer": "귀족 주문제작은 최소 3주가 필요합니다. 희망 수령일과 보유석 유무를 알려 주시면 보석 준비와 세팅 확정을 반영해 일정을 상담합니다."
  }
]
const quickAnswers = [
  "정사각형 프린세스컷을 카이트 세팅하면 위아래 꼭짓점은 손끝과 손등을, 좌우 꼭짓점은 옆 손가락을 향합니다. 같은 돌로도 두 가지 정면 실루엣을 비교할 수 있습니다.",
  "한 변이 5mm인 정사각형의 대각선은 약 7.1mm입니다. 45도 돌리면 좌우 끝 사이가 넓어 보이지만 보석의 면적과 캐럿은 그대로입니다.",
  "프린세스컷의 뾰족한 모퉁이는 보호가 필요한 부분입니다. 정면 도안에 원하는 방향을 표시한 다음 각 꼭짓점을 금속이 어떻게 감싸는지 옆면에서도 확인하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "사진에서 컷과 세팅 방향을 어떻게 구분할까요?",
    "paragraphs": [
      "대표 사진에서 밴드를 가로선 삼아 보세요. 왼쪽 반지는 중심석의 아래쪽 변 전체가 밴드와 나란합니다. 오른쪽 반지는 그 자리에 꼭짓점 하나가 내려옵니다. 중심석의 네 변 길이가 같은 정사각형이어도 밴드에 어느 방향으로 얹는지에 따라 이처럼 인상이 달라집니다.",
      "주문할 때 “카이트컷” 한 단어만 적으면 처음부터 연 모양으로 연마한 길쭉한 보석을 원하는 것으로 해석될 수도 있습니다. 사진 속 정사각 다이아가 마음에 들었다면 “프린세스컷 한 알을 돌려서 꼭짓점이 손끝을 향하게 해 주세요”라고 적어 보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "같은 다이아가 손가락에서 더 넓어 보이는 이유",
    "paragraphs": [
      "5×5mm 정사각형 종이 한 장을 잘라 손가락 위에 놓아 보세요. 한 변을 반지 밴드와 나란히 놓으면 좌우 폭은 5mm입니다. 종이를 45도 돌리면 좌우로 가장 먼 지점이 서로 마주 보는 꼭짓점이 됩니다. 이때 폭은 5×√2, 약 7.1mm입니다. 위아래 길이도 같은 만큼 달라집니다.",
      "이 계산은 모서리가 뾰족한 정사각형을 위에서 본 예시입니다. 실제로 주문할 때에는 보석의 가로·세로 치수와 모퉁이 모양을 확인하고, 금속 발까지 포함한 완성 폭을 따로 요청하세요. 두 시안을 화면에 같은 배율로 띄우면 확대율에 속지 않고 선택할 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "비교할 항목",
        "변이 밴드와 나란할 때",
        "45도 돌려 세팅할 때"
      ],
      "rows": [
        [
          "손끝을 향하는 부분",
          "정사각형의 한 변",
          "정사각형의 한 꼭짓점"
        ],
        [
          "예시 보석의 좌우 폭",
          "한 변 5mm",
          "대각선 약 7.1mm"
        ],
        [
          "도안에 표시할 치수",
          "좌우 변 사이와 완성 폭",
          "좌우 꼭짓점 사이와 완성 폭"
        ]
      ]
    }
  },
  {
    "title": "꼭짓점은 얼마나 가리는 게 좋을까요?",
    "paragraphs": [
      "프린세스컷은 모퉁이가 뾰족합니다. 특히 카이트 방향에서는 위아래 끝이 밴드 선에서 도드라지므로, 디자인을 고를 때 금속 발이 끝부분을 어떻게 보호하는지도 보세요. V자 발은 꼭짓점을 양옆에서 감싸는 형태입니다. 정면 확대 도안에서는 금속이 보석 윤곽을 얼마나 덮는지 비교할 수 있습니다.",
      "금속이 거의 안 보이는 시안을 원하더라도 발의 크기를 사진 한 장으로 확정하기는 어렵습니다. 돌의 모서리 상태와 두께에 맞는 받침이 필요하기 때문입니다. 옆면 사진을 함께 놓고 보석 끝이 금속 밖으로 드러나는지, 손에 꼈을 때 어느 쪽이 옷에 닿기 쉬울지 짚어 보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "이미 가진 사각 다이아도 방향을 바꿀 수 있나요?",
    "paragraphs": [
      "보유석이라면 감정서의 가로·세로·깊이와 현재 반지의 정면·옆면 사진을 준비하세요. 원하는 변화가 중심석 방향뿐이어도, 기존 발과 받침은 지금의 모서리 위치에 맞춰져 있습니다. 기존 반지를 활용할 범위와 새 받침이 필요한지는 실물을 보고 판단합니다.",
      "함께 끼는 웨딩밴드가 있다면 두 반지를 나란히 놓은 사진도 도움이 됩니다. 손등 쪽 꼭짓점이 밴드 위로 지나갈 수 있는지, 그 아래 받침이 웨딩밴드의 모서리에 먼저 닿는지는 정면도만으로 읽기 어렵습니다. 평소 끼는 순서대로 놓고 옆에서 찍어 주세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 보낼 카이트 세팅 문의 예시",
    "paragraphs": [
      "“보유한 정사각 다이아의 꼭짓점이 손끝을 향하는 반지를 원합니다. 밴드는 민자로 하고 싶고, 네 모퉁이에는 작은 V자 발을 원합니다. 같은 돌로 변을 수평으로 놓았을 때와 돌렸을 때의 완성 폭을 비교할 수 있을까요?” 원하는 모양을 담은 사진에는 손끝 방향을 화살표로 표시해 주세요.",
      "아직 중심석을 고르지 않았다면 희망 예산과 손가락 위에서 보이길 원하는 폭부터 알려 주세요. 귀족 주문제작은 최소 3주가 필요합니다. 실제 중심석을 확보하거나 보유석 상태를 확인한 뒤 세팅 구조와 견적, 희망일에 맞춘 수령 가능 여부를 안내합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "대각선 계산에는 금속 발과 테두리가 포함되지 않습니다. 종이 모형으로 방향을 정한 뒤에는 실제 보석 치수로 그린 도안을 확인하세요.",
  "보유 반지의 보석을 손으로 돌려보면 발이 벌어지거나 돌이 손상될 수 있습니다. 방향 비교는 반지 정면 사진이나 종이 모형으로 하세요."
]
const relatedLinks = [
  {
    "to": "/guide/diamond-cut-shapes-guide",
    "label": "다이아몬드 컷별 윤곽 비교",
    "description": "원하는 중심석 형태를 사진과 대조하세요."
  },
  {
    "to": "/guide/ai-ring-design-existing-diamond-fit",
    "label": "보유 다이아 치수로 시안 맞추기",
    "description": "참고 이미지와 실제 보석의 치수를 함께 준비하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "보유석과 희망 디자인으로 견적을 상담하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '프린세스컷 반지, 카이트 세팅으로 맞추려면?'
const gmArticleLead = '카이트 세팅은 정사각형 다이아의 꼭짓점 하나가 손끝을 향하도록 돌려 물리는 방식입니다. 프린세스컷을 45도 돌리면 손가락 위에서 마름모 윤곽이 보입니다. 주문 전에 같은 크기의 돌을 두 방향으로 놓고, 손가락을 가로지르는 폭과 네 꼭짓점을 감싸는 금속의 모양을 비교하세요.'
const gmArticleCategory = '주문'
const gmArticleKeyword = '카이트 세팅'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '프린세스컷 카이트 세팅 제작 상담'
const gmHeroAlt = '금빛 반지 두 개에 정사각형 중심석을 각각 변이 수평인 방향과 꼭짓점이 위로 향하는 방향으로 놓은 예시'
const gmHeroCaption = '세팅 방향을 비교하는 AI 생성 예시입니다. 왼쪽은 다이아의 변이 밴드와 나란하고, 오른쪽은 꼭짓점 두 개가 밴드 양쪽을 향합니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '카이트 세팅의 방향은 리타니와 리사 로빈의 디자인 설명을, 프린세스컷 꼭짓점 보호는 미국보석연구소(GIA)의 다이아몬드 형태별 구매 안내를 참고했습니다. 도안 치수는 정사각형을 가정한 계산 예시입니다.'
const gmSources = [
  {
    "label": "Ritani — 카이트 세팅의 방향",
    "url": "https://www.ritani.com/blogs/education/what-is-a-kite-setting",
    "note": "정사각형 프린세스컷을 돌려 마름모 윤곽으로 보이게 하는 세팅을 소개합니다."
  },
  {
    "label": "Lisa Robin — 정사각 다이아를 45도 돌린 반지",
    "url": "https://lisarobinjewelry.com/products/zakari-diamond-engagement-ring",
    "note": "정사각 중심석을 45도 돌려 네 꼭짓점이 상하좌우를 향하게 한 제품 예시입니다."
  },
  {
    "label": "GIA — 다이아몬드 형태별 반지 선택법",
    "url": "https://4cs.gia.edu/en-us/blog/guide-diamond-shapes-engagement-rings/",
    "note": "프린세스컷은 각진 꼭짓점이 있으므로 이를 보호하는 세팅을 고려합니다."
  },
  {
    "label": "귀족 — 종로 주얼리 주문제작",
    "url": "https://noblessegold.com/custom",
    "note": "디자인·소재·희망 수령일로 제작 범위를 상담하며 최소 3주 기준으로 안내합니다."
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
