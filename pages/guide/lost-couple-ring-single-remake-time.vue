<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/lost-couple-ring-single-remake-time'
const pageTitle = '커플링 한쪽 분실, 다시 맞추는 데 걸리는 기간 | 귀족'
const pageDescription = '커플링 한쪽을 잃어버렸다면 기존 모델의 낱개 주문 가능 여부부터 확인하세요. 종로 귀족에서 한 짝을 새로 맞출 때 필요한 사진과 호수, 최소 3주 제작 기준으로 수령일을 잡는 방법을 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/lost-couple-ring-single-remake-time-hero.webp`
const publishedAt = '2026-12-03'
const updatedAt = ''
const faqItems = [
  {
    "question": "커플링 한쪽만 다시 맞추면 얼마나 걸리나요?",
    "answer": "귀족에서 한 짝을 주문제작할 때는 최소 3주가 기준입니다. 기존 모델의 낱개 구매를 원하면 원구매처에 해당 호수의 재고와 공급 일정을 확인하세요."
  },
  {
    "question": "처음 문의하고 3주 뒤에 바로 받을 수 있나요?",
    "answer": "수령일은 호수, 소재, 디자인과 각인 등 사양을 확인한 뒤 정합니다. 문의할 때 먼저 필요한 날짜를 알리고, 사양을 확정할 때 수령 방법과 가능일을 확인하세요."
  },
  {
    "question": "남아 있는 반지를 꼭 맡겨야 하나요?",
    "answer": "정면·옆면 사진으로 먼저 상담할 수 있습니다. 단면이나 마감 비교에 실물이 필요하다면 필요한 시점과 반환 일정을 따로 확인하세요."
  },
  {
    "question": "분실한 반지의 사진이 없어도 되나요?",
    "answer": "남은 반지와 기존 주문 기록을 보내고 두 반지의 폭이나 장식이 어떻게 달랐는지 알려 주세요. 확인할 수 없는 부분은 원하는 사양으로 새로 정한 뒤 일정을 상담합니다."
  },
  {
    "question": "기존 커플링과 새 반지의 색을 맞출 수 있나요?",
    "answer": "소재 기록과 실물을 기준으로 색과 마감을 비교할 수 있습니다. 오래 착용한 면의 광택과 새로 마감한 면은 다르게 보일 수 있어 원하는 기준을 먼저 정하세요."
  }
]
const quickAnswers = [
  "모델명이나 구매 기록이 있으면 원구매처에 해당 호수의 낱개 재고와 재주문 가능일을 먼저 문의하세요. 새로 디자인을 정해야 하는지에 따라 준비 시간이 달라집니다.",
  "귀족 주문제작의 최소 3주는 한 짝에도 적용됩니다. 첫 문의 때 필요한 날짜를 알리고, 호수와 도안이 결정된 시점에 예상 수령일을 다시 확인하세요.",
  "남은 반지는 폭·홈·색을 비교할 기준입니다. 새 반지 호수는 잃어버린 사람의 착용 손가락을 기준으로 따로 정하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "구매 내역이 있을 때와 남은 반지만 있을 때",
    "paragraphs": [
      "구매 내역에서 모델명, 두 반지의 호수, 색상과 각인 옵션을 찾아보세요. 같은 모델이라도 두 사람이 서로 다른 폭이나 보석 옵션을 골랐을 수 있습니다. 주문서에 두 줄이 있다면 잃어버린 쪽에 표시해 보내면 원구매처가 필요한 한 짝을 찾기 쉽습니다.",
      "모델을 찾기 어렵다면 남은 반지의 정면·옆면과 예전에 둘이 함께 낀 사진을 모아 보세요. 실물은 홈의 위치나 단면을 보여주고, 예전 착용 사진은 두 반지 사이에 어떤 차이가 있었는지를 알려 줍니다. 이 자료로 함께 살릴 특징과 새로 정할 사양을 상담한 뒤 제작 일정을 잡습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "지금 가진 자료",
        "먼저 확인할 것",
        "일정을 물을 시점"
      ],
      "rows": [
        [
          "모델명과 구매 기록",
          "잃어버린 쪽의 호수·폭·옵션",
          "원구매처가 낱개 공급 가능 여부를 확인한 뒤"
        ],
        [
          "남은 반지와 옛 착용 사진",
          "같았던 부분과 달랐던 부분",
          "새 반지의 호수와 제작 범위를 정한 뒤"
        ],
        [
          "사진만 있는 경우",
          "옆면 두께·안쪽 각인 등 사진에 안 보이는 부분",
          "확인 가능한 디자인으로 도안을 정한 뒤"
        ]
      ]
    }
  },
  {
    "title": "최소 3주는 언제부터 계산하면 될까요?",
    "paragraphs": [
      "예를 들어 12월 26일에 반지를 끼고 싶다면, 그날에서 3주를 거슬러 올라간 날은 12월 5일입니다. 이 날짜는 최소 제작 기간만 뺀 계산 예시입니다. 원구매처의 답변을 기다리는 시간, 착용자의 호수를 재는 시간, 시안 조정이나 배송에 필요한 시간은 여기에 포함되지 않습니다.",
      "상담할 때는 “26일에 착용하려고 하는데 매장에서 찾아갈 수 있는 날짜는 언제인가요?”처럼 실제로 필요한 날과 수령 방법을 함께 말해 주세요. 도안이 바뀌거나 각인을 추가한다면 처음 들은 예상일이 여전히 가능한지 그 자리에서 다시 물어보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "남은 쪽과 무엇을 맞출지 먼저 정하세요",
    "paragraphs": [
      "예전 커플링이 넓은 무광 면에 가는 유광 홈이 하나 있는 디자인이라고 해보세요. 두 반지를 한 쌍처럼 보이게 하는 특징이 그 홈이라면, 새 반지의 폭이 더 좁더라도 어느 가장자리에서 홈이 시작하는지 도안으로 비교해 보세요. 사용하면서 흐려진 무광 결을 처음 샀을 때처럼 살릴지도 함께 정할 수 있습니다.",
      "각인이 서로의 이름이었다면 남은 반지 안쪽의 글자를 그대로 옮길지 한 번 더 확인하세요. 잃어버린 반지에 들어가던 문구를 대소문자, 띄어쓰기, 날짜 순서까지 한 줄로 적어 보내면 도안 확인 때 다시 기억을 더듬는 일을 줄일 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "짝의 호수를 모르면 제작 일정을 정할 수 있나요?",
    "paragraphs": [
      "사진으로 디자인 상담을 먼저 시작할 수 있습니다. 다만 남은 반지의 호수는 상대방 손가락에 맞춘 값이므로 새 반지 치수는 실제 착용자를 기준으로 확인해야 합니다. 예를 들어 남은 쪽의 폭이 5mm이고 잃어버린 쪽은 3mm였다면 폭 차이도 알려 주세요. 밴드 폭에 따라 손가락을 감싸는 느낌이 달라질 수 있습니다.",
      "기념일 선물이라 당사자가 방문하기 어렵다면 그 사람이 같은 손가락에 지금도 편하게 끼는 반지가 있는지 알아보세요. 기존 주문서의 호수와 현재 착용감이 다르면 어느 쪽을 기준으로 삼을지 먼저 정하는 편이 좋습니다. 매장 방문이 필요한지는 보낼 수 있는 자료로 상담하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 보낼 한 짝 제작 문의 예시",
    "paragraphs": [
      "“커플링 중 폭이 좁은 쪽을 잃어버려 한 개만 맞추고 싶습니다. 남은 반지 옆면과 두 반지를 같이 꼈던 사진을 첨부합니다. 가운데 홈은 유지하고 안쪽 날짜도 다시 넣고 싶습니다. 12월 26일에 착용하려면 언제까지 호수와 각인을 정해야 할까요?” 여기에 소재를 확인할 수 있는 구매 기록과 희망 예산을 덧붙여 주세요.",
      "남은 반지가 꼭 필요한지, 필요하다면 언제 가져가고 언제 돌려받을 수 있는지도 함께 물어보세요. 종로 귀족은 참고 자료와 실물 상태로 제작 가능 범위를 확인하고, 한 짝의 사양과 희망 수령일을 기준으로 견적과 일정을 안내합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "한 개만 주문해도 도안 확인, 세공과 마감 과정이 필요합니다. 한 쌍 제작 기간을 반으로 나누어 수령 날짜를 잡으면 일정이 어긋날 수 있습니다.",
  "사진에 보이지 않는 안쪽 구조나 브랜드 고유 장식까지 똑같이 만들 수 있는지는 별도 확인이 필요합니다. 꼭 유지하고 싶은 특징을 먼저 알려 주세요."
]
const relatedLinks = [
  {
    "to": "/guide/jongno-custom-couple-ring-order",
    "label": "종로 커플링 주문 과정 살펴보기",
    "description": "소재와 디자인을 정하는 순서를 확인하세요."
  },
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "새 반지를 낄 손가락의 호수 확인",
    "description": "현재 편한 반지로 착용 치수를 확인할 때 참고하세요."
  },
  {
    "to": "/custom",
    "label": "사진으로 주문제작 일정 문의",
    "description": "남은 반지와 희망 수령일로 제작 가능 범위를 상담하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '커플링 한쪽 분실, 다시 맞추는 데 걸리는 기간'
const gmArticleLead = '커플링 한쪽을 잃어버렸다면 먼저 처음 구매한 곳에 모델명과 호수를 알려 주고 한 짝만 구할 수 있는지 물어보세요. 기존 모델로 받을 수 있는 날짜와 새로 제작할 때의 일정은 다릅니다. 남은 반지를 참고해 종로 귀족에서 한쪽을 주문제작하는 경우 제작은 최소 3주이며, 맞출 디자인과 착용자 호수를 확인한 뒤 수령 가능일을 안내합니다.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '커플링 한쪽 분실'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '분실 커플링 한쪽 제작 일정 상담'
const gmHeroAlt = '가느다란 홈이 있는 금빛 반지 한 개와 짝이 될 반지의 정면·옆면 연필 스케치'
const gmHeroCaption = '남은 커플링의 홈과 옆면을 참고하는 모습을 담은 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '제작 기간과 상담 절차는 귀족의 주문제작 안내, 반지 폭에 따른 착용감은 미국보석연구소(GIA)의 반지 사이즈 안내를 참고했습니다. 날짜와 폭은 상담을 위한 예시입니다.'
const gmSources = [
  {
    "label": "귀족 — 종로 주얼리 주문제작",
    "url": "https://noblessegold.com/custom",
    "note": "주문제작은 최소 3주 기준이며 참고 사진과 사양을 확인한 뒤 일정과 견적을 안내합니다."
  },
  {
    "label": "귀족 — 종로 커플링 맞춤제작",
    "url": "https://noblessegold.com/couple-ring",
    "note": "커플링의 소재와 각인, 두 사람의 착용 사양을 상담합니다."
  },
  {
    "label": "GIA — 반지 호수 측정과 착용감",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size-tips-and-ring-size-chart/",
    "note": "밴드 폭은 착용감에 영향을 주므로 원하는 폭을 고려해 착용자의 호수를 확인합니다."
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
