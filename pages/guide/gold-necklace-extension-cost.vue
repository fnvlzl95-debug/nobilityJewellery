<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-necklace-extension-cost'
const pageTitle = '금목걸이 연장 비용, 연장줄과 고정 연장 비교 | 귀족'
const pageDescription = '금목걸이 연장 비용은 탈착식 연장줄의 부속값과 고정 연장의 재료비·공임을 나눠 비교하세요. 42cm 목걸이를 45cm로 늘릴 때 필요한 길이 계산과 종로 수리 견적 문의 예시를 담았습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-necklace-extension-cost-hero.webp`
const publishedAt = '2026-12-28'
const updatedAt = ''
const faqItems = [
  {
    "question": "금목걸이 연장은 1cm당 얼마로 계산하나요?",
    "answer": "같은 1cm라도 체인의 굵기와 금 함량에 따라 필요한 재료가 다릅니다. 추가할 체인값과 연결 부품값, 공임을 합친 금액으로 문의하세요."
  },
  {
    "question": "3cm 연장줄을 사면 목걸이가 정확히 3cm 길어지나요?",
    "answer": "표시 길이에 잠금장식을 포함하는지, 어느 고리에 잠그는지에 따라 차이가 생길 수 있습니다. 연결 후 끝 고리에 잠갔을 때 전체 길이를 확인하세요."
  },
  {
    "question": "5cm 연장줄 하나로 2cm만 늘릴 수도 있나요?",
    "answer": "중간 고리에 기존 잠금장식이 들어가고 원하는 위치에서 완전히 닫히면 가능합니다. 남는 부분이 목 뒤로 늘어져도 괜찮은지 살펴보세요."
  },
  {
    "question": "14K 연장 체인을 18K 목걸이에도 쓸 수 있나요?",
    "answer": "금 함량만으로 호환 여부를 판단하기 어렵습니다. 두 고리의 안쪽 크기와 잠금장식 두께, 체인의 굵기를 맞춰 보고 색 차이도 확인하세요."
  },
  {
    "question": "기존 목걸이를 자르지 않고 늘릴 수 있나요?",
    "answer": "목걸이 양 끝에 탈착식 연장줄을 연결할 수 있다면 기존 줄을 자를 필요가 없습니다. 잠금 구조가 특이하다면 양 끝을 찍어 먼저 문의하세요."
  }
]
const quickAnswers = [
  "42cm 목걸이를 45cm로 늘리려면 두 길이의 차이는 3cm입니다. 지금 쓰지 않는 조절 고리가 남아 있는지 먼저 살펴보세요.",
  "탈착식 연장줄은 양쪽 고리가 맞으면 기존 목걸이를 그대로 두고 필요할 때만 덧붙일 수 있습니다.",
  "고정 연장 견적은 추가할 체인의 소재와 중량, 연결 부품, 작업 공임을 같은 조건에서 비교하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "42cm 목걸이, 연장줄을 사기 전에 어디를 재나요?",
    "paragraphs": [
      "지금 잠그는 고리가 안쪽이라면 목걸이를 풀고 끝까지 펼쳐 보세요. 잠금장식 끝에서 평소 쓰는 고리까지 42cm이고 맨 끝 고리까지 45cm라면, 끝에 걸어 보는 것만으로 원하는 길이를 시험할 수 있습니다.",
      "끝 고리까지 재도 짧다면 목표 길이에서 현재 가장 길게 쓸 수 있는 길이를 빼세요. 아래 표는 잠금장식까지 포함해 같은 기준으로 잰 예시입니다. 평소 같은 위치에 펜던트가 와도 필요한 연장 길이는 다를 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "평소 착용 길이",
        "현재 최대 길이",
        "45cm까지 더 필요한 길이"
      ],
      "rows": [
        [
          "42cm",
          "42cm",
          "3cm"
        ],
        [
          "42cm",
          "43cm",
          "2cm"
        ],
        [
          "42cm",
          "45cm",
          "추가 없이 끝 고리 사용"
        ]
      ]
    }
  },
  {
    "title": "탈착식 연장줄은 양쪽이 모두 맞아야 합니다",
    "paragraphs": [
      "목이 올라오는 옷을 입을 때만 목걸이가 짧다면 잠금장식이 달린 연장줄을 후보로 두세요. 연결할 곳은 두 군데입니다. 연장줄의 잠금장식은 목걸이 끝 고리에, 목걸이의 잠금장식은 연장줄 고리에 걸립니다.",
      "한쪽은 잘 들어가도 반대쪽 고리가 두꺼우면 잠금장식이 끝까지 닫히지 않을 수 있습니다. 연장줄을 고를 때는 3cm라는 표시에 잠금장식이 포함되는지, 중간 고리에도 걸 수 있는지 함께 물어보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "고정 연장 견적에는 어떤 작업이 들어갈까요?",
    "paragraphs": [
      "매일 같은 길이로 차고 목 뒤에 고리가 여러 개 모이는 게 싫다면 기존 줄과 비슷한 체인을 이어 붙일 수 있는지 상담해 보세요. 14K 옐로우골드라는 조건이 같아도 고리의 모양과 굵기, 납작한 정도가 다르면 연결한 자리가 눈에 띕니다.",
      "먼저 추가할 체인의 금 함량과 예상 중량을 확인합니다. 그다음 기존 잠금장식을 옮겨 쓰는지, 끝 부품을 새로 달아야 하는지 물어보세요. 부속만 구입하는 견적과 연결·마감 공임까지 포함한 견적은 총액을 곧바로 비교하기 어렵습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "펜던트가 줄에 고정돼 있다면 어디를 늘릴까요?",
    "paragraphs": [
      "펜던트 양옆에 줄이 따로 연결된 목걸이를 떠올려 보세요. 한쪽에만 4cm를 더하면 펜던트를 정중앙에 놓았을 때 잠금장식이 목 뒤의 한쪽으로 옮겨갈 수 있습니다. 이때는 길이와 함께 잠금장식의 위치도 정해야 합니다.",
      "원래 양쪽의 길이가 같았다면 좌우에 2cm씩 나눠 더하는 방법도 물어보세요. 한쪽에 4cm를 더할 때와 추가 길이의 합은 같지만 손볼 곳이 달라집니다. 두 방식이 모두 가능하다면 각각의 연결 공임을 비교할 수 있습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 사진으로 연장 비용을 묻는 법",
    "paragraphs": [
      "목걸이를 자 옆에 펼친 전체 사진과 양쪽 끝을 나란히 놓은 근접 사진을 준비하세요. 아직 원하는 길이를 모르겠다면 실을 45cm로 잘라 목에 둘러 보고, 자주 입는 옷의 목선과 펜던트가 만나는 위치를 가늠해 보세요.",
      "“14K 목걸이인데 끝 고리까지 42cm입니다. 평소에는 그대로 쓰고 겨울에만 45cm로 차고 싶습니다. 잠금장식을 바꾸지 않고 쓸 수 있는 연장줄이 있을까요? 부속값 외에 연결 작업비도 드는지 궁금합니다.”처럼 보내시면 됩니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "목걸이 전체를 3cm 늘려도 펜던트가 수직으로 3cm 내려가는 것은 아닙니다. 목둘레와 펜던트 모양에 따라 실제 위치가 달라집니다.",
  "종로 귀족은 기존 체인 상태와 부품 호환 여부를 실물로 확인한 뒤 작업 가능 범위와 비용, 완료 일정을 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/gold-necklace-length-guide",
    "label": "금목걸이 길이별 착용 위치",
    "description": "연장 후 원하는 펜던트 위치를 정할 때 참고하세요."
  },
  {
    "to": "/guide/necklace-clasp-types",
    "label": "목걸이 잠금장치 종류",
    "description": "연장줄과 맞물리는 잠금장식의 구조를 살펴보세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 수리 상담",
    "description": "길이 조절 상담 전에 필요한 사진과 방문 절차를 확인하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '금목걸이 연장 비용, 연장줄과 고정 연장 비교'
const gmArticleLead = '금목걸이 연장 비용을 비교할 때는 42cm와 45cm를 번갈아 쓸지, 매일 45cm로 착용할지 먼저 정하세요. 길이를 바꿔 쓰려면 탈착식 연장줄 가격을, 한 길이로 계속 쓰려면 기존 줄과 어울리는 체인값에 연결 공임을 더한 견적을 확인하세요.'
const gmArticleCategory = '비용'
const gmArticleKeyword = '금목걸이 연장 비용'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '금목걸이 길이 연장 견적'
const gmHeroAlt = '한쪽에는 둥근 고리, 다른 쪽에는 잠금장식이 달린 타원형 금목걸이 연장줄'
const gmHeroCaption = '탈착식 연장 체인의 구조를 보여 주는 AI 생성 예시입니다. 실제 부속의 길이와 고리 모양은 제품마다 다릅니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '길이 계산은 설명을 위한 예시입니다. 브랜드 자료는 길이 측정법과 연장 방식의 참고 사례이며 종로 귀족의 부품 재고나 수리 요금과는 별개입니다.'
const gmSources = [
  {
    "label": "Tiffany & Co. — Necklaces & Pendants Size Guide",
    "url": "https://www.international.tiffany.com/content/experience-fragments/tiffanynco-platform/intl/en/size-guide/size-guide-xf/necklaces-pendants-size-guide-xf.html",
    "note": "원하는 목걸이 길이로 실을 잘라 착용 위치를 가늠하고 목둘레와 펜던트의 크기 및 형태를 고려하는 방법을 소개합니다."
  },
  {
    "label": "반클리프 아펠 — 주얼리 사이즈 조정",
    "url": "https://www.vancleefarpels.com/kr/ko/care-and-services/jewelry-size-adjustment.chain.html",
    "note": "디자인을 유지할 수 있는 범위에서 체인의 연결 마디를 조정해 길이를 바꾸는 사례입니다."
  },
  {
    "label": "Mejuri — Curb Chain Extender",
    "url": "https://mejuri.com/products/curb-chain-extender",
    "note": "기존 체인에 별도 부속을 더해 길이를 늘리는 14K 연장 체인의 사례입니다."
  },
  {
    "label": "종로 귀족 — 귀금속 수리·AS 안내",
    "url": "https://noblessegold.com/repair",
    "note": "제품 사진으로 먼저 상담하고 실물과 작업 범위에 따라 수리 비용과 일정을 확인합니다."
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
