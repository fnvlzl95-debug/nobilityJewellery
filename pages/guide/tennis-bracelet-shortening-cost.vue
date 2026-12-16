<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/tennis-bracelet-shortening-cost'
const pageTitle = '테니스 팔찌 마디 제거 비용과 줄일 길이 계산법 | 귀족'
const pageDescription = '테니스 팔찌를 1cm 줄이면 몇 마디를 빼야 할까요? 마디 간격으로 예상 길이를 계산하고, 잠금장치 재연결 비용과 뺀 다이아몬드 반환 여부까지 견적에서 확인하는 방법을 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/tennis-bracelet-shortening-cost-hero.webp`
const publishedAt = '2026-12-16'
const updatedAt = ''
const faqItems = [
  {
    "question": "테니스 팔찌는 한 마디만 줄일 수 있나요?",
    "answer": "한 마디씩 분리할 수 있고 남은 끝에 잠금장치를 다시 달 수 있다면 가능합니다. 한 번에 여러 알이 이어진 구조라면 한 알 단위로 줄이기 어려울 수 있습니다."
  },
  {
    "question": "팔찌를 두 마디 줄이면 한 마디 비용의 두 배인가요?",
    "answer": "마디 수만으로 계산하기 어렵습니다. 같은 위치에서 연속으로 두 마디를 뺄 때와 양쪽 끝을 각각 작업할 때는 다시 연결할 곳이 다를 수 있습니다. 두 경우의 총액을 따로 물어보세요."
  },
  {
    "question": "상품에 3mm라고 적혀 있으면 한 마디도 3mm인가요?",
    "answer": "상품의 3mm는 보석 지름이나 팔찌 폭을 가리킬 수 있습니다. 길이 계산에는 팔찌를 따라 이웃한 마디의 같은 지점 사이를 잰 거리가 필요합니다."
  },
  {
    "question": "뺀 금과 다이아몬드 값만큼 수리비가 줄어드나요?",
    "answer": "분리한 마디를 돌려받는 조건이라면 그 가치를 수리비에서 미리 빼고 계산하지 마세요. 부품 반환 여부와 실제 결제할 금액을 함께 확인하세요."
  },
  {
    "question": "사진만으로 줄이기 비용을 확정할 수 있나요?",
    "answer": "사진으로는 희망 길이와 잠금 구조를 먼저 살펴볼 수 있습니다. 연결부 마모나 보석 고정 상태에 따라 추가 작업이 필요할 수 있어 최종 견적은 실물 확인 후 안내합니다."
  }
]
const quickAnswers = [
  "마디 간격은 보석 지름과 다를 수 있습니다. 같은 크기의 보석이 한 알씩 이어진 팔찌라면 이웃한 두 보석의 중심 사이를 재 보세요.",
  "기존 잠금장치를 옮겨 달 때와 새 장식으로 교체할 때는 견적 항목이 다릅니다. 부품값과 추가 수리비가 각각 얼마인지 물어보세요.",
  "다이아몬드가 박힌 마디를 뺀다면 작업 전에 돌려받을 마디 수와 보석 수를 확인하세요. 나중에 길이를 다시 늘릴 때 도움이 됩니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "1cm를 줄이려면 몇 마디를 빼야 하나요?",
    "paragraphs": [
      "같은 크기의 보석이 한 알씩 이어진 팔찌를 펼쳐 보세요. 첫 번째 보석 중심부터 여섯 번째 보석 중심까지는 다섯 칸입니다. 이 거리가 15mm라면 한 칸은 약 3mm입니다. 보석 지름만 재면 옆 마디와의 간격이 빠집니다.",
      "예를 들어 현재 길이가 17cm이고 희망 길이가 16cm라면, 한 칸이 3mm인 팔찌는 세 마디를 뺐을 때 약 16.1cm, 네 마디를 뺐을 때 약 15.8cm가 됩니다. 두 경우 모두 잠금장치가 차지하는 길이가 그대로라고 가정한 계산입니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "한 마디 간격",
        "빼는 마디 수",
        "17cm 팔찌의 예상 길이"
      ],
      "rows": [
        [
          "2.5mm",
          "4개",
          "16.0cm"
        ],
        [
          "3mm",
          "3개",
          "16.1cm"
        ],
        [
          "3mm",
          "4개",
          "15.8cm"
        ],
        [
          "5mm",
          "2개",
          "16.0cm"
        ]
      ]
    }
  },
  {
    "title": "테니스 팔찌 줄이기 비용에 잠금장치도 포함될까요?",
    "paragraphs": [
      "잠금장치 옆 마디를 빼는 구조라면 남은 끝에 잠금장치를 다시 달아야 합니다. 두 곳에 견적을 문의할 때는 “기존 잠금장치를 다시 달고 보조 잠금까지 확인한 금액인가요?”라고 물어보세요. 그래야 같은 작업 범위로 금액을 비교할 수 있습니다.",
      "평소 잠금쇠가 헐거웠다면 그 증상도 알려주세요. 기존 장식을 그대로 쓸 때의 비용과 수리하거나 교체할 때 추가되는 금액을 나눠 요청하세요. 마디를 하나 더 빼는 경우에도 총액이 달라지는지 함께 확인하면 됩니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "보석 크기가 가운데로 갈수록 커진다면요?",
    "paragraphs": [
      "가운데 보석이 가장 큰 팔찌는 어느 쪽에서 몇 마디를 빼느냐에 따라 잠갔을 때 큰 보석의 위치가 달라질 수 있습니다. 양 끝의 작은 마디 간격을 따로 보고, 잠금장치와 중심 장식이 서로 마주 보는지도 확인해 보세요.",
      "한쪽에서 세 마디를 빼는 안과 양쪽에서 나눠 빼는 안을 비교한다면, 각각 어느 연결부를 다시 작업해야 하는지 물어보세요. 여러 보석이 한 덩어리로 움직이는 디자인은 실제 분리할 수 있는 단위부터 확인해야 합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "빼낸 다이아몬드와 금은 어떻게 되나요?",
    "paragraphs": [
      "한 마디에 다이아몬드 한 알이 들어간 팔찌에서 세 마디를 뺀다면, 팔찌에 남는 보석은 세 알 줄어듭니다. 작업을 맡기기 전에 보석이 물린 상태로 세 마디를 모두 돌려받을 수 있는지, 분리 과정에서 손상될 수 있는 부분이 있는지 물어보세요.",
      "나중에 길이를 늘리려면 금속 색과 보석 크기, 옆 마디와 맞물리는 부분까지 맞아야 합니다. 돌려받은 마디를 작은 봉투에 넣고 원래 길이와 뺀 개수를 적어 두세요. 다시 연결할 수 있는지는 보관한 부품과 팔찌 상태를 함께 보고 판단합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 견적을 문의할 때 어떤 사진이 필요한가요?",
    "paragraphs": [
      "팔찌를 자 옆에 편 전체 사진과 잠금장치를 열어 양쪽 끝이 보이게 찍은 사진을 준비하세요. 마디가 연결된 뒷면도 가까이 찍어 주시면 좋습니다. 길이를 잴 때 잠금쇠 안으로 들어가는 부분을 포함했다면 그 점도 알려주세요.",
      "예를 들어 이렇게 문의할 수 있습니다. “14K 테니스 팔찌가 손등까지 내려와요. 지금 17cm이고 16cm 정도를 원합니다. 기존 잠금장치를 쓰면 몇 마디를 뺄 수 있나요? 재연결까지 포함한 비용과 뺀 마디를 돌려받을 수 있는지도 궁금합니다.”"
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "표의 숫자는 마디 간격이 일정한 가상 예시입니다. 실제 길이와 수리 비용은 연결 구조와 잠금장치 상태를 확인한 뒤 안내합니다.",
  "마디를 직접 비틀거나 벌리면 연결부와 보석을 잡는 부분이 손상될 수 있습니다. 사진을 찍을 때도 자연스럽게 펴지는 범위까지만 펼쳐 주세요."
]
const relatedLinks = [
  {
    "to": "/guide/tennis-bracelet-structure-selection-guide",
    "label": "테니스 팔찌 세팅과 잠금장치 종류",
    "description": "내 팔찌의 보석과 잠금장치가 어떻게 고정되는지 살펴보세요."
  },
  {
    "to": "/guide/bracelet-size-measuring-guide",
    "label": "손목 둘레와 팔찌 길이 재는 법",
    "description": "줄인 뒤 원하는 착용감을 정할 때 참고하세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 수리 상담",
    "description": "팔찌 사진과 원하는 길이로 수리 가능 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '테니스 팔찌 마디 제거 비용과 줄일 길이 계산법'
const gmArticleLead = '테니스 팔찌 마디 제거 비용은 보석이 물린 마디를 분리하고 잠금장치를 다시 연결하는 작업 범위에 따라 정해집니다. 한 마디 간격이 3mm라면 세 마디를 빼면 약 9mm, 네 마디를 빼면 약 12mm가 줄어듭니다. 1cm 정도 줄이고 싶다면 두 길이의 착용감과 견적을 비교해 보세요.'
const gmArticleCategory = '비용'
const gmArticleKeyword = '테니스 팔찌 마디 제거 비용'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '테니스 팔찌 길이 조절 견적'
const gmHeroAlt = '둥근 보석을 한 줄로 연결한 테니스 팔찌와 그 아래 따로 놓인 두 마디'
const gmHeroCaption = '보석이 물린 채로 분리한 두 마디를 팔찌 아래에 놓은 AI 생성 예시입니다. 실제 수리 사례는 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '테니스 팔찌의 세팅과 잠금 구조는 미국보석연구소(GIA), 마디 분리와 재연결 과정은 JewelryRepair.com의 수리 설명을 참고했습니다. 길이 비교표는 계산 예시이며 해외 업체의 요금이나 반환 조건은 귀족의 정책과 다를 수 있습니다.'
const gmSources = [
  {
    "label": "GIA — Tennis Bracelet Buying Guide",
    "url": "https://4cs.gia.edu/en-us/blog/tennis-bracelet-buying-guide/",
    "note": "보석이 한 줄로 이어지는 유연한 밴드와 잠금장치, 보석을 고정하는 다양한 세팅 방식을 설명합니다."
  },
  {
    "label": "JewelryRepair.com — Can a Tennis Bracelet Be Resized?",
    "url": "https://jewelryrepair.com/blogs/answers/can-a-tennis-bracelet-be-shortened-or-lengthened",
    "note": "보석이 세팅된 마디를 분리하고 잠금장치를 다시 연결하는 사례와 길이를 늘릴 때 기존 마디가 유용한 이유를 설명합니다."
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
