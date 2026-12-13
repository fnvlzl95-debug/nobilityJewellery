<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-ring-setting-types'
const pageTitle = '다이아 반지 세팅 종류｜프롱·베젤·파베·채널, 예물 선택 기준 | 귀족'
const pageDescription = '다이아 반지 세팅은 반짝임, 걸림, 안정성, 관리 편의성을 함께 비교해야 합니다. 프롱·베젤·파베·채널 차이와 예물 반지 상담 전 확인할 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-ring-setting-types-comparison.webp`
const publishedAt = '2026-08-25'

const faqItems = [
  {
    "question": "다이아 반지 세팅 종류 중 어떤 방식부터 비교하면 좋나요?",
    "answer": "메인 다이아를 돋보이게 할지, 걸림을 줄일지, 밴드 장식을 더할지부터 정하면 비교가 쉬워집니다. 메인 스톤 표현은 프롱, 가장자리 보호감과 낮은 높이는 베젤, 밴드의 보석 장식은 파베와 채널을 중심으로 살펴볼 수 있습니다."
  },
  {
    "question": "프롱 세팅은 잘 빠지나요?",
    "answer": "세팅 상태는 디자인과 착용 상태에 따라 달라질 수 있습니다. 발의 걸림이 늘거나 스톤의 흔들림이 느껴지면 점검을 요청하세요."
  },
  {
    "question": "베젤 세팅은 프롱 세팅과 무엇이 다른가요?",
    "answer": "프롱은 금속 발로 스톤을 잡고, 베젤은 금속 테두리가 스톤 둘레를 감싸는 구조입니다. 스톤이 보이는 면적, 반지 높이, 가장자리 보호감을 실물에서 비교해 보세요."
  },
  {
    "question": "파베 세팅과 채널 세팅은 어떤 차이가 있나요?",
    "answer": "두 방식 모두 여러 작은 보석을 배치할 수 있지만 구조가 다릅니다. 파베는 작은 보석을 가깝게 배치해 촘촘한 표면 반짝임을 만들고, 채널은 금속 라인 사이에 보석을 정렬해 정돈된 인상을 만듭니다."
  },
  {
    "question": "예물 반지 제작 전 무엇을 상담해야 하나요?",
    "answer": "원하는 스톤과 디자인 사진, 착용 습관, 반지 높이, 밴드 두께, 소재 후보를 먼저 정리하세요. 특정 스톤과 세팅의 제작 가능 여부, 가격과 기간은 제품 사양을 확인한 뒤 상담하며, 사이즈 조절과 점검 조건도 함께 확인하는 것이 좋습니다."
  }
]

const quickAnswers = [
  "프롱은 메인 다이아가 잘 드러나는 대신 높이에 따라 걸림을 확인해야 하고, 베젤은 가장자리를 감싸 안정감과 낮은 걸림을 우선할 때 비교할 수 있습니다.",
  "파베는 작은 보석으로 밴드의 화려함을 더하는 방식이며, 채널은 금속 라인 사이에 보석을 정렬해 정돈된 인상을 만드는 방식입니다.",
  "예물 반지는 손 사용량, 반지 높이, 걸림, 밴드 두께와 함께 해당 디자인의 사이즈 조절·점검 조건을 상담 시 확인하세요."
]

