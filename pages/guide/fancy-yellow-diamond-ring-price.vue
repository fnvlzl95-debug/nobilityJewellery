<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/fancy-yellow-diamond-ring-price'
const pageTitle = '옐로우 다이아몬드 반지 가격, 왜 다를까? | 귀족'
const pageDescription = '같은 1캐럿이라도 옐로우 다이아몬드 반지 가격이 달라지는 이유를 살펴보세요. 감정서의 색상 등급과 색의 기원, 중심석 중량, 파베 세팅을 구분해 종로에서 견적을 비교하는 방법입니다.'
const ogImage = `${siteConfig.url}/Image/ring/fancy-yellow-diamond-solitaire-ring-01.webp`
const publishedAt = '2026-12-15'
const updatedAt = ''
const faqItems = [
  {
    "question": "옐로우 다이아몬드 1캐럿 가격은 어떻게 비교하나요?",
    "answer": "중심석만 1캐럿인지 확인하고 천연·랩그로운 구분, 색의 기원, 색상 등급을 같은 순서로 적으세요. 중심석 가격과 세팅을 포함한 반지 총액을 각각 비교하면 됩니다."
  },
  {
    "question": "Fancy Yellow와 Fancy Intense Yellow 중 어느 쪽이 비싼가요?",
    "answer": "천연 여부와 색의 기원, 중량 등 다른 조건이 비슷하다면 보통 색이 더 강한 Fancy Intense Yellow가 높게 평가됩니다. 실제 차액은 색조와 투명도, 모양까지 함께 보고 판단합니다."
  },
  {
    "question": "옐로우골드 반지에 들어가는 다이아몬드는 모두 노란색인가요?",
    "answer": "옐로우골드는 반지를 만드는 금속의 색을 뜻합니다. 보석까지 노란색을 원하면 중심석 설명에 옐로우 다이아몬드가 명시되어 있는지 확인하세요."
  },
  {
    "question": "천연 다이아몬드라면 노란색도 자연색인가요?",
    "answer": "천연 다이아몬드에 색상 처리를 하는 경우가 있습니다. 감정서에서 색의 기원을 뜻하는 Color Origin 항목을 찾아 자연색인지 처리색인지 확인하세요."
  },
  {
    "question": "귀족 갤러리 사진으로 종로 주문제작 상담을 받을 수 있나요?",
    "answer": "네. 원하는 사진과 함께 중심석의 노란빛, 형태, 양옆의 작은 보석 중 무엇을 꼭 살리고 싶은지 알려주세요. 예산 안에서 검토할 보석과 세팅을 정하는 데 도움이 됩니다."
  }
]
const quickAnswers = [
  "‘18K 옐로우골드’는 반지 금속의 색과 함량을 뜻합니다. 노란 보석을 찾는다면 상품 설명에서 중심석 이름과 색상 등급을 따로 확인하세요.",
  "천연 다이아몬드도 색을 처리한 경우가 있습니다. 다이아몬드가 천연인지 랩그로운인지, 노란색이 자연색인지 처리색인지 두 가지를 나눠 물어보세요.",
  "반지 전체가 1캐럿인 경우와 노란 중심석만 1캐럿인 경우는 구성부터 다릅니다. 주변 보석을 합산한 중량인지 확인한 뒤 같은 조건으로 견적을 받으세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "‘옐로우골드 다이아 반지’에도 노란 다이아가 들어갈까요?",
    "paragraphs": [
      "검색 결과에서 ‘옐로우골드 다이아몬드 링’이라는 이름을 보면 어느 부분이 노란색인지 먼저 확인하세요. 옐로우골드는 금속을 가리킵니다. 그 위에 무색에 가까운 다이아몬드를 올려도 상품명에는 옐로우라는 단어가 들어갑니다.",
      "반대로 이 글의 사진에서 노란 부분은 가운데 놓인 쿠션컷 다이아몬드입니다. 금속은 화이트골드입니다. 사진과 비슷한 반지를 원한다면 “노란 중심석에 흰색 밴드”라고 적어 보세요. 보석 색과 금속 색을 각각 정하면 원하는 조합으로 견적을 받기 수월합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "감정서에서 어떤 표현이 가격 차이를 설명할까요?",
    "paragraphs": [
      "미국보석연구소(GIA)는 일반 다이아몬드의 D~Z 범위보다 노란색이 강한 다이아몬드를 별도의 팬시 컬러 기준으로 평가합니다. 다른 조건이 비슷하다면 노란색이 선명하고 채도가 높을수록 대체로 가치가 높아집니다. ‘레몬빛’처럼 판매자가 붙인 표현과 함께 보고서의 영문 등급을 확인하는 이유입니다.",
      "두 후보 모두 이름에 Fancy가 있더라도 뒤의 단어까지 읽어 보세요. Fancy Yellow와 Fancy Intense Yellow는 색의 강도가 다릅니다. Brownish 같은 단어가 있으면 노란색에 다른 색조가 섞여 보인다는 뜻입니다. 등급에 따른 가격 차이는 각각의 보석을 놓고 비교해야 합니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "견적에서 볼 항목",
        "표기 예시",
        "판매처에 물어볼 질문"
      ],
      "rows": [
        [
          "중심석의 종류",
          "천연 다이아몬드 또는 랩그로운 다이아몬드",
          "두 후보가 같은 종류인가요?"
        ],
        [
          "색의 기원",
          "Color Origin 항목의 Natural 또는 Treated",
          "자연적으로 생긴 색인가요, 색상 처리를 거쳤나요?"
        ],
        [
          "색상 등급",
          "Fancy Yellow, Fancy Intense Yellow",
          "다른 색조를 나타내는 단어까지 포함해 어떻게 적혀 있나요?"
        ],
        [
          "중량",
          "중심석 중량과 반지 전체 보석 중량",
          "노란 다이아몬드 한 알만 몇 캐럿인가요?"
        ]
      ]
    }
  },
  {
    "title": "둘 다 1캐럿인데 중심석 크기가 다른 이유",
    "paragraphs": [
      "첫 번째 반지는 옐로우 다이아몬드 한 알이 1캐럿이고, 두 번째는 노란 중심석 0.70캐럿에 양옆의 작은 보석이 모두 합해 0.30캐럿이라고 가정해 보겠습니다. 둘 다 보석의 총중량은 1캐럿이지만 노란 부분에 쓰인 보석의 무게는 0.30캐럿 차이가 납니다.",
      "사진에서 보이는 노란 면의 크기가 가장 중요하다면 각 중심석의 가로와 세로 치수도 mm 단위로 요청하세요. 캐럿은 무게를 나타냅니다. 같은 무게의 쿠션컷이라도 아래쪽이 얼마나 깊은지, 모서리가 얼마나 둥근지에 따라 위에서 보이는 윤곽이 달라집니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "사진에서 더 진해 보이는 반지가 더 비쌀까요?",
    "paragraphs": [
      "노란 다이아몬드를 바로 받치는 금속이 옐로우골드면 연한 노란빛이 더 짙게 느껴질 수 있습니다. 반대로 흰색 금속과 선명한 노란 중심석을 조합하면 두 색의 대비가 돋보입니다. 반지 전체의 금속 색과 보석 바로 밑을 받치는 부분의 색을 따로 살펴보세요.",
      "한 후보는 세팅 전 보석 사진이고 다른 후보는 조명 아래에서 찍은 완성 반지라면, 같은 조명과 배경에서 촬영한 자료가 있는지 요청하세요. 그다음 감정서에 적힌 색상 등급을 확인하면 마음에 드는 사진의 색과 실제 견적에 들어간 보석을 연결하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 예산에 맞춰 두 가지 견적을 받는 법",
    "paragraphs": [
      "“사진처럼 화이트골드에 쿠션컷 옐로우 다이아몬드를 넣고 싶어요. 중심석의 색과 크기는 유지하고, 양옆에 작은 보석을 넣는 경우와 매끈한 밴드로 만드는 경우의 완성 금액을 각각 알려주세요.” 이렇게 요청하면 파베 세팅을 더할 때 예산이 얼마나 달라지는지 비교할 수 있습니다.",
      "색상 등급에 따른 차이가 궁금하다면 반대로 밴드 디자인을 하나로 정하고 중량이 비슷한 중심석 두 개를 비교하세요. 귀족에 문의할 때는 완성 반지 기준의 예산과 선호하는 노란빛, 희망 수령일을 알려주세요. 새 주문제작은 최소 3주이며, 원하는 중심석의 수급과 사양을 확인한 뒤 수령일을 정합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "사진 속 반지는 디자인 참고용입니다. 갤러리 사진만으로 해당 보석의 정확한 캐럿과 색상 등급, 색의 기원을 판정할 수 없습니다.",
  "견적서에 ‘천연’만 적혀 있으면 그 말이 다이아몬드 자체와 색 중 어디에 해당하는지 물어보세요. 보고서에 기재된 보석과 제안받은 중심석이 일치하는지도 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/diamond-color-grades",
    "label": "다이아몬드 D~Z 컬러 등급 읽기",
    "description": "일반 컬러 등급과 팬시 컬러를 구분해 보세요."
  },
  {
    "to": "/guide/lab-grown-diamond-natural-difference",
    "label": "천연과 랩그로운 다이아몬드 비교",
    "description": "중심석의 종류를 결정할 때 참고하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "원하는 노란빛과 반지 디자인을 기준으로 견적을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '옐로우 다이아몬드 반지 가격, 왜 다를까?'
const gmArticleLead = '같은 캐럿의 옐로우 다이아몬드 반지 가격을 가르는 두 가지 기준은 노란색의 선명도와 색의 기원입니다. 다른 조건이 비슷한 천연 옐로우 다이아몬드는 대체로 노란색이 선명할수록 높게 평가됩니다. 견적을 받을 때는 그 색이 자연적으로 생겼는지, 색상 처리를 거쳤는지 확인하고 중심석 한 알의 가격과 완성 반지 총액을 각각 비교하세요.'
const gmArticleCategory = '가격'
const gmArticleKeyword = '옐로우 다이아몬드 반지 가격'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '옐로우 다이아몬드 반지 견적 비교'
const gmHeroAlt = '화이트골드 밴드 위에 네 개의 발로 쿠션컷 옐로우 다이아몬드를 고정한 반지'
const gmHeroCaption = '귀족 갤러리의 팬시 옐로우 다이아몬드 솔리테어 반지입니다. 노란 중심석 양옆에 작은 보석을 촘촘히 세팅했습니다.'
const gmHeroWidth = 1254
const gmHeroHeight = 1254
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '팬시 옐로우의 등급, 색의 기원과 금속에 따른 색감 차이는 GIA의 구매 안내를 참고했습니다. 중량을 더한 예시는 비교 방법을 설명하기 위한 가상 구성입니다. 대표 사진과 주문제작 기간은 귀족의 갤러리와 제작 안내를 기준으로 했습니다.'
const gmSources = [
  {
    "label": "GIA · 옐로우 다이아몬드 구매 안내",
    "url": "https://4cs.gia.edu/en-us/blog/yearning-yellow-diamonds/",
    "note": "색상 강도와 색조는 가치에 영향을 주고 세팅 금속은 보석이 보이는 색감에 영향을 줄 수 있습니다."
  },
  {
    "label": "GIA · 팬시 컬러 다이아몬드 보고서",
    "url": "https://www.gia.edu/fancy-color-diamond/buyers-guide",
    "note": "컬러 다이아몬드의 색상 등급과 색의 기원은 각각 확인할 수 있는 항목입니다."
  },
  {
    "label": "귀족 · 팬시 옐로우 다이아몬드 솔리테어 반지",
    "url": "https://noblessegold.com/gallery/fancy-yellow-diamond-solitaire-ring",
    "note": "화이트골드에 쿠션컷 옐로우 다이아몬드와 숄더 파베를 적용한 디자인입니다."
  },
  {
    "label": "귀족 · 주문제작 상담과 일정",
    "url": "https://noblessegold.com/custom",
    "note": "새 주문제작은 최소 3주이며 사양 확인 후 수령 일정을 안내합니다."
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
