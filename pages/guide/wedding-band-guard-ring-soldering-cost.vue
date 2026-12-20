<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/wedding-band-guard-ring-soldering-cost'
const pageTitle = '결혼반지와 가드링 붙이기 비용, 견적 확인법 | 귀족'
const pageDescription = '결혼반지와 가드링을 붙일 때 접합 비용에 호수 조절과 표면 마감이 포함되는지 확인하세요. 두 반지가 따로 돌아갈 때와 함께 돌아갈 때의 차이, 나중에 분리할 때 필요한 작업을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/wedding-band-guard-ring-soldering-cost-hero.webp`
const publishedAt = '2026-12-20'
const updatedAt = ''
const faqItems = [
  {
    "question": "결혼반지와 가드링을 붙이면 사이의 틈도 없어지나요?",
    "answer": "두 반지를 고정해도 중심석을 받치는 부분이 가드링 옆면에 먼저 닿으면 틈이 남을 수 있습니다. 틈을 줄이는 것이 목적이라면 옆에서 찍은 사진을 먼저 보여주세요."
  },
  {
    "question": "반지 두 개를 녹여서 새로 만드는 것과 같은 작업인가요?",
    "answer": "접합은 기존 반지의 형태를 살려 두 밴드를 연결합니다. 두 반지의 금을 활용해 디자인부터 바꾸고 싶다면 리폼으로 문의하세요."
  },
  {
    "question": "가드링을 위에 붙일지 아래에 붙일지 어떻게 정하나요?",
    "answer": "손끝 쪽과 손바닥 쪽에 번갈아 끼고 정면과 옆면을 비교하세요. 사진을 보낼 때는 어느 쪽이 손끝 방향인지 표시하면 고정할 순서를 정확히 전달할 수 있습니다."
  },
  {
    "question": "반지 안쪽에 새긴 날짜가 지워질 수 있나요?",
    "answer": "각인 위치가 접합하거나 마감을 다듬을 곳과 겹치는지 확인해야 합니다. 남기고 싶은 날짜와 문구를 미리 알려주고 해당 부분을 피할 수 있는지 물어보세요."
  },
  {
    "question": "붙인 반지를 나중에 한 호 늘리면 비용이 더 드나요?",
    "answer": "두 반지를 분리해 각각 크기를 조절한 뒤 다시 붙여야 한다면 작업이 늘어납니다. 분리와 재접합이 필요한 구조인지, 마감까지 포함한 견적인지 확인하세요."
  }
]
const quickAnswers = [
  "가드링만 옆으로 돌아가서 곡선이 중심석과 어긋난다면 두 반지를 고정하는 방법을 검토할 수 있습니다. 두 반지가 함께 돌아간다면 먼저 착용감을 확인하세요.",
  "접합은 두 반지를 맞댄 상태로 금속 부분을 이어 붙이는 작업입니다. 붙인 뒤에는 결혼반지만 따로 빼서 착용할 수 없습니다.",
  "나중에 다시 분리하려면 접합부를 끊고 두 반지의 표면을 각각 다듬어야 할 수 있습니다. 원래 무늬나 광택이 중요한 부분은 작업 전에 사진으로 남겨 두세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "가드링만 돌아가나요, 두 반지가 같이 돌아가나요?",
    "paragraphs": [
      "곡선 가드링의 가장 낮은 부분을 다이아몬드 바로 아래에 맞춰 보세요. 평소처럼 착용한 뒤 다이아몬드는 손등 가운데에 있는데 곡선만 옆으로 밀렸다면 두 반지가 서로 다른 방향으로 움직인 것입니다. 이때 접합하면 두 장식의 상대적인 위치를 유지할 수 있습니다.",
      "반대로 다이아몬드와 곡선이 맞물린 채 둘 다 손가락 옆으로 내려간다면 이미 두 반지의 정렬은 잘 맞는 상태입니다. 이 경우 접합만으로 회전을 막기는 어렵습니다. 두 개를 함께 꼈을 때 남는 여유와 장식의 무게 균형부터 살펴보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "반지 두 개를 붙이는 견적은 어떻게 비교하나요?",
    "paragraphs": [
      "예를 들어 한 곳은 두 반지를 고정하고 연결 부위만 다듬는 비용을, 다른 곳은 가드링 호수 조절과 두 반지 전체의 광택 작업까지 포함한 금액을 안내할 수 있습니다. 이때는 어느 작업이 꼭 필요하고 어떤 작업이 선택 사항인지부터 구분하세요.",
      "특히 한쪽은 무광이고 다른 쪽은 유광인 조합이라면 두 표면을 각각 어떻게 마무리할지 확인하세요. 기존 질감을 그대로 두고 싶은 부분을 사진에 표시하면 원하는 마감 범위를 설명하기 좋습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "견적 항목",
        "비교할 내용",
        "상담 때 물어볼 질문"
      ],
      "rows": [
        [
          "접합",
          "두 반지를 고정할 위치",
          "원하는 방향으로 맞춘 채 고정할 수 있나요?"
        ],
        [
          "호수 조절",
          "조절이 필요한 반지와 추가 비용",
          "가드링만 조절해도 되나요?"
        ],
        [
          "보석 점검",
          "고정 상태 확인과 실제 보강 작업",
          "보강이 필요하면 작업 전에 비용을 알 수 있나요?"
        ],
        [
          "표면 마감",
          "연결 부위만 정리할지 전체를 다듬을지",
          "한쪽의 무광 무늬를 남길 수 있나요?"
        ]
      ]
    }
  },
  {
    "title": "붙이기 전에 두 반지의 호수를 다시 봐야 할까요?",
    "paragraphs": [
      "두 반지가 모두 12호라도 평소 한 개씩 끼던 때와 두 개를 나란히 끼는 날의 느낌은 다를 수 있습니다. 폭 3mm인 결혼반지와 2mm인 가드링을 빈틈없이 붙여 놓으면 두 줄이 차지하는 폭은 약 5mm입니다. 이 숫자만으로 조절할 호수를 정할 수는 없습니다.",
      "고정하려는 순서대로 두 개를 함께 끼고 관절을 지날 때와 손을 쥘 때의 느낌을 확인하세요. 미국보석연구소(GIA)는 둘레 전체에 보석이 이어진 이터니티 반지의 크기 조절이 어려울 수 있다고 설명합니다. 이런 가드링이라면 접합 전에 조절할 수 있는 범위부터 물어보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "나중에 분리해서 원래대로 쓸 수 있나요?",
    "paragraphs": [
      "붙인 두 반지를 다시 나누려면 접합한 곳을 절단하고 각 반지에 남은 흔적을 다듬는 작업이 필요할 수 있습니다. 섬세한 무늬나 보석이 접합부와 가까우면 흔적이 남을 가능성도 있어, 처음과 같은 상태로 돌아갈 수 있다고 단정하기 어렵습니다.",
      "평일에는 결혼반지만 끼고 주말에 가드링을 더하는 편이라면 지금처럼 따로 두는 편이 실용적입니다. 반대로 매일 같은 조합을 착용하고 하루에도 여러 번 가드링 방향을 맞춘다면 접합 가능 여부와 향후 분리 비용을 함께 문의해 보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 사진으로 상담할 때 무엇을 보여줄까요?",
    "paragraphs": [
      "두 반지를 원하는 방향으로 겹친 정면 사진과 두 밴드 사이의 틈이 보이는 옆면 사진을 준비하세요. 따로 놓고 찍은 안쪽 각인 사진도 있으면 좋습니다. 14K와 18K처럼 소재 표기가 다르다면 어느 쪽이 가드링인지 표시해 주세요.",
      "“결혼반지는 제자리에 있는데 가드링만 돌아갑니다. 사진처럼 곡선을 다이아 아래에 고정할 수 있나요? 무광 부분을 유지하고 싶습니다. 호수 조절이 필요한 경우와 그대로 붙이는 경우의 총액을 각각 알고 싶습니다.” 이렇게 문의하면 불편한 점과 원하는 마감을 한 번에 전할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "두 반지를 손으로 강하게 눌러 틈을 없애거나 접착제로 임시 고정하지 마세요. 자연스럽게 맞닿는 상태로 사진을 찍어 주세요.",
  "사진은 상담에 참고하는 자료입니다. 실제 접합 가능 여부와 비용은 두 반지의 소재, 두께, 보석 고정 상태를 확인한 뒤 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/ring-spinning-fit-balance-guide",
    "label": "반지가 통째로 돌아가는 이유",
    "description": "두 반지가 함께 돌아갈 때 호수와 무게 균형을 살펴보세요."
  },
  {
    "to": "/guide/wedding-band-guard-ring-guide",
    "label": "가드링의 곡선과 높이 확인하기",
    "description": "중심석 아래에 틈이 생길 때 두 반지가 닿는 위치를 비교하세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 반지 수리 상담",
    "description": "두 반지의 정면과 옆면 사진으로 작업 가능 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '결혼반지와 가드링 붙이기 비용, 견적 확인법'
const gmArticleLead = '가드링 붙이기 비용은 두 반지의 소재와 보석 배치, 호수 조절과 표면 마감이 필요한지에 따라 정해집니다. 견적을 받을 때는 지금 상태로 두 반지를 붙이는 금액과, 크기나 마감까지 손본 뒤의 총액을 나눠 물어보세요.'
const gmArticleCategory = '비용'
const gmArticleKeyword = '가드링 붙이기 비용'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '결혼반지와 가드링 접합 가능 여부와 비용'
const gmHeroAlt = '둥근 중심석이 있는 금색 반지 아래에 작은 보석을 따라 곡선을 그리는 가드링을 맞춘 모습'
const gmHeroCaption = '가드링의 곡선을 중심석 아래에 맞춘 AI 생성 예시입니다. 두 반지를 실제로 접합한 수리 사례는 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '두 반지를 접합했을 때의 장단점과 분리 방식은 브릴리언트 어스의 안내를, 디자인에 따른 크기 조절 제약은 미국보석연구소(GIA)의 자료를 참고했습니다. 반지 폭과 견적 구성은 비교를 돕기 위한 예시입니다.'
const gmSources = [
  {
    "label": "Brilliant Earth — Soldered Rings",
    "url": "https://www.brilliantearth.com/guides/soldered-rings/",
    "note": "접합으로 두 반지의 정렬을 유지할 수 있으며 소재와 디자인에 따라 비용이 달라지고, 분리와 크기 조절 시 추가 작업이 필요할 수 있습니다."
  },
  {
    "label": "GIA — How to Determine Ring Size: Tips and Ring Size Chart",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size-tips-and-ring-size-chart/",
    "note": "밴드 둘레 전체에 보석을 세팅한 이터니티 반지는 크기 조절이 어려울 수 있습니다."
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