const sections = [
  {
    "title": "반짝임·걸림·밴드 장식으로 먼저 고르기",
    "paragraphs": [
      "다이아 반지 세팅은 단순한 디자인 이름이 아니라 스톤을 고정하고 보이게 하는 구조입니다. 같은 모양과 크기의 다이아몬드라도 세팅에 따라 메인 스톤이 드러나는 정도, 반지 높이, 손에 닿는 느낌, 밴드의 장식성이 달라질 수 있습니다.",
      "반짝임을 우선하면 메인 스톤이 드러나는 프롱을, 낮은 걸림과 가장자리 보호감을 우선하면 베젤을 비교해볼 수 있습니다. 밴드까지 반짝이는 인상을 원하면 파베를, 금속 라인 안에 정돈된 보석 배열을 원하면 채널을 살펴보세요."
    ],
    "bullets": [
      "반짝임 우선: 메인 다이아가 드러나는 프롱 세팅을 비교",
      "낮은 걸림 우선: 스톤 둘레를 감싸는 베젤 세팅을 비교",
      "밴드 장식 우선: 촘촘한 파베 또는 정렬된 채널 세팅을 비교"
    ]
  },
  {
    "title": "프롱 세팅: 메인 다이아를 돋보이게 볼 때",
    "paragraphs": [
      "프롱 세팅은 금속 발로 스톤을 잡는 구조입니다. 스톤의 옆면과 윗면이 비교적 잘 드러나는 형태라 메인 다이아의 존재감을 중심으로 반지를 고를 때 자주 비교합니다. 발의 개수와 모양, 스톤을 올리는 높이에 따라 정면과 옆면의 인상이 달라질 수 있습니다.",
      "높이가 있는 디자인은 옷감이나 머리카락 등에 닿는 느낌이 달라질 수 있으므로, 실제로 착용해 손을 쥐고 펴는 동작을 해보는 편이 좋습니다. 착용 중 흔들림이나 이전과 다른 걸림이 느껴지면 세팅 상태를 점검해 보세요."
    ],
    "bullets": [
      "확인할 점: 발의 개수와 굵기, 반지 높이, 옆면 구조",
      "비교할 점: 메인 스톤의 노출 정도와 일상 착용 시 걸림",
      "상담 시 질문: 선택한 스톤과 디자인으로 제작 가능한지, 점검 조건은 무엇인지"
    ]
  },
  {
    "title": "베젤 세팅: 가장자리 보호감과 낮은 걸림을 볼 때",
    "paragraphs": [
      "베젤 세팅은 금속 테두리가 스톤 둘레를 감싸는 구조입니다. 프롱 세팅과 비교하면 스톤 가장자리를 감싸는 금속의 비중이 커서, 낮게 자리한 인상과 가장자리 보호감을 중요하게 볼 때 후보가 될 수 있습니다.",
      "테두리의 두께와 스톤이 보이는 면적은 디자인마다 다릅니다. 따라서 베젤 세팅을 고를 때는 정면뿐 아니라 옆면에서 반지 높이를 보고, 금속 테두리와 밴드의 비율이 원하는 인상에 맞는지 실물로 확인하는 것이 좋습니다."
    ],
    "bullets": [
      "확인할 점: 금속 테두리 두께, 스톤이 보이는 면적, 밴드와의 비율",
      "비교할 점: 반지 높이와 손 사용 중 닿는 느낌",
      "상담 시 질문: 선택한 스톤 크기와 모양에 맞는 베젤 제작 가능 여부"
    ]
  },
  {
    "title": "파베 세팅: 밴드의 촘촘한 반짝임을 볼 때",
    "paragraphs": [
      "파베 세팅은 밴드 표면에 여러 작은 보석을 가깝게 배치해 반짝이는 인상을 만드는 방식입니다. 메인 다이아뿐 아니라 밴드까지 화려하게 보이기를 원할 때 비교할 수 있습니다. 작은 보석의 크기와 배열 범위에 따라 반지의 표면감은 달라집니다.",
      "작은 보석이 여러 개 있는 디자인은 세척 방법과 점검 기준을 상담 시 확인하세요. 작은 보석이 있는 반지의 일상 관리가 궁금하다면 다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서를 함께 확인하세요."
    ],
    "bullets": [
      "확인할 점: 작은 보석의 배열 범위, 밴드 폭, 옆면 마감",
      "비교할 점: 밴드 장식의 밀도와 손가락에서 보이는 반짝임",
      "관리 전 확인: 해당 디자인에 맞는 세척 방법과 점검 조건"
    ]
  },
  {
    "title": "채널 세팅: 금속 라인 안의 정돈된 배열을 볼 때",
    "paragraphs": [
      "채널 세팅은 두 금속 벽 사이에 작은 보석을 정렬하는 방식입니다. 작은 보석이 밴드에 이어지면서도 금속 라인이 함께 보이므로, 파베와는 다른 정돈된 인상을 비교할 수 있습니다.",
      "실물에서는 보석 배열이 고른지, 금속 벽의 높이가 어떤지, 밴드 옆면 마감이 매끄러운지를 확인하세요. 같은 채널 세팅이라도 보석을 넣은 범위와 밴드의 두께에 따라 착용감과 전체 인상이 달라질 수 있습니다."
    ],
    "bullets": [
      "확인할 점: 보석 배열, 금속 벽 높이, 밴드 옆면 마감",
      "비교할 점: 보석이 들어간 범위와 밴드 두께",
      "상담 시 질문: 선택한 디자인의 사이즈 조절·점검 조건"
    ]
  },
  {
    "title": "예물 반지는 착용 습관과 함께 비교하기",
    "paragraphs": [
      "예물 반지는 사진 속 정면 모습뿐 아니라 일상에서 어떻게 착용할지도 함께 고려해야 합니다. 업무·운동·장갑 착용 중 반지를 계속 착용하는지에 따라 세팅 높이와 걸림에 대한 체감이 달라질 수 있습니다. 집안일이나 수면 중 착용 여부도 상담 전에 정리해두면 비교에 도움이 됩니다.",
      "손 사용이 많은 편이라면 낮은 높이의 프롱, 베젤, 채널처럼 서로 다른 구조를 실제 착용감으로 비교해볼 수 있습니다. 반대로 특별한 날의 존재감이나 메인 다이아 표현을 우선한다면 프롱과 파베 조합도 후보가 될 수 있습니다. 어느 방식이 적합한지는 디자인과 착용 상태에 따라 달라집니다."
    ],
    "bullets": [
      "손 사용이 많은 경우: 반지 높이와 걸림을 직접 확인",
      "반짝임을 우선하는 경우: 메인 스톤 표현과 밴드 장식을 함께 비교",
      "장갑을 자주 착용하는 경우: 발과 밴드 옆면의 닿는 느낌 확인",
      "사이즈 변화가 걱정되는 경우: 해당 디자인의 사이즈 조절 조건을 상담 시 확인"
    ]
  },
  {
    "title": "상담 전 체크리스트",
    "paragraphs": [
      "원하는 디자인이 있다면 정면 사진뿐 아니라 옆면과 높이가 보이는 사진도 준비하세요. 다이아 크기와 반지 소재, 밴드 두께, 세팅 높이를 함께 이야기해야 원하는 분위기와 착용감을 더 구체적으로 비교할 수 있습니다.",
      "특정 스톤과 세팅의 제작 가능 여부, 가격과 기간은 제품 사양을 확인한 뒤 상담합니다. 사이즈 조절 범위와 사후 점검 여부도 디자인과 상담 시점의 조건에 따라 달라질 수 있으므로 함께 확인하세요. 기존 다이아 반지의 구조 변경이나 보석 재사용을 고려한다면 다이아 반지 리세팅 비용, 기존 보석 재사용 견적 기준도 확인하세요."
    ],
    "bullets": [
      "원하는 디자인의 정면·옆면 사진",
      "착용 빈도와 손 사용량, 장갑·운동·수면 중 착용 여부",
      "원하는 다이아 크기와 예산 범위",
      "반지 소재와 밴드 두께 후보",
      "세팅 높이, 사이즈 조절 조건, 사후 점검 가능 여부",
      "특정 스톤과 세팅의 제작 가능 여부, 가격, 기간"
    ]
  }
]

