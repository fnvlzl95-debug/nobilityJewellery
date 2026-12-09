<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/oxidized-silver-ring-cleaning'
const pageTitle = '유화 은반지 세척, 검은 홈도 닦아야 할까? | 귀족'
const pageDescription = '유화 은반지의 검은 홈을 닦기 전 구입 당시 사진과 마감 표시를 확인하세요. 밝은 면의 지문을 닦는 방법, 은 세척액을 피하는 이유, 이미 무늬가 옅어졌을 때의 대처를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/oxidized-silver-ring-cleaning-hero.webp`
const publishedAt = '2026-12-10'
const updatedAt = ''
const faqItems = [
  {
    "question": "유화 은반지의 유화가 무슨 뜻인가요?",
    "answer": "은 표면을 의도적으로 어둡게 처리하는 마감입니다. 홈을 어둡게 남기고 돌출된 은빛 면을 밝게 마무리하면 문양에 명암이 생깁니다."
  },
  {
    "question": "검은 홈은 때가 낀 것처럼 보여도 남겨야 하나요?",
    "answer": "처음부터 어둡게 만든 홈은 남겨 두는 것이 원래 디자인을 보존하는 방법입니다. 실제 이물질이 붙어 있고 마감과 구분하기 어렵다면 뾰족한 도구로 긁기 전 상태를 확인받으세요."
  },
  {
    "question": "유화 은반지에 실버 전용 광택천을 써도 되나요?",
    "answer": "유화 부분에는 피하세요. 제조사가 밝은 면의 광택 관리를 허용한 경우에도 검은 홈에 천이 닿지 않게 하고, 평소 손자국은 무처리 마른 천으로 가볍게 닦으세요."
  },
  {
    "question": "은 세척액에 잠깐만 담그면 괜찮나요?",
    "answer": "짧은 시간이라도 용액은 어두운 홈까지 닿습니다. 유화 색을 유지하려면 담금 세척을 피하고 제품별 관리 지침을 따르세요."
  },
  {
    "question": "유화가 벗겨진 곳만 다시 검게 만들 수 있나요?",
    "answer": "부분 마감 가능 여부는 바탕 소재와 주변 장식, 기존 색을 보고 판단합니다. 달라진 부분과 남기고 싶은 부분을 함께 찍고 사용한 세척제를 알려주세요."
  }
]
const quickAnswers = [
  "처음부터 홈마다 같은 방향으로 짙은 색이 있었다면 구입 사진과 제품 설명의 유화·산화 마감 표시를 확인하세요. 색만 보고 변색을 단정하기는 어렵습니다.",
  "일상 관리에는 약품 없는 부드러운 마른 천을 쓰세요. 은 광택천과 담금형 세척액은 표면의 어두운 색을 없앨 수 있어 유화 부분을 닦는 용도로는 피하세요.",
  "세척 후 홈이 밝아졌다면 더 문지르지 말고 현재 상태를 찍어 두세요. 원래 사진과 비교해 어느 부분의 대비를 되살리고 싶은지 상담할 수 있습니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "검은 부분이 원래 무늬였는지 어떻게 볼까요?",
    "paragraphs": [
      "잎사귀가 새겨진 은반지를 떠올려 보세요. 잎의 볼록한 면은 빛나고, 잎맥과 잎 사이 바탕은 어두워야 선이 또렷하게 보입니다. 이때 검은 홈까지 밝게 만들면 금속의 모양은 그대로여도 무늬가 납작하게 보일 수 있습니다.",
      "가장 좋은 비교 자료는 구입 직후의 사진입니다. 같은 면을 같은 방향으로 돌려 보고, 새로 어두워진 곳이 원래 밝았던 테두리인지 처음부터 짙었던 홈인지 짚어 보세요. 사진이 없다면 색을 시험 삼아 벗겨 보기 전에 판매처의 마감 설명을 확인하세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "지금 보이는 모습",
        "먼저 비교할 자료",
        "권하는 행동"
      ],
      "rows": [
        [
          "홈만 일정하게 어둡고 돌출부는 밝음",
          "구입 당시 사진과 유화 마감 표기",
          "홈은 그대로 두고 밝은 면의 지문만 닦기"
        ],
        [
          "예전엔 밝았던 테두리까지 어두워짐",
          "같은 위치의 옛 사진과 제조사 관리법",
          "마감을 확인하고 밝은 면 관리법 문의"
        ],
        [
          "세척 후 일부 홈만 밝아짐",
          "사용한 제품명과 세척 전후 사진",
          "추가 연마를 멈추고 마감 상태 확인"
        ]
      ]
    }
  },
  {
    "title": "마른 천과 은 광택천은 언제 다르게 써야 할까요?",
    "paragraphs": [
      "안경닦이처럼 표면이 매끈하고 깨끗한 무처리 천은 손자국이나 가벼운 먼지를 걷어 내는 데 쓸 수 있습니다. 천에 모래나 단단한 알갱이가 묻어 있으면 먼저 다른 천으로 바꾸세요. 손끝에 천을 얹고 돌출된 면을 가볍게 훑는 정도면 됩니다.",
      "은 광택천에는 변색을 제거하는 성분이 들어간 제품이 있습니다. 제품 설명에 광택제나 변색 제거 기능이 적혀 있다면 검은 무늬에 쓰지 마세요. 특히 가느다란 글자 홈이나 잎맥은 천 모서리를 밀어 넣어 닦을수록 원래의 대비가 사라지기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "925 각인이 있으면 은 세척액에 담가도 될까요?",
    "paragraphs": [
      "925는 은 함량을 나타내는 표기입니다. 은이 92.5%인 반지라도 표면을 하얗게 마감할 수도, 홈을 검게 마감할 수도 있습니다. 각인 하나만으로 어떤 세척액이 맞는지 정할 수 없는 이유입니다.",
      "담금형 은 세척액은 천이 닿지 않는 홈 안에도 들어갑니다. 캐나다 보존연구소는 문양을 새긴 은제품을 이런 용액으로 지나치게 세척하면 깊은 부분의 어두운 색까지 사라질 수 있다고 설명합니다. 보석이나 도금이 함께 있는 반지는 각 재료에 맞는 제조사 지침부터 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "이미 닦아서 무늬가 흐려졌다면 어떻게 할까요?",
    "paragraphs": [
      "검게 남은 쪽을 더 닦아 양쪽 색을 맞추려 하면 복원하고 싶은 무늬의 기준까지 없어집니다. 약품 사용을 멈추고 제품에 표시된 세척 후 헹굼 지침을 따르세요. 마른 상태에서 밝아진 부분과 원래 색이 남은 부분이 한 장에 보이도록 찍으면 차이를 설명하기 좋습니다.",
      "빛이 정면으로 강하게 비치면 얕은 홈도 희게 보일 수 있습니다. 같은 곳을 살짝 기울여 한 장 더 찍고, 구입 당시 사진이 있으면 함께 준비하세요. 유화를 다시 입힐 수 있는 범위와 색은 표면 상태, 도금, 장식 재료에 따라 실물을 보고 판단해야 합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 마감 상담을 받을 때 무엇을 알려주면 될까요?",
    "paragraphs": [
      "“잎 사이 홈은 처음처럼 어둡게 남기고 싶고 테두리의 얼룩만 줄이고 싶습니다. 은 세척액을 사용한 뒤 한쪽 잎맥이 밝아졌어요.” 이렇게 남기고 싶은 색, 달라진 위치, 사용한 도구를 알려주면 전체 광택과 부분 마감 중 어떤 작업을 검토해야 하는지 전달됩니다.",
      "평소에는 착용 뒤 땀과 손자국을 가볍게 닦고 충분히 건조한 다음 다른 장신구와 닿지 않게 보관하세요. 깨끗한 상태에서도 테두리와 홈의 명암이 마음에 든다면 그 모습을 사진으로 남겨 두세요. 나중에 점검이나 수리를 맡길 때 원하는 마감을 설명하는 기준이 됩니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "검은색이 칠이나 에나멜, 도금으로 표현된 반지도 있습니다. 마감을 모를 때는 숨은 면을 긁어 확인하지 말고 판매 설명이나 제조사 안내를 먼저 살펴보세요.",
  "같은 유화 마감이라도 반지 전체를 어둡게 만든 디자인이 있습니다. 밝게 닦을 면이 따로 있는지 구입 당시 모습을 기준으로 판단하세요."
]
const relatedLinks = [
  {
    "to": "/guide/jewelry-cleaning-care-at-home",
    "label": "금·은 주얼리의 기본 세척과 보관",
    "description": "다른 장신구를 함께 보관할 때 참고하세요."
  },
  {
    "to": "/guide/silver-ring-rhodium-plating-guide",
    "label": "은반지 로듐 도금 확인하기",
    "description": "밝은 면에 도금이 있는 반지의 마감 차이를 살펴보세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 수리·점검 상담",
    "description": "세척 전후 사진으로 마감 상태와 가능한 작업을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '유화 은반지 세척, 검은 홈도 닦아야 할까?'
const gmArticleLead = '유화 은반지의 검은 홈은 그대로 두세요. 유화는 은 표면 일부를 의도적으로 어둡게 만들어 무늬를 돋보이게 하는 마감입니다. 솟은 은빛 면에 지문이 묻었다면 약품이 묻지 않은 부드러운 마른 천으로 그 부분만 가볍게 닦으세요. 반지 전체를 은 세척액에 담그면 남겨 두고 싶은 명암까지 흐려질 수 있습니다.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '유화 은반지 세척'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '유화 은반지 세척과 마감 상태 상담'
const gmHeroAlt = '밝은 은빛 잎사귀 사이로 짙은 회색 홈이 이어진 유화 은반지'
const gmHeroCaption = '솟은 잎사귀와 어둡게 마감한 바탕의 대비를 보여주는 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '유화 마감과 광택 관리 기준은 티파니와 NAJO의 공식 은제품 관리 안내, 담금 세척이 문양의 명암에 미치는 영향은 캐나다 보존연구소의 은 관리 자료를 참고했습니다.'
const gmSources = [
  {
    "label": "티파니 · 스털링 실버 관리",
    "url": "https://www.tiffany.com/faq/care-repair-faq/how-do-i-care-for-my-sterling-silver/",
    "note": "장식의 홈을 의도적으로 어둡게 하는 마감은 과도한 세척·연마로 제거될 수 있습니다."
  },
  {
    "label": "NAJO · 산화 마감 주얼리 관리",
    "url": "https://uk.najo.com/pages/care-guide",
    "note": "산화 마감에 담금형 은 세척액과 과도한 광택 작업을 피하도록 안내합니다."
  },
  {
    "label": "캐나다 보존연구소 · 은 관리와 변색 제거",
    "url": "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-silver.html",
    "note": "담금형 세척은 문양의 깊은 곳까지 영향을 주어 원래의 명암을 없앨 수 있습니다."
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
