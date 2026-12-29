<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/pearl-stud-earring-reattachment'
const pageTitle = '진주 귀걸이 알 빠짐, 다시 붙일 수 있을까? | 귀족'
const pageDescription = '진주 귀걸이 알 빠짐 수리는 진주 구멍과 받침 안쪽의 짧은 핀 상태를 먼저 확인합니다. 원래 알을 다시 붙일 수 있는 경우와 부품 수리가 필요한 경우, 종로 귀족에 보낼 사진 3장을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/pearl-stud-earring-reattachment-hero.webp`
const publishedAt = '2026-12-29'
const updatedAt = ''
const faqItems = [
  {
    "question": "진주 귀걸이 알 빠짐 수리 비용은 어떻게 정하나요?",
    "answer": "원래 알과 받침을 그대로 쓸 수 있는지부터 봅니다. 짧은 핀을 고치거나 받침 또는 진주를 새로 맞춰야 한다면 부품값과 작업비를 나눠 문의하세요."
  },
  {
    "question": "진주에 작은 구멍이 있는데 깨진 건가요?",
    "answer": "받침의 핀을 끼우려고 한쪽에만 구멍을 낸 진주도 있습니다. 구멍 자체보다 입구에 금이 가거나 가장자리가 떨어져 나갔는지 살펴보세요."
  },
  {
    "question": "진주가 아직 붙어 있는데 빙글빙글 돌아갑니다. 빼야 하나요?",
    "answer": "직접 떼어내지 마세요. 착용을 멈추고 진주와 받침 사이가 보이는 사진을 찍어 고정 상태를 점검받으세요."
  },
  {
    "question": "진주 귀걸이를 다시 붙인 날 바로 착용해도 되나요?",
    "answer": "접착 방식과 굳는 시간에 따라 착용 가능 시점이 달라집니다. 찾으러 갈 때 언제부터 착용해도 되는지 따로 확인하세요."
  },
  {
    "question": "귀걸이 한쪽만 수리해도 두 개를 다 가져가야 하나요?",
    "answer": "가능하면 한 쌍을 함께 가져가세요. 수리한 뒤 진주 높이와 방향이 잘 맞는지 확인하거나 분실한 알의 색을 고르는 데 도움이 됩니다."
  }
]
const quickAnswers = [
  "떨어진 진주알은 금속 침에 긁히지 않도록 부드러운 주머니에 따로 넣어 보관하세요.",
  "받침 가운데 짧은 핀이 휘거나 부러졌다면 다시 붙이기 전에 핀 수리나 받침 교체가 필요한지 확인하세요.",
  "알을 잃어버렸다면 남아 있는 한쪽을 가져가세요. 새 진주를 고를 때 크기와 색, 광택을 비교할 기준이 됩니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "귀걸이 침은 그대로인데 진주만 떨어지는 이유",
    "paragraphs": [
      "사진 속 귀걸이를 왼쪽부터 살펴보세요. 긴 침은 귓불을 통과하고, 가운데 오목한 금속 받침은 진주를 받칩니다. 받침 오른쪽으로 짧게 나온 핀은 진주에 뚫어 둔 작은 구멍 안으로 들어갑니다.",
      "이 구조의 귀걸이는 짧은 핀과 접착제로 진주를 고정합니다. 그래서 귀 뒤에 뒷마개가 그대로 있고 긴 침도 온전한데 앞쪽 진주만 떨어질 수 있습니다. 금속 발이 진주를 둘러싼 디자인이라면 그 발이 벌어졌는지도 살펴야 합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "원래 진주를 다시 쓸 수 있는지 확인하는 법",
    "paragraphs": [
      "떨어진 알을 밝은 곳에 놓고 구멍 가장자리를 보세요. 구멍 입구에 금속 조각처럼 보이는 것이 있고 받침 한가운데는 핀이 보이지 않는다면 핀 일부가 안에 남았을 수 있습니다. 바늘로 파내지 말고 그 상태로 보여 주세요.",
      "핀과 구멍이 겉보기에는 온전해도 원래 자리에 진주가 바르게 앉는지 실물로 확인해야 합니다. 구멍 주변이 깨져 알이 한쪽으로 기울면 접착제만 더 발라도 받침과 진주 사이의 틈이 남을 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "눈에 보이는 상태",
        "먼저 확인할 부분",
        "상담할 작업"
      ],
      "rows": [
        [
          "진주와 핀이 모두 온전해 보임",
          "핀과 구멍이 잘 맞는지",
          "원래 알 재부착"
        ],
        [
          "핀이 휘거나 끝이 사라짐",
          "구멍 안에 남은 금속 조각",
          "핀 수리 또는 받침 교체"
        ],
        [
          "구멍 가장자리가 깨짐",
          "받침에 닿는 면과 균열 범위",
          "기존 진주 재사용 가능 여부"
        ],
        [
          "진주알을 잃어버림",
          "남은 한쪽과 받침 크기",
          "짝에 맞는 진주 한 알 교체"
        ]
      ]
    }
  },
  {
    "title": "순간접착제로 먼저 붙여도 될까요?",
    "paragraphs": [
      "수리를 맡길 생각이라면 떨어진 상태로 가져가는 편이 좋습니다. 핀이 부러진 줄 모르고 접착제를 넣으면 구멍 안의 조각을 확인하기 어려워집니다. 진주가 비스듬히 굳으면 다시 분리하는 작업도 필요할 수 있습니다.",
      "이미 붙였다면 억지로 돌려 빼지 마세요. 사용한 접착제 이름과 언제 붙였는지를 알려 주세요. 미국보석연구소(GIA)는 진주에 초음파 세척기나 스팀 세척기를 사용하지 않도록 안내합니다. 남은 자국도 그대로 두세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "진주 한 알을 잃어버렸다면 크기만 맞추면 될까요?",
    "paragraphs": [
      "예를 들어 원래 진주가 8mm라면 새로 고른 8mm 진주를 남은 한쪽과 나란히 놓고 보세요. 지름이 같아도 한쪽은 분홍빛이 돌고 다른 쪽은 크림색에 가깝거나, 빛이 비치는 모습이 서로 다를 수 있습니다.",
      "정면에서 색과 광택을 비교한 뒤 옆에서도 살펴보세요. 한쪽이 납작하면 같은 지름이라도 귀에 착용했을 때 앞으로 나오는 높이가 다릅니다. 원래 귀걸이와 비슷한 조합을 원한다면 멀쩡한 한쪽이 가장 좋은 비교 기준입니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 수리 문의할 때 필요한 사진 3장",
    "paragraphs": [
      "첫 사진은 멀쩡한 한쪽과 분리된 부품을 함께 놓고 찍습니다. 두 번째는 진주 구멍이 보이도록, 세 번째는 받침을 옆에서 비춰 짧은 핀이 보이도록 찍어 주세요. 작은 부품은 접은 천 위에 놓으면 굴러가지 않아 촬영하기 쉽습니다.",
      "“14K 진주 귀걸이에서 알만 떨어졌습니다. 진주와 받침은 모두 있고 접착제는 쓰지 않았습니다. 원래 진주를 살리고 싶은데 핀도 손봐야 할까요?”처럼 문의해 주세요. 14K인지 18K인지 모를 때는 각인이 보이는 사진을 보내 주세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "진주가 흔들리기만 해도 착용을 멈추세요. 분리 여부를 확인하려고 진주를 잡고 비틀면 남아 있던 고정부까지 손상될 수 있습니다.",
  "종로 귀족은 진주와 부품을 실물로 확인한 뒤 작업 가능 여부와 비용, 수령 일정을 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/earring-post-bent-repair",
    "label": "귀걸이 침이 휘거나 부러졌다면",
    "description": "귀에 꽂는 긴 침이 손상됐을 때의 수리 기준을 살펴보세요."
  },
  {
    "to": "/guide/custom-pearl-earrings-pair-matching",
    "label": "진주 귀걸이 한 쌍 맞추는 법",
    "description": "새 진주를 고를 때 크기와 색, 광택을 비교해 보세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 수리 상담",
    "description": "귀걸이를 맡기기 전 사진 상담과 실물 점검 절차를 확인하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '진주 귀걸이 알 빠짐, 다시 붙일 수 있을까?'
const gmArticleLead = '진주 귀걸이에서 알이 떨어져도 진주 구멍과 받침 안쪽의 짧은 핀이 온전하면 원래 알을 다시 붙일 수 있습니다. 귀에 꽂는 긴 침이 멀쩡해도 반대편의 짧은 핀이 부러졌을 수 있으니, 접착제를 바르기 전에 알과 금속 부품을 따로 챙기세요.'
const gmArticleCategory = '수리'
const gmArticleKeyword = '진주 귀걸이 알 빠짐'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '진주 귀걸이 알 재부착 상담'
const gmHeroAlt = '진주알이 분리된 귀걸이의 긴 침과 오목한 금빛 받침, 짧은 고정 핀과 진주 구멍'
const gmHeroCaption = '진주 구멍과 받침 안쪽의 짧은 핀을 보여 주는 AI 생성 예시입니다. 제품에 따라 고정 방식이 다릅니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '진주 관리와 한 쌍의 조화는 GIA 자료를, 받침과 핀의 구조는 진주 재부착 수리 사례를 참고했습니다. 해외 수리 업체의 요금과 일정은 종로 귀족에 적용되지 않습니다.'
const gmSources = [
  {
    "label": "GIA — Pearl Care and Cleaning",
    "url": "https://www.gia.edu/pearl-care-cleaning",
    "note": "진주에는 초음파 세척기와 스팀 세척기를 사용하지 않도록 안내합니다."
  },
  {
    "label": "GIA — Pearl Quality Factors",
    "url": "https://www.gia.edu/pearl-quality-factor",
    "note": "귀걸이처럼 두 알 이상을 쓰는 주얼리는 진주의 크기, 형태, 색과 광택 등 여러 요소의 조화를 봅니다."
  },
  {
    "label": "JewelryRepair.com — Pearl Reattachment",
    "url": "https://jewelryrepair.com/products/pearl-reattachment",
    "note": "진주 받침과 핀의 구조를 설명하고 재부착, 핀 손상, 진주 분실을 구분합니다."
  },
  {
    "label": "종로 귀족 — 귀금속 수리·AS 안내",
    "url": "https://noblessegold.com/repair",
    "note": "사진으로 먼저 상담하고 실물 상태와 작업 범위에 따라 비용과 완료 일정을 확인합니다."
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