const cautions = [
  "세팅별 인상과 착용감은 스톤의 모양·크기, 반지 비율, 제작 방식에 따라 달라질 수 있으므로 실물 확인과 상담이 필요합니다.",
  "프롱의 걸림이나 스톤의 흔들림처럼 이전과 다른 상태가 느껴지면 계속 착용하기보다 점검을 요청하세요.",
  "작은 보석이 여러 개 있는 파베·채널 디자인은 세척 방법과 점검 조건을 해당 제품 기준으로 확인하는 것이 좋습니다.",
  "가격, 제작 기간, 사이즈 조절 범위와 사후 점검 조건은 제품 사양과 상담 시점에 따라 달라질 수 있습니다."
]

const relatedLinks = [
  {
    "to": "/guide/diamond-ring-cleaning-care",
    "label": "다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서",
    "description": "작은 보석이 있는 반지의 세척과 건조, 세팅 상태 확인 순서를 살펴보세요."
  },
  {
    "to": "/guide/diamond-ring-resetting-cost",
    "label": "다이아 반지 리세팅 비용, 기존 보석 재사용 견적 기준",
    "description": "기존 반지의 구조 변경 또는 보석 재사용을 검토할 때 확인할 항목을 정리했습니다."
  },
  {
    "to": "/guide/diamond-cut-shapes-guide",
    "label": "다이아몬드 컷 종류, 라운드·오벌·쿠션·페어·에메랄드 비교",
    "description": "다이아몬드 모양별 인상과 세팅 상담 전 비교 기준을 확인하세요."
  },
  {
    "to": "/guide/cubic-moissanite-diamond-difference",
    "label": "큐빅·모이사나이트·다이아 차이: 예물 반지 비교 기준",
    "description": "재료와 제품 표기, 세팅 조건, 감정 문서 필요 여부를 비교합니다."
  }
]

