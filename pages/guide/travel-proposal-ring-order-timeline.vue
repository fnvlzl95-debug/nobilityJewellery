<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/travel-proposal-ring-order-timeline'
const pageTitle = '여행 프로포즈 반지, 출발 몇 주 전 주문할까? | 귀족'
const pageDescription = '여행 프로포즈 반지 제작 기간은 종로 귀족 기준 최소 4주입니다. 출발 전 반지를 찾을 수 있는 날부터 주문 일정을 계산하고, 호수를 모를 때와 출발까지 2주 남았을 때의 선택지를 확인하세요.'
const ogImage = `${siteConfig.url}/Image/guide/travel-proposal-ring-order-timeline-hero.webp`
const publishedAt = '2026-12-17'
const updatedAt = ''
const faqItems = [
  {
    "question": "출발 4주 전에 처음 상담하면 늦나요?",
    "answer": "반지를 찾을 날이 출발 이틀 전이라면 제작에 쓸 수 있는 시간은 26일뿐입니다. 귀족의 최소 제작 기간인 28일에 못 미치므로 마지막 수령 가능일을 기준으로 먼저 계산하세요."
  },
  {
    "question": "반지 디자인 사진을 보낸 날부터 4주를 세면 되나요?",
    "answer": "사진은 원하는 모양을 설명하는 자료입니다. 사용할 보석과 소재, 호수 등 제작에 필요한 조건을 정한 뒤 실제 제작 시작일과 수령일을 확인하세요."
  },
  {
    "question": "호수를 모르는데 조금 크게 주문해도 될까요?",
    "answer": "크게 만든 반지를 나중에 줄일 수 있는지는 밴드 구조와 보석 배치에 따라 다릅니다. 참고한 호수가 얼마나 정확한지 알리고 해당 디자인의 조절 가능 범위부터 확인하세요."
  },
  {
    "question": "청혼 날짜를 새기고 싶은데 여행 일정이 바뀔 수도 있어요.",
    "answer": "날짜 대신 두 분의 이니셜만 먼저 새기거나 여행 후 날짜를 추가할 수 있는지 문의하세요. 추가 각인 공간과 작업 기간도 함께 확인하는 게 좋습니다."
  },
  {
    "question": "여행 직전에 택배로 받아도 될까요?",
    "answer": "발송 예정일과 실제 수령일 사이에 시간이 걸립니다. 집에서 직접 받을 수 있는 마지막 날을 알려주고, 일정이 촉박하다면 매장 방문 수령 가능 시간도 비교하세요."
  }
]
const quickAnswers = [
  "6월 20일에 떠나고 6월 18일까지만 반지를 찾을 수 있다면, 4주 전은 5월 21일입니다. 이 날짜는 제작에만 28일을 잡은 계산 예시로, 상담을 시작하기에는 빠듯합니다.",
  "호수를 추정했다면 선물한 뒤 크기 조절이 가능한 디자인인지 주문 전에 확인하세요. 반지 둘레 전체에 보석이 이어지면 조절이 어려울 수 있습니다.",
  "떠날 때까지 2주만 남았다면 새로 제작할 시간은 부족합니다. 원하는 호수로 바로 받을 수 있는 제품이 있는지 문의하거나 여행 후 두 분이 함께 맞추는 방법이 있습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "프로포즈 날짜와 반지를 찾는 날이 얼마나 차이 나나요?",
    "paragraphs": [
      "6월 23일에 여행지에서 청혼할 예정이라면 달력에 그날부터 표시하기 쉽습니다. 그런데 20일 아침에 출발하고 19일에는 두 분이 함께 짐을 싸기로 했다면, 혼자 매장에 들를 수 있는 마지막 날은 18일일 수 있습니다.",
      "23일에서 4주를 빼면 5월 26일입니다. 이때 제작을 시작하면 18일까지 남은 시간은 23일뿐입니다. 아래처럼 반지를 직접 받을 수 있는 날을 먼저 표시하면 이 닷새를 놓치지 않습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "달력에 표시할 일",
        "날짜 예시",
        "확인할 내용"
      ],
      "rows": [
        [
          "여행지에서 청혼",
          "6월 23일",
          "반지를 건넬 날"
        ],
        [
          "여행 출발",
          "6월 20일",
          "출발 시각과 전날 일정"
        ],
        [
          "마지막 방문 가능일",
          "6월 18일",
          "실제로 매장에 갈 수 있는 시간"
        ],
        [
          "수령 희망일의 4주 전",
          "5월 21일",
          "이날까지 제작을 시작할 수 있는지"
        ],
        [
          "첫 상담",
          "5월 21일 이전",
          "보석 후보와 호수, 디자인을 정할 시간"
        ]
      ]
    }
  },
  {
    "title": "다이아몬드를 고르는 시간은 어떻게 잡을까요?",
    "paragraphs": [
      "둥근 다이아몬드 한 알에 가는 밴드를 원해도, 꼭 쓰고 싶은 보석이 정해져 있다면 그 보석을 언제 확인할 수 있는지부터 물어보세요. 사진을 보고 마음에 든 디자인과 실제로 반지에 넣을 다이아몬드를 정하는 날은 다를 수 있습니다.",
      "예를 들어 “5부 원형은 꼭 지키고 싶고, 밴드 색은 두 가지 중에서 고를 수 있어요”라고 알려주세요. 원하는 조건에 맞는 보석을 확인하는 날과 반지 제작에 들어갈 수 있는 날을 나눠 물으면 여행 전 수령 가능성을 판단하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "깜짝 선물이라 반지 호수를 모르면 어떻게 하나요?",
    "paragraphs": [
      "평소 상대가 끼는 반지의 호수를 안다면 어느 손의 어느 손가락에 끼는지도 함께 알려주세요. 오른손 중지에 끼는 반지가 12호라고 해서 왼손 약지에 낄 반지까지 같은 호수로 주문하기는 어렵습니다.",
      "미국보석연구소(GIA)는 밴드 전체에 다이아몬드가 이어진 이터니티 반지의 크기 조절이 어려울 수 있다고 설명합니다. 호수가 불확실하다면 보석을 손등 쪽에만 두는 안도 함께 보고, 선물 후 조절 가능한 범위와 비용을 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "여행까지 2주밖에 없다면 어떤 선택지가 있나요?",
    "paragraphs": [
      "귀족에서 반지를 새로 만드는 데 필요한 최소 4주보다 짧은 일정입니다. 여행에서 완성된 반지를 꼭 건네고 싶다면 현재 받을 수 있는 제품 중 원하는 디자인과 호수가 모두 맞는 반지가 있는지 먼저 문의하세요.",
      "매장에 보이는 반지가 착용해 보는 견본일 수도 있습니다. “이 반지를 오늘 가져갈 수 있나요? 호수 변경이나 각인을 요청하면 언제 받을 수 있나요?”라고 물어보세요. 둘만의 문구나 특별한 디자인을 꼭 담고 싶다면 여행지에서 편지로 청혼하고 돌아와 함께 고르는 방법도 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 수령 일정을 어떻게 문의하면 될까요?",
    "paragraphs": [
      "“6월 20일 아침에 여행을 떠나서 18일 퇴근 후에만 반지를 찾을 수 있습니다. 원형 다이아몬드 한 알에 가는 화이트골드 밴드를 원합니다. 왼손 약지 호수는 아직 모릅니다. 언제까지 보석과 호수를 정해야 하나요?”처럼 보내주세요.",
      "답변을 받으면 제작 완료일과 매장에서 실제로 반지를 찾을 수 있는 시간을 각각 확인해 두세요. 배송을 원하면 출발 전에 직접 받을 수 있는 날을 따로 알려주세요. 발송 뒤 이동하는 시간도 필요합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "날짜는 계산을 돕기 위한 예시입니다. 실제 수령일은 디자인과 보석, 호수, 각인 등 사양을 확인한 뒤 안내합니다.",
  "바로 수령할 수 있는 제품의 재고와 방문 가능 시간은 매장에 미리 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/find-girlfriend-ring-size-guide",
    "label": "기존 반지로 호수 추정하기",
    "description": "깜짝 선물을 준비할 때 어떤 반지를 참고할지 살펴보세요."
  },
  {
    "to": "/guide/diamond-3bu-5bu-difference",
    "label": "3부와 5부 다이아몬드 비교",
    "description": "중심석 크기와 예산을 정할 때 참고하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 반지 주문제작 상담",
    "description": "원하는 디자인과 출발 전 수령 가능한 날짜를 알려주세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '여행 프로포즈 반지, 출발 몇 주 전 주문할까?'
const gmArticleLead = '여행지에서 프로포즈할 반지를 맞춘다면 출발 전 마지막으로 반지를 찾을 수 있는 날에서 최소 4주를 거슬러 계산하세요. 귀족의 새 반지 제작에만 최소 4주가 걸리므로 다이아몬드를 고르고 호수를 정하는 상담은 그보다 먼저 시작하는 게 좋습니다.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '여행 프로포즈 반지 제작 기간'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '여행 전 프로포즈 반지 수령 일정'
const gmHeroAlt = '여행 가방 위 청록색 벨벳 케이스에 담긴 둥근 다이아몬드 한 알의 프로포즈 반지'
const gmHeroCaption = '여행을 앞두고 준비한 솔리테어 반지를 표현한 AI 생성 이미지입니다. 실제 판매 제품은 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '최소 4주는 귀족의 새 주문제작 기준입니다. 반지 호수를 추정할 때의 주의점과 사이즈 조절이 어려운 디자인은 GIA 안내를 참고했습니다. 표의 날짜는 여행 일정을 가정해 계산한 예시입니다.'
const gmSources = [
  {
    "label": "귀족 — 종로 주얼리 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "귀족은 새 주문제작에 최소 4주가 필요하며 디자인과 사양이 정해진 뒤 수령일을 안내합니다."
  },
  {
    "label": "GIA — How to Determine Ring Size: Tips and Ring Size Chart",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size-tips-and-ring-size-chart/",
    "note": "호수를 추정할 때 착용하던 손과 손가락을 구분해야 하며 밴드 전체에 보석이 이어진 반지는 사이즈 조절이 어려울 수 있습니다."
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
