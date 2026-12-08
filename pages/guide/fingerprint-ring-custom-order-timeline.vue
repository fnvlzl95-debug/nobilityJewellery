<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/fingerprint-ring-custom-order-timeline'
const pageTitle = '지문 각인 반지 제작 기간, 언제 주문할까? | 귀족'
const pageDescription = '지문 각인 반지를 기념일에 맞추려면 원본 준비, 반지 폭에 맞춘 시안 확인, 실제 수령일을 따로 살펴보세요. 종로 귀족의 새 주문제작 최소 3주 기준과 커플링 두 짝의 상담 예시를 담았습니다.'
const ogImage = `${siteConfig.url}/Image/guide/fingerprint-ring-custom-order-timeline-hero.webp`
const publishedAt = '2026-12-09'
const updatedAt = ''
const faqItems = [
  {
    "question": "지문 각인 반지는 기념일 3주 전에 주문하면 받을 수 있나요?",
    "answer": "귀족의 새 주문제작은 최소 3주입니다. 원본과 호수가 준비됐는지, 시안을 언제 확정할 수 있는지에 따라 수령 가능일이 달라집니다. 기념일 전 실제로 받을 날짜를 제시해 확인하세요."
  },
  {
    "question": "지문을 아직 준비하지 못했는데 상담할 수 있나요?",
    "answer": "네. 첫 상담은 원하는 반지 폭과 각인 위치, 희망 수령일로 시작할 수 있습니다. 알맞은 원본 형식과 준비 시점을 먼저 문의하세요."
  },
  {
    "question": "오래된 손도장 사진으로도 반지를 만들 수 있나요?",
    "answer": "선 사이의 여백과 쓰고 싶은 무늬가 남아 있어야 합니다. 흐린 부분을 보완할 수 있을지 단정하기 어려우므로 사용할 부분이 실제 폭에서 어떻게 보일지 먼저 확인하세요."
  },
  {
    "question": "커플링 두 짝에 서로 다른 지문을 넣으려면 무엇을 정해야 하나요?",
    "answer": "각 반지의 호수·폭·안팎 위치와 사용할 무늬를 한 줄씩 대응시켜 적어 주세요. 반지별 배치가 맞는지 두 사람 모두 확인할 수 있는 날짜도 함께 정하세요."
  },
  {
    "question": "가지고 있는 반지에 지문만 새겨도 최소 3주인가요?",
    "answer": "최소 3주는 새 반지 주문제작 기준입니다. 기존 반지는 각인할 면의 폭과 곡면, 표면 상태를 보고 작업 가능 여부와 소요 기간을 따로 확인합니다."
  }
]
const quickAnswers = [
  "새 반지를 만드는 일정은 최소 3주입니다. 첫 상담 때 원본이 아직 없어도 원하는 착용일과 각인 위치를 말하고, 어떤 자료를 언제까지 준비하면 되는지 물어보세요.",
  "반지 폭이 좁으면 지문 전체를 줄여 넣는 방법과 특징적인 곡선만 골라 넣는 방법의 결과가 다릅니다. 실제 폭에 맞춘 시안에서 선 사이 여백을 확인하세요.",
  "두 사람의 무늬를 서로 바꿔 새긴다면 반지별 호수, 폭, 사용할 무늬를 한 줄씩 적으세요. 수령일은 두 짝의 도안을 모두 확인할 수 있는 날짜를 기준으로 상담하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "주문 날짜를 잡으려면 무엇부터 정할까요?",
    "paragraphs": [
      "촬영일이 토요일이고 금요일 저녁에 출발한다면 필요한 수령일은 출발 전입니다. 주문제작 최소 3주를 촬영 날짜에서 단순히 빼면, 반지를 찾아갈 날이나 원본을 다시 준비할 시간을 놓치기 쉽습니다. 문의할 때는 착용일과 실제 수령 희망일을 구분해 적어 주세요.",
      "예를 들어 기념일까지 4주가 남았더라도 두 사람이 함께 시안을 볼 수 있는 날이 다음 주말뿐이라면 그 일정부터 공유하세요. 원본을 검토하는 동안 정할 수 있는 소재·호수·폭과, 도안이 나온 뒤 확인할 무늬를 나눠 두면 일정 상담이 구체적입니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "지금 준비된 것",
        "다음에 확인할 내용",
        "상담에서 물어볼 날짜"
      ],
      "rows": [
        [
          "반지 디자인만 정함",
          "원하는 위치와 원본을 준비할 방법",
          "원본을 검토받을 수 있는 날"
        ],
        [
          "종이에 찍힌 무늬가 있음",
          "번짐 없이 구분되는 선과 사용할 부분",
          "밴드 폭에 맞춘 시안을 볼 날"
        ],
        [
          "두 반지의 도안이 정해짐",
          "각 반지의 호수와 무늬 방향",
          "완성 후 직접 찾거나 배송받을 날"
        ]
      ]
    }
  },
  {
    "title": "지문 원본이 흐리면 왜 일정이 달라질까요?",
    "paragraphs": [
      "사진을 확대했을 때 선 여러 개가 한 덩어리로 뭉쳐 있다면 어떤 곡선을 남길지 판단하기 어렵습니다. 종이 원본이 있다면 평평한 곳에서 그림자와 반사를 피해 수직으로 촬영하세요. 유일하게 남은 손도장이라면 종이에 덧그리거나 오리지 않고 먼저 사본에서 선이 보이는지 살펴보세요.",
      "첫 문의에는 지문 파일 없이도 원하는 반지와 원본 상태를 설명할 수 있습니다. 실제 작업에 쓸 부분과 전달 방법을 먼저 확인하고, 타인의 지문을 사용할 때는 당사자의 동의를 받아 주세요. 다시 받을 수 없는 원본은 보이는 선 안에서 표현할 수 있는 범위를 먼저 상담하는 것이 좋습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "시안을 볼 때는 어느 부분을 확인하면 될까요?",
    "paragraphs": [
      "밴드 폭이 3mm인 반지와 5mm인 반지에 같은 무늬를 넣는다고 가정해 보세요. 지문 전체를 각 폭에 맞게 줄이면 좁은 쪽은 선 사이 간격도 함께 줄어듭니다. 반대로 굽어지는 선 몇 가닥을 골라 크게 쓰면 두 반지에 서로 다른 범위의 무늬가 남습니다. 두 치수는 설명을 위한 예시입니다. 폭을 넓히기로 했다면 호수도 다시 확인하세요. 미국보석연구소(GIA)는 밴드 폭에 맞는 측정 링으로 손가락을 재도록 안내합니다.",
      "시안을 휴대전화 화면에서 크게 보는 것만으로는 실제 반지에 남을 선을 가늠하기 어렵습니다. 폭을 표시한 도안에서 중심 곡선이 놓일 위치, 무늬가 끝나는 자리, 매끈하게 남겨 둘 면을 짚어 보세요. 안쪽에 날짜도 새길 계획이라면 안팎이 구분된 도안에서 함께 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "서로의 지문을 새길 때 두 짝을 어떻게 구분할까요?",
    "paragraphs": [
      "두 파일을 단순히 ‘내 것’과 ‘상대 것’으로 보내면 누구의 손가락에 어떤 무늬가 들어가는지 다시 물어야 할 수 있습니다. 예를 들어 “12호 반지 겉면에 B 무늬, 16호 반지 겉면에 A 무늬”처럼 착용할 반지를 먼저 적으세요. 호수가 미정이면 미정으로 표시하고 확인할 날을 정하면 됩니다.",
      "한 사람은 중심 무늬가 정면에 오길 원하고 다른 사람은 안쪽에 작게 남기고 싶을 수도 있습니다. 이 경우 같은 시안 하나로 두 짝을 승인하기 어렵습니다. 각자 볼 수 있는 시간과 수정 의견을 모아 전달할 날을 정해 두면 어느 반지의 확인이 남았는지 알 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 제작 가능일을 문의하는 예시",
    "paragraphs": [
      "“기념일 전 금요일까지 커플링 두 짝을 받고 싶습니다. 한 짝은 겉면에, 다른 짝은 안쪽에 지문 무늬 일부를 넣고 싶습니다. 종이에 찍은 원본은 있고 호수는 이번 주말에 확인할 수 있습니다. 이 조건에서 어떤 시안을 확인해야 하고 언제쯤 수령할 수 있을까요?”",
      "귀족에서는 원하는 소재와 폭, 원본에서 표현할 수 있는 범위를 확인해 제작 가능 여부와 일정을 안내합니다. 이미 가진 반지에 각인만 추가하는 문의라면 기존 반지라고 알려주세요. 새 반지를 만드는 최소 3주 기준과 작업 범위가 다르므로, 반지 안팎의 상태를 보고 가능 여부부터 확인하는 편이 정확합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "예시 이미지의 무늬는 가상으로 만든 것입니다. 실제 각인에 남길 수 있는 선과 범위는 원본 상태와 반지 형태에 따라 달라집니다.",
  "최소 3주는 귀족의 새 주문제작 기준입니다. 특정 기념일 수령은 시안 수정과 방문·배송 일정을 포함해 개별 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/handwriting-engraving-custom-order",
    "label": "손글씨 각인 원본을 준비하는 법",
    "description": "손글씨도 함께 담으려면 원본과 시안에서 확인할 부분을 살펴보세요."
  },
  {
    "to": "/guide/couple-ring-engraving-guide",
    "label": "커플링 각인 위치 정하기",
    "description": "안쪽과 바깥쪽의 배치, 함께 넣을 문구를 비교해 보세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "디자인과 희망 수령일을 기준으로 가능한 일정을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '지문 각인 반지 제작 기간, 언제 주문할까?'
const gmArticleLead = '지문 각인 반지를 새로 맞출 때 귀족의 주문제작 기간은 최소 3주입니다. 기념일에 처음 낄 예정이라면 그전에 반지를 손에 받고 싶은 날을 정하고, 지문 원본을 준비할 날과 두 사람이 시안을 확인할 날을 함께 알려주세요. 원하는 무늬가 반지 폭에 들어가는지 확인해야 실제 수령일을 잡을 수 있습니다.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '지문 각인 반지 제작 기간'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '지문 각인 반지 제작 일정 상담'
const gmHeroAlt = '무광 금빛 반지의 겉면에 곡선 모양 지문 무늬가 새겨진 예시'
const gmHeroCaption = '밴드 겉면 한 구간에 가상의 지문 무늬를 새긴 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '원본을 검토하고 각인 전 시안을 확인하는 사례는 Danibydsgn, 밴드에서 사용할 지문 구간을 고르는 사례는 Morgan & French의 제작 안내를 참고했습니다. 최소 3주는 귀족의 새 주문제작 기준이며 본문의 호수와 치수는 상담 예시입니다.'
const gmSources = [
  {
    "label": "Danibydsgn · 지문 원본과 시안 확인",
    "url": "https://danibydsgn.com/pages/faq",
    "note": "지문 사진을 준비하고 각인 전 시안을 검토하는 작업 흐름을 확인했습니다."
  },
  {
    "label": "Morgan & French · 지문 반지 제작 사례",
    "url": "https://morganandfrench.com/products/solid-gold-fingerprint-ring",
    "note": "밴드에 지문 일부를 새기고 한 개 또는 두 개의 무늬를 배치하는 디자인 사례입니다."
  },
  {
    "label": "귀족 · 주문제작 절차 및 기간",
    "url": "https://noblessegold.com/custom",
    "note": "귀족은 새 주문제작 기간을 최소 3주로 안내하며 사양 확인 후 수령 일정을 정합니다."
  },
  {
    "label": "GIA · 밴드 폭에 따른 반지 호수 측정",
    "url": "https://www.gia.edu/quality-assurance-benchmark/accurate-determination-finger-ring-size",
    "note": "GIA는 반지 폭에 맞춰 좁은 측정 링과 넓은 측정 링을 구분해 사용하도록 안내합니다."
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
