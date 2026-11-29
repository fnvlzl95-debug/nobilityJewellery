<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-necklace-removable-enhancer-pendant'
const pageTitle = '진주 목걸이에 탈부착 펜던트를 달 수 있을까? | 귀족'
const pageDescription = '진주 목걸이에 탈부착 펜던트를 달고 싶다면 알 사이 간격, 여닫는 고리의 폭, 잠금 위치를 확인하세요. 인핸서 고리의 치수를 읽고 기존 목걸이로 제작 상담하는 방법입니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-necklace-removable-enhancer-pendant-hero.webp`
const publishedAt = '2026-11-30'
const updatedAt = ''
const faqItems = [
  {
    "question": "인핸서와 일반 펜던트의 차이는 무엇인가요?",
    "answer": "인핸서는 펜던트 위쪽 고리를 열고 목걸이 중간에 걸 수 있습니다. 고리가 막힌 펜던트는 일반적으로 목걸이 끝을 고리에 통과시켜 연결합니다."
  },
  {
    "question": "진주가 8mm면 8mm 고리를 주문하면 되나요?",
    "answer": "알 사이에 거는 디자인에서는 진주 지름과 고리 크기를 일대일로 맞추지 않습니다. 두 알 사이의 틈, 그 자리에 들어갈 고리 옆폭, 매듭을 감싸는 안쪽 공간을 확인하세요."
  },
  {
    "question": "알 사이에 매듭이 없어도 사용할 수 있나요?",
    "answer": "매듭 유무만으로 결정하기 어렵습니다. 줄을 당기지 않은 상태에서 고리가 들어가고, 닫을 때 줄이나 옆 진주를 누르지 않는지 확인해야 합니다."
  },
  {
    "question": "진주 목걸이 줄을 꼭 다시 꿰야 하나요?",
    "answer": "기존 줄이 건전하고 원하는 위치에 맞는 개폐형 고리가 있다면 다시 꿰지 않고 장식을 달 수 있습니다. 실이 닳았거나 공간이 부족하면 실물을 보고 가능한 방식을 정합니다."
  },
  {
    "question": "주문제작 상담 전에 무엇을 준비하나요?",
    "answer": "진주 목걸이 가운데와 펜던트 뒷면 사진, 원하는 착용 위치, 예산과 희망 수령일을 알려 주세요. 귀족은 최소 3주를 기준으로 사양 확인 후 수령 일정을 안내합니다."
  }
]
const quickAnswers = [
  "목걸이 양 끝을 풀지 않고 장식을 갈아 끼우려면 펜던트 위쪽 고리 자체가 열리는지 보세요. 열린 상태와 잠근 상태의 옆면 사진이 있으면 구조를 확인하기 쉽습니다.",
  "진주 알 지름만으로 호환을 판단하기 어렵습니다. 알 사이로 들어갈 금속의 폭, 닫힌 고리 안의 공간, 잠금부가 움직이는 자리를 함께 봐야 합니다.",
  "기존 펜던트를 살리고 싶다면 진주 목걸이와 펜던트 뒷면을 같이 보여 주세요. 펜던트의 연결부에 새 고리를 달 수 있는지부터 확인합니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "인핸서 고리는 어디가 열리나요?",
    "paragraphs": [
      "보통의 막힌 펜던트 고리에는 체인의 끝장식을 밀어 넣습니다. 인핸서는 펜던트 위의 고리 한쪽을 열어 목걸이 중간에 걸고 닫습니다. 아침에는 진주 한 줄만 착용하고 저녁에는 중앙에 금 장식 하나를 더하고 싶은 분이 찾는 구조입니다.",
      "상품 정면에서 고리가 매끈하게 보여도 뒤쪽에 경첩과 걸쇠가 숨어 있을 수 있습니다. 사진을 요청할 때는 “목 뒤 잠금장치 말고, 펜던트 맨 위의 작은 고리를 연 모습을 보여 주세요”라고 하면 확인할 부위가 분명해집니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "고리 치수에서 어떤 숫자를 봐야 할까요?",
    "paragraphs": [
      "리오그란데의 한 개폐형 고리는 바깥 치수가 8.3×5.8mm, 안쪽 공간이 5.3×3.8mm입니다. 둘 다 같은 부품을 잰 값입니다. 안쪽 공간은 고리를 잠갔을 때 줄이 머무를 자리이고, 두 진주 사이로 실제 들어가야 하는 금속 부분의 폭은 또 다른 치수입니다.",
      "판매자에게 자를 댄 정면 사진만 받았다면, 고리의 옆면과 벌어진 입구도 요청하세요. 경첩이 돌아가거나 걸쇠가 맞물리는 동안 진주가 바로 옆에 있어도 끝까지 닫을 여유가 있는지 확인하는 데 필요합니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "확인할 부분",
        "어떻게 확인하나요?",
        "무엇을 결정하나요?"
      ],
      "rows": [
        [
          "진주 알 사이",
          "줄을 당기지 않고 원하는 위치를 근접 촬영",
          "고리가 들어갈 자리"
        ],
        [
          "고리의 옆폭과 안쪽 공간",
          "옆면 치수와 닫힌 상태의 내경 확인",
          "매듭을 누르지 않고 걸리는지"
        ],
        [
          "잠금부와 경첩",
          "열었을 때와 닫았을 때를 같은 방향에서 비교",
          "인접한 알에 걸리지 않고 잠기는지"
        ]
      ]
    }
  },
  {
    "title": "알이 촘촘한 진주 목걸이에도 달 수 있나요?",
    "paragraphs": [
      "목걸이를 손으로 팽팽하게 당겨서만 틈이 보인다면 그 간격을 주문 치수로 쓰기 어렵습니다. 진주를 밀어 벌리거나 금속 끝으로 사이를 파고들지 말고, 자연스럽게 늘어뜨린 상태에서 찍은 사진을 보내세요. 진주는 긁힘에 주의해야 하므로 고리 모서리가 양쪽 알을 계속 문지르는 자리도 살펴봅니다.",
      "오래 착용한 목걸이라면 실이 보이는 이유도 확인하세요. 원래 있는 매듭과 사용하면서 느슨해진 실은 사진에서 비슷해 보일 수 있습니다. 실이 보풀처럼 일어났거나 특정 구간만 벌어져 있다면 장식을 걸기 전에 줄 상태부터 확인하는 편이 좋습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "가지고 있는 펜던트를 그대로 쓸 수 있을까요?",
    "paragraphs": [
      "펜던트를 뒤집고 위쪽 고리가 몸체와 한 덩어리인지, 작은 연결링에 매달려 움직이는지 보세요. 연결링이 있으면 그 자리에 인핸서를 연결할 수 있는지 상담할 수 있습니다. 고리가 몸체와 붙어 있으면 원형을 보존하면서 덧고리를 쓸 수 있는지부터 검토합니다.",
      "고리 하나를 덧대면 장식이 그만큼 아래로 내려오고 정면을 향하는 방향이 달라질 수 있습니다. 좋아하는 펜던트라면 목걸이에 걸고 싶은 방향으로 나란히 놓아 사진을 찍으세요. 견적에서는 기존 펜던트를 쓰는 비용과 새 장식까지 제작하는 비용을 구별하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 탈부착 펜던트를 맞출 때 보낼 사진",
    "paragraphs": [
      "“가족에게 받은 진주 목걸이 가운데에 이 물방울 펜던트를 걸고 싶습니다. 목걸이 줄은 그대로 쓰고 싶고 장식만 뗄 수 있으면 좋겠습니다.” 이 문장에 목걸이 전체, 걸고 싶은 두 알 사이, 펜던트 뒤쪽 연결부 사진을 붙이면 어느 부품을 새로 만들지 이야기할 수 있습니다.",
      "진주 목걸이와 금 체인에 번갈아 달고 싶다면 체인도 함께 보여 주세요. 한 고리로 두 줄 모두에 안정적으로 걸 수 있는지는 각 줄에서 닫히는 자리와 착용 방향을 보고 판단합니다. 귀족 주문제작은 최소 3주가 필요하며, 보유 제품과 희망 수령일을 확인해 제작 가능 범위와 일정을 안내합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "진주에 닿는 금속 가장자리와 매듭이 잠금부에 걸리는지 확인하세요. 저항이 느껴지면 억지로 잠그지 말고 위치와 치수를 다시 살펴보세요.",
  "제품 사양에 쓰인 고리 크기가 외경인지 안쪽 공간인지 확인하세요. 본문에 든 치수는 특정 부품 한 개의 예시입니다."
]
const relatedLinks = [
  {
    "to": "/guide/gold-pendant-only-custom-cost",
    "label": "펜던트 단품 견적 확인",
    "description": "보유 목걸이를 쓸 때 견적 범위를 정리하세요."
  },
  {
    "to": "/guide/pearl-necklace-restringing",
    "label": "오래된 진주 목걸이 줄 점검",
    "description": "알 사이가 벌어진 목걸이의 줄 상태를 살펴보세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "참고 사진과 원하는 착용 방법으로 제작 범위를 확인하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '진주 목걸이에 탈부착 펜던트를 달 수 있을까?'
const gmArticleLead = '진주 알 사이에 고리가 들어갈 자리가 있고 줄이나 매듭을 끼우지 않고 잠긴다면, 기존 목걸이에 탈부착 펜던트를 달 수 있습니다. 이때 쓰는 인핸서(enhancer)는 옆이나 뒤가 열리는 펜던트 고리입니다. 먼저 목걸이를 자연스럽게 내려놓고 장식을 걸고 싶은 두 알 사이를 살펴보세요.'
const gmArticleCategory = '주문'
const gmArticleKeyword = '탈부착 펜던트'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '진주 목걸이 탈부착 펜던트 제작 상담'
const gmHeroAlt = '흰 진주 두 알 사이의 매듭에 여닫는 금빛 고리와 물방울 장식이 걸린 예시'
const gmHeroCaption = '진주 두 알 사이에 금빛 물방울 장식을 건 AI 생성 디자인 예시입니다. 실제 목걸이의 매듭과 고리가 닿는 자리는 실물에서 확인하세요.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '개폐형 고리의 작동 방식과 치수 예시는 리오그란데의 부품 사양, 진주 표면의 긁힘 주의사항은 미국보석연구소(GIA) 자료를 참고했습니다.'
const gmSources = [
  {
    "label": "Rio Grande — 여닫는 목걸이 인핸서",
    "url": "https://www.riogrande.com/product/14k-yellow-gold-hinged-necklace-enhancer/676825GP/",
    "note": "경첩이 달린 고리를 열어 기존 목걸이 또는 비드 줄에 장식을 연결합니다. 예시 부품은 외형 8.3×5.8mm, 내부 5.3×3.8mm입니다."
  },
  {
    "label": "GIA — 진주 관리와 세척",
    "url": "https://www.gia.edu/pearl-care-cleaning",
    "note": "긁히기 쉬운 진주 표면의 특성을 설명합니다."
  },
  {
    "label": "귀족 — 종로 주얼리 주문제작",
    "url": "https://noblessegold.com/custom",
    "note": "희망 사양과 사진을 확인해 제작 가능 범위를 상담하며 주문제작은 최소 3주입니다."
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
