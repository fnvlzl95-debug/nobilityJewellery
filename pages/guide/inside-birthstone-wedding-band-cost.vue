<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/inside-birthstone-wedding-band-cost'
const pageTitle = '반지 안쪽 탄생석, 추가 비용은 어떻게 비교할까? | 귀족'
const pageDescription = '웨딩밴드 안쪽에 탄생석을 넣을 때 한 짝과 한 쌍의 추가 비용을 비교하는 법을 알아보세요. 보석값과 세팅 공임, 각인 공간, 기존 반지의 가공 가능 여부까지 종로 주문제작 상담 전에 확인할 수 있습니다.'
const ogImage = `${siteConfig.url}/Image/guide/inside-birthstone-wedding-band-cost-hero.webp`
const publishedAt = '2026-12-04'
const updatedAt = ''
const faqItems = [
  {
    "question": "웨딩밴드 안쪽에 탄생석 한 알을 넣으면 얼마가 추가되나요?",
    "answer": "보석 종류와 크기, 밴드 두께, 세팅 공임을 확인해야 금액을 정할 수 있습니다. 같은 사양의 기본 반지 총액과 보석을 넣은 총액을 함께 요청하면 추가 비용을 확인할 수 있습니다."
  },
  {
    "question": "커플링 한 짝에만 탄생석을 넣어도 되나요?",
    "answer": "한 짝만 넣는 구성으로 견적을 요청할 수 있습니다. 세팅할 쪽의 호수와 디자인을 표시하고, 금액은 두 반지를 합한 총액으로 받아 보세요."
  },
  {
    "question": "보석 지름을 먼저 정해서 주문하면 될까요?",
    "answer": "원하는 크기는 참고로 전달하세요. 실제로 넣을 수 있는지는 밴드 안쪽 폭과 두께, 보석 자체의 깊이를 함께 보고 정합니다."
  },
  {
    "question": "안쪽 각인과 탄생석을 함께 넣으려면 무엇이 필요한가요?",
    "answer": "새길 문구와 보석을 놓을 위치를 표시한 간단한 그림이면 상담을 시작할 수 있습니다. 글자 사이 간격과 보석 자리, 품위 표시가 겹치는지 도안에서 확인하세요."
  },
  {
    "question": "종로 귀족에서 새로 주문제작하면 언제 받을 수 있나요?",
    "answer": "새 주문제작 기간은 최소 3주입니다. 보석 수급과 디자인 확정 시점에 따라 달라지므로 희망 수령일을 알려주시면 가능한 일정을 확인합니다."
  }
]
const quickAnswers = [
  "보석 없는 기본형과 탄생석을 넣은 사양의 총액을 같은 조건으로 받아 보세요. 보석을 넣으려고 반지 두께도 바꿨다면 그 차액까지 확인해야 합니다.",
  "커플링은 한 쌍 기준인지 한 짝 기준인지 먼저 확인하세요. 각자의 반지에 서로 다른 보석을 넣는다면 두 보석의 종류와 수량을 따로 적으면 됩니다.",
  "이미 착용하는 반지는 안쪽과 옆면 사진을 함께 보여주세요. 세팅할 자리와 남는 두께를 확인한 뒤 작업 가능 여부와 비용을 안내받는 순서입니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "한 짝에 한 알과 두 짝에 한 알씩, 어떻게 견적을 받을까?",
    "paragraphs": [
      "두 사람이 같은 디자인을 골라도 탄생석을 넣고 싶은 반지는 한 짝일 수 있습니다. 예를 들어 두 반지를 모두 14K로 맞추고 한 사람은 파란 사파이어를 넣고 다른 사람은 안쪽을 비워 두고 싶다면, 두 짝의 기본 제작비에 사파이어 한 알을 넣는 비용만 더한 총액을 요청하세요.",
      "양쪽 모두에 넣고 싶다면 두 번째 반지에 들어갈 보석까지 정한 뒤 같은 조건으로 한 번 더 물어보세요. 한 짝 견적을 두 배로 계산하면 서로 다른 보석의 가격이나 두 반지의 두께 차이를 놓치기 쉽습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "비교할 사양",
        "두 짝의 안쪽 구성",
        "견적에서 읽을 부분"
      ],
      "rows": [
        [
          "기본형",
          "양쪽 모두 보석 없음",
          "두 반지의 소재·호수·폭을 적은 총액"
        ],
        [
          "한 짝만 세팅",
          "첫 번째 반지에 한 알",
          "기본형과의 차액, 보석과 공임 포함 여부"
        ],
        [
          "두 짝 모두 세팅",
          "각 반지에 한 알씩",
          "두 번째 보석까지 포함한 한 쌍의 최종 금액"
        ]
      ]
    }
  },
  {
    "title": "같은 탄생석인데 추가 금액이 달라지는 이유",
    "paragraphs": [
      "원하는 달만 알려주면 고를 수 있는 보석이 여럿일 수 있습니다. 종류와 색을 정했다면 견적에 적힌 보석의 지름, 천연석인지 합성석인지, 보석 공급을 누가 맡는지까지 맞춰 보세요. 작은 보석 한 알도 사양을 다르게 적으면 같은 조건에서 가격을 비교하기 어렵습니다.",
      "세팅 공임에는 보석이 앉을 자리를 내고 고정한 뒤 손가락에 닿는 면을 마무리하는 작업이 반영될 수 있습니다. 보석과 공임을 묶어 안내받았다면 항목을 억지로 나누기보다, 안내받은 금액에 어떤 작업까지 포함되는지 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "폭이 넓은 반지면 안쪽에 보석이 들어갈까?",
    "paragraphs": [
      "반지 폭은 손가락을 덮는 너비이고, 두께는 반지 안쪽에서 겉면까지의 거리입니다. 폭이 4mm인 반지도 옆에서 보면 얇을 수 있습니다. 보석의 윗면이 들어갈 너비와 보석 아랫부분을 받아줄 깊이를 함께 봐야 합니다.",
      "안쪽에 날짜나 이니셜을 새길 계획이라면 종이에 문구를 쓰고 보석 자리에 점을 찍어 보세요. 날짜 가운데 한 알을 넣을 때와 문구 반대편에 넣을 때는 필요한 빈자리가 다릅니다. 도안을 받을 때는 기존 품위 표시와 겹치는지, 손가락에 닿는 면을 어떻게 마감할지도 물어보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "이미 가진 웨딩밴드에도 같은 비용이 적용될까?",
    "paragraphs": [
      "새 반지를 설계할 때는 처음부터 보석 자리에 필요한 두께를 고려할 수 있습니다. 이미 착용한 반지라면 안쪽 각인과 형상, 작업할 부분의 실제 두께부터 확인해야 합니다. 새 반지의 탄생석 옵션 금액을 가지고 있는 반지의 가공비로 그대로 적용하기 어려운 이유입니다.",
      "사진을 보낼 때는 안쪽 글씨가 읽히는 컷과 밴드 단면이 보이는 옆면 컷을 준비하세요. 호수 조절도 원한다면 먼저 알려 주세요. 보석을 놓을 자리와 호수 조절을 검토할 부분을 한 번에 살펴볼 수 있습니다. 최종 가능 여부는 실물 확인이 필요할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 주문제작 상담에 보낼 견적 요청 예시",
    "paragraphs": [
      "“커플링 두 짝을 새로 맞추려고 합니다. 한 짝 안쪽에만 9월 탄생석인 사파이어 한 알을 넣고 싶어요. 같은 소재와 폭으로 두 짝 모두 보석이 없을 때의 총액과, 한 짝에 넣을 때의 총액을 알려주세요.” 이렇게 요청하면 어떤 선택 때문에 금액이 달라졌는지 알아보기 쉽습니다.",
      "귀족에 문의할 때는 참고 디자인과 예산 범위, 두 분의 호수, 희망 수령일을 함께 적어 주세요. 아직 정하지 못한 항목은 비워 두셔도 됩니다. 새 주문제작에는 최소 3주가 걸리므로 예식이나 기념일에 맞춰야 한다면 원하는 보석의 수급과 수령 가능일을 함께 확인하세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "보석을 직접 준비할 경우 구매 전에 크기와 세팅 가능 여부를 확인하세요. GIA는 보석의 내구성을 볼 때 긁힘에 대한 저항, 충격에 견디는 정도, 열이나 화학물질에 대한 안정성을 함께 설명합니다.",
  "안쪽 세팅의 제작 사례가 있어도 모든 웨딩밴드에서 같은 구성이 가능한 것은 아닙니다. 현재 반지 사진이나 도안을 기준으로 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/family-birthstone-ring-custom-order",
    "label": "가족 탄생석을 고르는 방법",
    "description": "여러 사람의 탄생석을 담고 싶을 때 보석 구성을 살펴보세요."
  },
  {
    "to": "/guide/couple-ring-engraving-guide",
    "label": "커플링 안쪽 각인 정하기",
    "description": "보석 옆에 넣을 문구의 길이와 서체를 비교해 보세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "반지 사진과 원하는 보석으로 제작 가능 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '반지 안쪽 탄생석, 추가 비용은 어떻게 비교할까?'
const gmArticleLead = '반지 안쪽 탄생석의 추가 비용은 같은 웨딩밴드에 보석을 넣었을 때와 넣지 않았을 때의 총액 차이입니다. 두 견적에서 금의 함량과 반지 폭·호수를 같게 맞추고, 어느 쪽 반지에 어떤 보석을 몇 알 넣는지 적어 주세요. 그래야 보석값과 세팅에 드는 공임이 전체 예산을 얼마나 바꾸는지 보입니다.'
const gmArticleCategory = '비용'
const gmArticleKeyword = '반지 안쪽 탄생석'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '반지 안쪽 탄생석 견적 상담'
const gmHeroAlt = '겉면이 매끈한 금빛 반지 안쪽에 파란 보석 한 알이 들어간 모습'
const gmHeroCaption = '손가락에 닿는 면에 푸른 보석 한 알을 넣은 웨딩밴드의 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '안쪽 보석의 디자인 사례는 Taylor & Hart의 Signature Ruby, 보석의 내구성 기준은 미국보석연구소(GIA)의 설명을 참고했습니다. 제작 기간은 귀족 주문제작 기준이며, 표의 세 가지 구성은 견적 비교를 위한 예시입니다.'
const gmSources = [
  {
    "label": "Taylor & Hart · 반지 안쪽 보석 디자인",
    "url": "https://taylorandhart.com/about-us/signature-ruby",
    "note": "디자인이 허용하는 경우 밴드 내부에 루비를 넣고 다른 보석을 선택할 수 있는 제작 사례를 확인했습니다."
  },
  {
    "label": "GIA · 보석의 내구성을 보는 세 기준",
    "url": "https://4cs.gia.edu/en-us/blog/more-than-mohs-scale-gem-durability/",
    "note": "보석의 내구성은 경도와 인성, 안정성을 함께 고려한다는 설명을 확인했습니다."
  },
  {
    "label": "귀족 · 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "참고 디자인을 바탕으로 진행하는 주문제작 상담과 최소 3주 일정을 확인했습니다."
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
