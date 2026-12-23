<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/silver-ring-hot-spring-tarnish'
const pageTitle = '온천 후 은반지 변색, 노랗게 변했다면? | 귀족'
const pageDescription = '유황 온천에 다녀온 뒤 925 은반지가 노랗거나 검게 변하는 이유와 처음 할 일을 알아보세요. 민자 은반지, 유화 처리, 로듐 도금, 보석이 있는 반지별로 광택천을 써도 되는지 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/silver-ring-hot-spring-tarnish-hero.webp`
const publishedAt = '2026-12-23'
const updatedAt = ''
const faqItems = [
  {
    "question": "온천에 다녀온 뒤 은반지가 노래지면 도금이 벗겨진 건가요?",
    "answer": "무도금 은반지에도 노란 변색층이 생길 수 있습니다. 구입 당시 도금 여부를 확인하고, 색이 바뀐 부위와 마찰이 잦은 곳이 겹치는지도 살펴보세요."
  },
  {
    "question": "유황 온천에 5분만 들어가도 반지를 빼야 하나요?",
    "answer": "짧게 들어가더라도 입욕 전에 빼 두세요. 황 성분의 농도와 반지 상태가 달라 몇 분까지는 색이 변하지 않는다고 정하기 어렵습니다."
  },
  {
    "question": "검게 변한 은반지는 바로 재도금해야 하나요?",
    "answer": "변색만으로 재도금을 결정하지 않습니다. 원래 도금한 제품인지, 바탕 은이 노출됐는지, 기존 마감을 살릴 수 있는지부터 확인하세요."
  },
  {
    "question": "같이 낀 커플링 중 한쪽만 변색된 이유는 뭔가요?",
    "answer": "두 반지의 표면 처리나 기존 마모 상태, 온천수에 닿은 정도가 다를 수 있습니다. 두 개를 같은 자리에서 나란히 찍고 도금이나 광택 작업을 받은 이력도 비교해 보세요."
  },
  {
    "question": "마른 천으로 닦아도 노란빛이 남으면 어떻게 하나요?",
    "answer": "일반 천으로 물기를 없앤 뒤에도 변색층은 남을 수 있습니다. 마감이 확실하지 않거나 보석이 있다면 반복해서 문지르지 말고 제품 사진과 사용한 세척 방법을 알려주세요."
  }
]
const quickAnswers = [
  "은반지는 검게 변하기 전에 옅은 노란빛이나 갈색을 띨 수 있습니다. 925 각인이 있는 반지가 노래졌다는 이유만으로 가짜 은이라고 판단할 수 없습니다.",
  "수건으로 물기를 없애는 일과 은 광택천으로 변색층을 벗기는 일은 다릅니다. 광택천에는 표면을 조금씩 깎는 연마제가 들어 있을 수 있습니다.",
  "여행 전 사진과 지금 모습을 비교해 보세요. 원래 어둡던 무늬 홈과 새로 누렇게 변한 넓은 면을 구분해야 남기고 싶은 무늬를 지킬 수 있습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "검게 변하는 줄 알았는데 왜 금색처럼 보일까요?",
    "paragraphs": [
      "은은 황을 포함한 물질과 반응하면 표면에 황화은이 생길 수 있습니다. 이 막이 얇을 때는 막의 위아래에서 반사된 빛이 서로 간섭해 눈에 보이는 색이 달라집니다. 노란빛이 돌던 부분이 갈색이나 푸른빛으로 보이는 것도 이런 현상으로 설명할 수 있습니다.",
      "캐나다 보존연구소는 은의 변색층이 약 10~100나노미터로 두꺼워지면서 노란색에서 적갈색, 파란색으로 보일 수 있다고 설명합니다. 100나노미터는 0.0001mm입니다. 이렇게 얇은 막도 색을 바꿀 수 있어 검게 보이는 정도만으로는 손상의 깊이를 판단하기 어렵습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "온천에서 나온 직후에는 무엇부터 해야 하나요?",
    "paragraphs": [
      "반지를 빼고 원래 어떤 마감이었는지 확인하세요. 장식이 없는 매끈한 반지에도 얇은 도금이 있을 수 있습니다. 구매 내역에서 실버 925 외에 로듐 도금, 유화, 무광 같은 설명이 있는지 찾아보세요.",
      "물세척이 가능한 반지를 헹군 뒤에도 색이 그대로라면 더 세게 닦기 전에 멈추세요. 물로 헹구면 표면에 남은 온천수를 씻어낼 수 있지만 이미 생긴 변색층까지 없어지지는 않을 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "반지 상태",
        "먼저 할 일",
        "피할 일"
      ],
      "rows": [
        [
          "도금·장식 없는 유광 은반지",
          "깨끗한 물로 헹구고 물기 제거",
          "얼룩 한 곳만 힘주어 문지르기"
        ],
        [
          "원래 검은 홈이 있는 유화 반지",
          "깨끗한 마른 천으로 물기만 제거",
          "반지 전체를 은 세척액에 담그기"
        ],
        [
          "로듐 도금 또는 무광 반지",
          "색이 달라진 위치를 사진으로 기록",
          "광택천으로 표면을 반복해서 닦기"
        ],
        [
          "진주나 접착 장식이 있는 반지",
          "부드러운 천으로 물기를 흡수하고 제품별 관리법 확인",
          "금속용 세척액에 장식까지 담그기"
        ]
      ]
    }
  },
  {
    "title": "은 광택천을 써도 되는 반지는 따로 있나요?",
    "paragraphs": [
      "원래 반짝이는 무도금 은반지에 옅은 변색만 남았다면 은 전용 광택천을 제품 설명에 따라 가볍게 쓸 수 있습니다. 반지 안쪽의 925 표시는 은 함량 92.5%를 뜻하는 표기입니다. 이 숫자만으로 겉면의 도금이나 유화 처리 여부까지 알 수는 없습니다.",
      "유화 반지의 홈은 무늬를 또렷하게 보이도록 일부러 어둡게 만든 부분입니다. 반지 전체를 밝게 만들려고 닦으면 그 명암까지 옅어질 수 있습니다. 무광 반지도 한 곳을 집중해서 문지르면 그 부분만 반짝여 주변과 차이가 날 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "온천물에 담그지 않았는데도 변색될 수 있나요?",
    "paragraphs": [
      "은은 공기 중의 황화수소와도 반응합니다. 캐나다 보존연구소는 온천을 황을 포함한 기체가 나올 수 있는 장소로 소개합니다. 반지를 탕 가장자리에 올려 둔 경우에도 황 성분에 노출됐을 가능성이 있습니다.",
      "다음 온천 여행에는 출발 전에 반지를 집에 두거나, 입욕 전에 물기를 없애고 개별 보관함에 넣어 욕탕 밖에 보관하세요. 고무줄도 황 성분의 공급원이 될 수 있으므로 작은 봉투에 넣은 반지를 고무줄로 감아 두는 방식은 피하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "색이 남으면 종로 귀족에 어떤 사진을 보낼까요?",
    "paragraphs": [
      "반지 전체와 색이 바뀐 부분을 밝은 곳에서 같은 조명으로 찍어 주세요. 여행 전에 찍은 사진이 있다면 함께 보내세요. 특히 무늬가 있는 반지는 홈이 원래부터 검었는지, 온천에 다녀온 뒤 홈 주변까지 어두워졌는지 비교하기 좋습니다.",
      "“유황 온천에 다녀온 뒤 925 은반지 바깥쪽만 노랗게 변했습니다. 물로 헹군 뒤 마른 천으로 닦았고 광택천은 쓰지 않았습니다. 홈에 있는 검은 무늬는 남기고 싶은데 겉면만 관리할 수 있을까요?”처럼 알려주시면 점검할 부분을 구분할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "온천마다 성분과 노출 환경이 다릅니다. 같은 장소에서 착용한 반지라도 표면 마감에 따라 색이 다르게 보일 수 있습니다.",
  "이미 광택천이나 세척액을 사용했다면 제품명과 사용한 부분을 알려주세요. 원래 색과 질감을 얼마나 되살릴 수 있는지는 실물을 확인한 뒤 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/oxidized-silver-ring-cleaning",
    "label": "유화 은반지의 검은 홈 관리",
    "description": "원래 무늬를 남기면서 닦는 범위를 확인하세요."
  },
  {
    "to": "/guide/silver-ring-rhodium-plating-guide",
    "label": "은반지 로듐 도금과 재도금 기준",
    "description": "도금층이 닳았을 때 확인할 부분을 살펴보세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 세척·광택 상담",
    "description": "온천에 다녀오기 전후의 사진을 보내 관리 방법을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '온천 후 은반지 변색, 노랗게 변했다면?'
const gmArticleLead = '온천 후 은반지 변색은 온천의 황 성분이 은과 반응해 표면에 얇은 막을 만들면서 생길 수 있습니다. 보석과 도금이 없는 일반 유광 은반지라면 깨끗한 물로 헹구고 부드러운 천으로 물기를 눌러 닦으세요. 노란빛이 남아도 유화나 도금 여부를 확인하기 전에는 광택천으로 문지르지 마세요.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '온천 후 은반지 변색'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '온천 후 은반지 변색과 표면 관리 상담'
const gmHeroAlt = '온천 옆 흰 수건 위에 놓인 은반지의 앞쪽 일부가 황갈색으로 변한 모습'
const gmHeroCaption = '은반지 표면 일부에 노란빛이 도는 모습을 표현한 AI 생성 예시입니다. 색만 보고 변색 원인을 확정할 수는 없습니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '은의 변색 원리와 광택천의 연마 작용은 캐나다 보존연구소 자료를, 유화 은 관리와 온천 입욕 전 주의사항은 티파니와 핏하우스의 안내를 참고했습니다. 변색층의 두께는 색이 달라지는 원리를 설명하기 위한 수치입니다.'
const gmSources = [
  {
    "label": "캐나다 보존연구소 — Understanding how silver objects tarnish",
    "url": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects/understanding-silver-tarnish.html",
    "note": "은 표면의 황화물과 변색층 두께에 따른 노란색·적갈색·파란색 및 검은색의 차이, 온천과 황 성분의 관계를 설명합니다."
  },
  {
    "label": "캐나다 보존연구소 — Silver Care and Tarnish Removal",
    "url": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-silver.html",
    "note": "은 광택천의 연마 작용과 옅은 변색에 사용하는 기준을 설명합니다."
  },
  {
    "label": "Tiffany & Co. — Sterling Silver Care",
    "url": "https://www.tiffany.com/client-services/care-and-repair/sterling-silver-jewelry-care.html",
    "note": "스털링 실버의 925 표기와 세척 후 물기 제거, 유화 처리한 은의 연마 주의사항을 안내합니다."
  },
  {
    "label": "FIT HOUSE — 액세서리 관리 안내",
    "url": "https://www.fithouse.co.jp/contents/attention/accessories/",
    "note": "황 성분에 의한 은의 변색을 피하기 위해 온천에서 착용하지 않고 고무줄 가까이에 보관하지 않도록 안내합니다."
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
