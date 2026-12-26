<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-tennis-bracelet-price'
const pageTitle = '테니스 팔찌 가격, 같은 3캐럿인데 왜 다를까? | 귀족'
const pageDescription = '다이아 테니스 팔찌 가격을 비교할 때는 같은 길이에서 한 알의 무게와 개수를 먼저 확인하세요. 총 3캐럿을 50알과 60알로 나눈 계산표와 랩다이아 팔찌 견적 문의 예시를 담았습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-tennis-bracelet-price-hero.webp`
const publishedAt = '2026-12-25'
const updatedAt = ''
const faqItems = [
  {
    "question": "테니스 팔찌 3캐럿은 한 알이 3캐럿인가요?",
    "answer": "총 3캐럿 표기는 팔찌에 들어간 다이아몬드 무게의 합입니다. 60알을 사용했다면 한 알 평균은 0.05캐럿입니다."
  },
  {
    "question": "한 알 1부짜리 다이아몬드 50개면 총 몇 캐럿인가요?",
    "answer": "한 알이 정확히 0.1캐럿이라면 50알의 합은 5캐럿입니다. 상품에 적힌 1부가 대략적인 규격이라면 실제 합계도 함께 물어보세요."
  },
  {
    "question": "테니스 팔찌 사진만 보고 3mm인지 알 수 있나요?",
    "answer": "확대 비율과 촬영 각도에 따라 달라 보여 사진만으로는 어렵습니다. 보석 지름과 금속을 포함한 전체 폭을 구분해서 확인하세요."
  },
  {
    "question": "총 캐럿으로 가격을 나눠서 비교해도 될까요?",
    "answer": "팔찌 가격에는 금속과 세팅 공임도 들어갈 수 있어 이렇게 나눈 값은 다이아몬드만의 단가와 다릅니다. 같은 길이와 소재로 맞춘 완제품 견적을 비교하세요."
  },
  {
    "question": "팔찌 길이를 아직 모르면 무엇을 보내면 될까요?",
    "answer": "손목 둘레와 평소 팔찌를 손목에 가깝게 차는지 여유 있게 차는지 알려주세요. 잘 맞는 팔찌가 있다면 잠금장치를 포함해 잰 길이도 적어 주세요."
  }
]
const quickAnswers = [
  "총 3캐럿을 50알로 나누면 한 알 평균 0.06캐럿, 60알로 나누면 0.05캐럿입니다.",
  "상품명에 적힌 3mm가 보석의 지름인지 금속 발을 포함한 팔찌 폭인지 확인하세요.",
  "천연과 랩그로운을 구분하고 원하는 완성 길이에서 보석 수와 최종 가격을 비교하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "총 3캐럿 테니스 팔찌 한 알은 몇 캐럿일까요?",
    "paragraphs": [
      "팔찌에 들어간 다이아몬드의 무게를 모두 합친 값이 총 캐럿입니다. 견적서에 총중량과 알 수가 함께 적혀 있다면 총 캐럿을 알 수로 나눠 보세요. 한 알이 평균적으로 얼마나 무거운지 알 수 있습니다.",
      "아래 표는 총중량을 똑같이 두고 알 수만 바꾼 계산 예시입니다. 가운데 알이 크고 양옆으로 갈수록 작아지는 디자인이라면 평균값만으로 가운데 알의 크기를 짐작하기 어렵습니다. 가장 큰 알과 작은 알의 지름도 확인하세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "다이아몬드 총중량",
        "보석 수",
        "한 알 평균 중량"
      ],
      "rows": [
        [
          "3캐럿",
          "50알",
          "3 ÷ 50 = 0.06캐럿"
        ],
        [
          "3캐럿",
          "60알",
          "3 ÷ 60 = 0.05캐럿"
        ]
      ]
    }
  },
  {
    "title": "1부와 3mm는 어떻게 비교할까요?",
    "paragraphs": [
      "한 곳에서는 ‘1부 랩다이아 팔찌’, 다른 곳에서는 ‘3mm 테니스 팔찌’라고 안내할 수 있습니다. 한 알 기준 1부는 0.1캐럿으로 무게를 뜻합니다. 반면 3mm는 길이 단위여서 어디를 쟀는지가 중요합니다.",
      "가령 두 상품 모두 3mm라고 해도 한쪽은 둥근 다이아몬드의 지름을, 다른 쪽은 양쪽 금속 발의 바깥 끝 사이를 쟀을 수 있습니다. 착용했을 때의 굵기를 맞추려면 두 곳에 모두 완성 폭을 요청하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "16cm 상품을 17cm로 주문하면 총중량도 늘까요?",
    "paragraphs": [
      "길이를 어디서 늘리는지에 따라 답이 달라집니다. 다이아몬드가 한 알씩 들어간 마디를 더하면 보석 수가 늘어납니다. 반대로 잠금장치 옆에 금속 연결부만 더하면 길이가 늘어도 다이아몬드 총중량은 그대로입니다.",
      "예를 들어 한 알이 0.05캐럿인 마디를 3개 더하면 총중량은 0.15캐럿 늘어납니다. 마디 세 개가 꼭 1cm라는 뜻은 아닙니다. 견적을 받을 때는 기본 길이의 표시 가격과 내가 고른 길이의 최종 금액을 구분하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "같은 길이와 총중량이라면 가격 차이는 어디서 생길까요?",
    "paragraphs": [
      "미국보석연구소(GIA)는 테니스 팔찌의 가격을 좌우하는 요소로 보석의 총중량과 종류, 품질, 세팅에 쓰인 금속을 꼽습니다. 우선 두 견적 모두 천연 다이아몬드인지, 둘 다 랩그로운 다이아몬드인지 확인합니다.",
      "다음으로 색과 투명도 등급의 범위, 컷에 관한 설명을 살펴보세요. 두 견적이 모두 화이트골드여도 14K와 18K는 금 함량이 다릅니다. 같은 소재로 맞춘 뒤에는 금속 예상 중량과 세팅 공임이 견적에 포함됐는지 짚어보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로에서 테니스 팔찌 견적을 문의할 때",
    "paragraphs": [
      "원하는 굵기가 분명하다면 평소 잘 맞는 팔찌를 자 옆에 놓고 찍은 사진이 유용합니다. 종로 귀족에 문의할 때는 사진과 함께 꼭 맞추고 싶은 조건 한 가지를 먼저 적어 주세요. 예산에 따라 바꿔도 되는 부분도 알려주시면 좋습니다.",
      "“완성 길이 17cm에 14K 화이트골드로 랩다이아 테니스 팔찌를 맞추고 싶습니다. 총 3캐럿에 맞출 때와 완성 폭 3mm에 맞출 때 각각 몇 알이 들어가고 가격은 얼마나 차이 날까요?”처럼 두 가지 안으로 물어보세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "표의 알 수는 계산을 위한 가정입니다. 실제 길이에 들어가는 개수는 마디 간격과 잠금장치 길이에 따라 달라집니다.",
  "종로 귀족의 주문제작은 최소 4주 이상 소요됩니다. 선물 날짜가 정해져 있다면 사양을 정하기 전에 수령 가능일을 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/tennis-bracelet-structure-selection-guide",
    "label": "테니스 팔찌 세팅과 잠금장치 선택법",
    "description": "보석을 잡는 방식과 잠금 구조를 살펴보세요."
  },
  {
    "to": "/guide/bracelet-size-measuring-guide",
    "label": "팔찌 사이즈 재는 법",
    "description": "손목 둘레를 재고 착용 여유를 정할 때 참고하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 상담",
    "description": "원하는 팔찌 사진과 예산을 준비하고 제작 절차를 확인하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '테니스 팔찌 가격, 같은 3캐럿인데 왜 다를까?'
const gmArticleLead = '테니스 팔찌 가격을 비교할 때는 총 3캐럿을 몇 알로 나눠 세팅했는지 먼저 확인하세요. 같은 총중량이라도 한 알의 무게, 다이아몬드의 품질과 종류, 금속 소재가 달라 가격 차이가 납니다. 손목에서 보이는 굵기가 중요하다면 보석 지름과 금속까지 포함한 폭을 각각 물어보세요.'
const gmArticleCategory = '가격'
const gmArticleKeyword = '테니스 팔찌 가격'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '테니스 팔찌 견적 비교'
const gmHeroAlt = '아이보리색 천 위에 나란히 놓인 굵기가 다른 두 줄의 다이아몬드 테니스 팔찌'
const gmHeroCaption = '알 크기가 다른 두 팔찌를 비교하기 위한 AI 생성 이미지입니다. 실제 판매 제품이나 표의 실측 비율을 나타내지 않습니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '가격 비교 기준은 GIA 자료를 참고했습니다. 알 수와 중량 계산은 설명을 위한 가정이며 실제 판매 사양과 견적은 상담에서 확인합니다.'
const gmSources = [
  {
    "label": "GIA — Tennis Bracelet Buying Guide",
    "url": "https://4cs.gia.edu/en-us/blog/tennis-bracelet-buying-guide/",
    "note": "테니스 팔찌 가격에 영향을 주는 보석 총중량과 종류, 품질 및 세팅 금속을 설명합니다."
  },
  {
    "label": "GIA — Diamond Carat Weight",
    "url": "https://4cs.gia.edu/en-us/diamond-carat-weight/",
    "note": "캐럿은 무게를 나타내며 같은 무게의 다이아몬드도 색과 투명도, 컷에 따라 가치가 달라집니다."
  },
  {
    "label": "종로 귀족 — 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "종로 귀족은 주문제작에 최소 4주가 걸리며 사양에 따라 수령 일정을 확인합니다."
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
