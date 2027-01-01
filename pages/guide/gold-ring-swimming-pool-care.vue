<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-ring-swimming-pool-care'
const pageTitle = '수영장에 14K·18K 금반지 껴도 될까요? | 귀족'
const pageDescription = '수영장에 들어가기 전에는 14K·18K 금반지를 빼 두세요. 염소가 다이아 반지의 금속 발에 미치는 영향과 이미 끼고 수영했을 때의 헹굼 방법, 점검이 필요한 신호를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-ring-swimming-pool-care-hero.webp`
const publishedAt = '2027-01-01'
const updatedAt = ''
const faqItems = [
  {
    "question": "수영장에 금반지를 잠깐만 끼고 들어가도 되나요?",
    "answer": "짧은 시간에도 물에서 반지가 빠질 수 있습니다. 입수 시간을 기준으로 정하기보다 물에 들어가기 전에 반지를 따로 보관하세요."
  },
  {
    "question": "수영 후 반지 색이 그대로면 보석도 잘 고정된 건가요?",
    "answer": "색만으로는 고정 상태를 알 수 없습니다. 보석이 기울어 보이거나 옷에 걸리는 부분이 새로 생겼다면 세팅 점검을 받으세요."
  },
  {
    "question": "수영 강습 때마다 반지를 끼고 나중에 헹구면 될까요?",
    "answer": "헹구면 표면에 남은 수영장 물을 씻어 낼 수 있지만 수영 중 염소 노출이나 분실을 막을 수는 없습니다. 강습 전에는 반지를 빼세요."
  },
  {
    "question": "바다에서는 결혼반지를 끼고 수영해도 될까요?",
    "answer": "바다에서도 빼 두세요. 찬물에서 헐거워진 반지가 파도에 휩쓸릴 수 있고 모래가 표면에 흠집을 낼 수도 있습니다."
  },
  {
    "question": "수영 후 반지에서 보석이 하나 빠졌다면 어떻게 하나요?",
    "answer": "반지를 더 착용하지 말고 빠진 보석을 찾았다면 작은 용기에 따로 보관하세요. 빈자리와 주변 보석이 보이는 사진을 찍어 함께 문의하세요."
  }
]
const quickAnswers = [
  "보석이 없는 금반지도 수영 전에는 빼세요. 찬물에서 손가락 둘레가 줄면 물속에서 반지를 잃어버릴 수 있습니다.",
  "이미 수영했다면 보석이나 접착 장식이 없는 일반 금반지는 깨끗한 미지근한 물로 헹구고 부드러운 천으로 물기를 눌러 닦으세요.",
  "보석이 기울었거나 금속 발이 들떠 보이면 착용을 멈추고 세척 전에 세팅을 점검받으세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "14K보다 18K 금반지가 수영장 물에 더 강할까요?",
    "paragraphs": [
      "14K와 18K는 금 함량을 알려 주는 표시입니다. 두 반지에 어떤 금속을 섞었는지, 보석을 잡는 부분에 마모가 얼마나 있는지까지 각인만으로 알 수는 없습니다. 금 함량이 높은 반지도 수영 전에는 빼 두는 편이 좋습니다.",
      "다이아몬드 반지라면 돌을 감싸는 작은 금속 발을 떠올려 보세요. 미국보석연구소(GIA)는 염소가 다이아몬드 세팅에 쓰이는 일부 합금을 부식시켜 발이 손상되거나 느슨해질 수 있다고 설명합니다. 다이아몬드가 단단해도 금속 발은 영향을 받을 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "이미 금반지를 끼고 수영했다면 어떻게 할까요?",
    "paragraphs": [
      "먼저 수영장 가장자리에서 벗어나 마른 곳에서 반지를 빼세요. 세면대에 바로 대고 헹구면 반지나 느슨해진 보석이 배수구로 들어갈 수 있습니다. 깨끗한 작은 그릇을 준비하면 빠진 부품도 찾기 쉽습니다.",
      "보석이 없는 금반지는 그릇에 미지근한 수돗물을 받아 충분히 헹구고 부드러운 천으로 물기를 눌러 닦습니다. 보석이 있는 반지는 아래 표처럼 고정 상태와 장식 종류를 먼저 살피세요. 진주나 접착 장식이 있다면 물에 담가 두지 마세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "반지 상태",
        "지금 할 일",
        "피할 행동"
      ],
      "rows": [
        [
          "장식 없는 금반지",
          "깨끗한 물로 헹군 뒤 말리기",
          "거친 천으로 문지르기"
        ],
        [
          "일반 다이아 반지에 흔들림이 없음",
          "그릇에서 가볍게 헹구고 발 주변 살피기",
          "수도꼭지 아래에서 강한 물줄기 쏘기"
        ],
        [
          "보석이 기울거나 발이 들뜸",
          "착용을 멈추고 개별 케이스에 보관하기",
          "손으로 돌을 흔들거나 발을 누르기"
        ],
        [
          "진주·접착 장식 또는 소재가 불분명함",
          "겉의 물기를 가볍게 흡수하고 관리법 문의하기",
          "세정액에 담그거나 초음파 세척하기"
        ]
      ]
    }
  },
  {
    "title": "한 번 수영했는데 바로 수리를 맡겨야 하나요?",
    "paragraphs": [
      "한 번 물에 들어갔다는 이유만으로 반지를 수리하거나 다시 도금할 필요가 있다고 단정할 수는 없습니다. 물기를 말리고 밝은 곳에서 반지를 옆으로 돌려 보세요. 예전 사진과 비교하면 원래 있던 모양과 새로 생긴 변화를 구분하기 쉽습니다.",
      "예를 들어 금속 발 4개가 다이아몬드를 잡고 있다면 한쪽만 돌에서 떠 보이거나 유난히 짧아 보이는지 살펴보세요. 전에는 없던 옷 걸림이 생겼다면 겉의 광택이 그대로여도 착용을 멈추고 발과 보석 사이에 틈이 있는지 확인받으세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "평소 잘 맞는 결혼반지가 물에서 헐거워지는 이유",
    "paragraphs": [
      "찬물에서는 손가락 둘레가 일시적으로 줄어 반지가 더 쉽게 미끄러질 수 있습니다. 물속에서 손을 크게 젓다 보면 반지가 빠지는 순간을 놓치기 쉽습니다. 보석이 없는 매끈한 결혼반지도 수영 중에는 분실에 주의해야 합니다.",
      "수영 강습이 있는 날은 집에서 반지를 빼고 나오는 방법이 가장 간단합니다. 퇴근하고 바로 수영장에 간다면 지퍼가 달린 작은 반지 케이스를 챙기세요. 탈의실에서 반지를 넣고 지퍼를 닫은 다음 보관함을 잠그면 수건이나 옷을 꺼낼 때 반지가 함께 떨어지는 일을 줄일 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 점검을 문의할 때 어떤 사진이 필요할까요?",
    "paragraphs": [
      "반지 전체가 보이는 정면 사진과 보석 높이가 드러나는 옆면 사진을 준비하세요. 색이 달라진 부분이 있다면 같은 조명에서 손바닥 쪽과 손등 쪽도 비교해 찍어 주세요. 언제부터 변화가 보였는지 적으면 점검할 부분을 좁히는 데 도움이 됩니다.",
      "“18K 다이아 결혼반지를 끼고 주 2회 수영했습니다. 최근 한쪽 발이 니트에 걸리는데 보석을 고정하는 부분부터 확인할 수 있을까요?”처럼 문의하시면 됩니다. 종로 귀족에서는 실물 상태를 살핀 뒤 필요한 작업과 비용, 수령 일정을 안내합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "반지에 묻은 수영장 물을 없애려고 표백제나 치약을 쓰지 마세요. 금속이나 표면 마감이 손상될 수 있습니다.",
  "수영 직후에만 반지가 헐겁다면 평소 실내에서 손가락이 편안할 때의 착용감도 확인한 뒤 사이즈 조절을 결정하세요."
]
const relatedLinks = [
  {
    "to": "/guide/diamond-ring-cleaning-care",
    "label": "다이아 반지 세척 순서",
    "description": "보석이 잘 고정된 반지를 집에서 관리할 때 참고하세요."
  },
  {
    "to": "/guide/travel-jewelry-packing-storage",
    "label": "여행 중 주얼리 보관법",
    "description": "숙소와 이동 중에 반지를 보관할 자리를 정해 두세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 반지 점검 상담",
    "description": "보석 고정 상태와 표면 변화를 사진으로 먼저 상담하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '수영장에 14K·18K 금반지 껴도 될까요?'
const gmArticleLead = '14K와 18K 금반지는 모두 수영장에 들어가기 전에 빼 두세요. 수영장 물의 염소는 보석을 잡는 금속을 약하게 만들 수 있고, 찬물에서는 평소 잘 맞는 반지도 손가락에서 빠지기 쉽습니다. 이미 끼고 수영했다면 반지에 물린 보석과 금속 발의 상태부터 살펴보세요.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '수영장 금반지'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '수영 후 금반지 세척과 세팅 점검'
const gmHeroAlt = '수영장 앞 흰 수건 위의 지퍼 케이스에 보관한 금반지와 다이아몬드 반지'
const gmHeroCaption = '수영 전 반지를 따로 보관하는 모습을 담은 AI 생성 예시입니다. 케이스는 닫아서 잠금 보관함에 넣어 주세요.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = 'GIA의 합금과 세팅 관리 자료, 주얼러스 뮤추얼의 수영 중 반지 분실 안내, 브라이언 개빈 다이아몬즈의 수영 후 헹굼 안내를 참고했습니다. 예시의 수영 횟수는 손상이나 수리 여부를 판단하는 기준이 아닙니다.'
const gmSources = [
  {
    "label": "GIA — Traveling in Style: A Guide to Traveling with Jewelry",
    "url": "https://4cs.gia.edu/en-us/blog/traveling-style-guide-traveling-jewelry/",
    "note": "염소는 다이아몬드를 고정하는 일부 합금에 영향을 줄 수 있어 입수 전 주얼리를 빼도록 권합니다."
  },
  {
    "label": "GIA — Tips on Caring for Jewelry",
    "url": "https://www.gia.edu/gia-news-research-tips-caring-jewelry",
    "note": "세면대에서 반지나 느슨한 보석을 잃어버리지 않도록 물을 담은 용기에서 헹구는 방법을 설명합니다."
  },
  {
    "label": "Jewelers Mutual — When Not to Wear Your Wedding Ring",
    "url": "https://www.jewelersmutual.com/resources/individuals/ring/when-not-to-wear-your-wedding-ring",
    "note": "찬물에서 반지 착용감이 느슨해질 수 있고 물속에서 반지를 잃어버릴 위험이 있음을 설명합니다."
  },
  {
    "label": "Brian Gavin Diamonds — Is Chlorine Bad for My Jewelry?",
    "url": "https://www.briangavindiamonds.com/blogs/news/is-chlorine-bad-for-my-jewelry",
    "note": "수영장 물에 노출된 금반지를 깨끗한 물로 신속하게 헹구도록 안내합니다."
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