const updatedAt = '2026-08-25'
// guide-manager:data:start
const gmArticleTitle = '다이아 반지 세팅 종류｜프롱·베젤·파베·채널, 예물 선택 기준'
const gmArticleLead = '어떤 세팅이 가장 좋다고 단정하기보다 메인 다이아를 돋보이게 할지, 걸림을 줄일지, 밴드의 반짝임을 더할지부터 정하면 선택이 쉬워집니다. 프롱은 메인 스톤 표현, 베젤은 가장자리 보호감, 파베와 채널은 밴드 장식 방식에 초점이 있습니다. 실제 선택 전에는 반지 높이와 손 사용 습관, 해당 디자인의 점검·사이즈 조절 조건을 함께 확인하세요.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '다이아 반지 세팅 종류'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '다이아 반지 세팅 상담'
const gmHeroAlt = '프롱, 베젤, 파베, 채널 구조가 각각 적용된 다이아몬드 반지 네 개를 비교한 이미지'
const gmSourceNote = '프롱·베젤·파베·채널의 기본 구조 설명은 보석 교육기관과 업계 협회 자료를 참고했습니다. 확인일: 2026-08-25.'
const gmSources = [
  {
    "label": "GIA Guide to Ring Settings",
    "url": "https://4cs.gia.edu/en-us/blog/guide-to-ring-settings/",
    "note": "프롱·베젤·파베·채널 등 대표 반지 세팅의 구조와 특징을 설명합니다. 확인일: 2026-08-25."
  },
  {
    "label": "Jewelers of America · Rings",
    "url": "https://www.jewelers.org/find-a-jeweler/buying-guides/jewelry-styles/rings/",
    "note": "반지의 디자인과 보석을 고정하는 세팅 방식의 차이를 살펴볼 수 있습니다."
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
        { name: '다이아 반지 세팅 종류', path: pagePath },
      ])),
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDescription,
        image: ogImage,
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        mainEntityOfPage: `${siteConfig.url}${pagePath}`,
        author: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
        publisher: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: siteConfig.name, url: siteConfig.url },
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
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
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
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
    :source-note="gmSourceNote"
    :sources="gmSources"
  />
</template>
