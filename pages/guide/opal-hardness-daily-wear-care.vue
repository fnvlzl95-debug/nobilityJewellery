<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/opal-hardness-daily-wear-care'
const pageTitle = '오팔은 반지보다 펜던트와 귀걸이가 일상 착용에 더 적합합니다 | 귀족'
const pageDescription = '오팔의 경도와 인성을 바탕으로 장신구 종류별 일상 착용 범위, 충격과 열을 피하는 방법, 안전한 세척과 보관법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/opal-hardness-daily-wear-care-hero.webp`
const publishedAt = '2026-08-09'
const updatedAt = ''
const faqItems = [
  {
    "question": "오팔 반지를 매일 착용해도 되나요?",
    "answer": "오팔 반지는 손을 많이 사용하는 동안 충격과 마찰에 자주 노출되므로 매일 착용에는 신중해야 합니다. 착용한다면 오팔을 둘러싸는 보호적인 세팅인지 확인하고, 운동이나 집안일 때는 빼는 편이 안전합니다."
  },
  {
    "question": "오팔 목걸이와 귀걸이는 일상 착용이 가능한가요?",
    "answer": "반지보다 직접적인 충격이 상대적으로 적어 주의해서 일상 착용을 고려할 수 있습니다. 다만 옷이나 다른 장신구와의 마찰, 탈착 중 부딪힘, 고열과 급격한 온도 변화는 피해야 합니다."
  },
  {
    "question": "오팔은 어떻게 세척해야 하나요?",
    "answer": "미지근한 비눗물과 부드러운 천으로 조심스럽게 세척하는 방법이 권장됩니다. 초음파 세척기와 증기 세척은 피하고, 세척 뒤에는 부드럽게 물기를 닦아 건조하세요."
  },
  {
    "question": "오팔이 긁혔거나 가장자리가 깨진 것 같으면 어떻게 해야 하나요?",
    "answer": "더 이상 문지르거나 착용하지 말고 다른 장신구와 분리해 보관하세요. 손상 정도와 세팅 상태에 따라 확인 방법이 달라질 수 있으므로 상태를 확인한 뒤 상담하는 것이 좋습니다."
  }
]
const quickAnswers = [
  "오팔의 모스 경도는 일반적으로 약 5에서 6.5 범위이며, 비교적 긁힘에 주의해야 하는 보석입니다.",
  "펜던트와 귀걸이는 충격이 상대적으로 적어 주의해서 일상 착용할 수 있지만, 오팔 반지는 매일 착용에 신중해야 합니다.",
  "고열과 급격한 온도 변화를 피하고, 미지근한 비눗물로만 세척하며 초음파와 증기 세척은 피하는 것이 안전합니다."
]
const sections = [
  {
    "title": "오팔의 경도와 인성을 함께 봐야 하는 이유",
    "paragraphs": [
      "표면이 긁히는 정도를 비교하는 기준은 경도이며, 충격이나 압력에 견디는 성질을 살펴보는 기준은 인성입니다. 오팔의 모스 경도는 일반적으로 약 5에서 6.5 범위로 제시됩니다. 공공 지질기관인 Geoscience Australia는 그 범위를 5.5에서 6으로 제시합니다.",
      "비교적 부드럽고 인성이 낮은 오팔은 긁힘뿐 아니라 이 빠짐과 파손에도 주의해야 합니다. 다만 같은 오팔이라도 형태와 두께, 세팅 및 개별 상태에 따라 실제 착용에서 주의할 점이 달라질 수 있습니다."
    ],
    "bullets": [
      "오팔 표면은 단단한 보석이나 금속과 마찰할 때 긁힐 수 있습니다.",
      "가장자리와 얇은 부분은 부딪힘에 따라 이가 빠지거나 손상될 수 있습니다.",
      "경도만으로 매일 착용 가능 여부를 단정하기보다 장신구의 위치와 사용 환경을 함께 확인해야 합니다."
    ]
  },
  {
    "title": "장신구 종류별 일상 착용 범위",
    "paragraphs": [
      "손이나 물건에 직접 부딪히는 일이 상대적으로 적은 펜던트와 목걸이는 주의해서 일상 착용을 고려할 수 있습니다. 귀걸이 역시 같은 이유로 반지보다 충격 위험이 낮은 편입니다.",
      "손을 자주 사용하는 과정에서 반지는 마찰과 충격에 노출됩니다. 오팔 반지를 착용할 경우에는 매일 착용하는 용도보다 특별한 날에 선택하는 방법을 먼저 고려하는 것이 좋습니다. 또한 오팔을 금속이나 다른 보석이 둘러싸는 보호적인 세팅인지 확인하는 것이 좋습니다."
    ],
    "bullets": [
      "펜던트와 목걸이: 옷이나 다른 장신구와 쓸리지 않도록 주의합니다.",
      "귀걸이: 착용과 탈착 과정에서 오팔이 부딪히지 않게 다룹니다.",
      "반지: 운동, 집안일, 작업처럼 손을 많이 쓰는 상황에서는 빼는 편이 안전합니다.",
      "반지 세팅: 오팔의 가장자리를 감싸는 보호적인 구조인지 확인합니다."
    ],
    "image": {
      "src": "/Image/guide/opal-hardness-daily-wear-care-section-2.webp",
      "alt": "보호적인 세팅의 오팔 반지와 오팔 귀걸이",
      "caption": "오팔의 착용 위치와 세팅 구조에 따라 충격에 노출되는 정도가 달라집니다."
    }
  },
  {
    "title": "열과 온도 변화는 피해야 합니다",
    "paragraphs": [
      "오팔은 고열이나 급격한 온도 변화에 노출되면 균열이나 파손이 생길 수 있습니다. 따라서 뜨거운 물이나 사우나, 강한 열원 주변처럼 온도가 크게 달라지는 환경에서는 장신구를 착용하지 않는 것이 좋습니다.",
      "세면이나 목욕을 하면서 오팔을 착용할 때에는 물의 온도뿐 아니라 세척 제품에 노출될 가능성도 함께 살펴야 합니다. 특히 오팔이 뜨거운 환경에 갑자기 노출되지 않도록 주의해야 합니다."
    ],
    "bullets": [
      "사우나와 뜨거운 물을 사용하는 상황에서는 오팔을 빼 둡니다.",
      "뜨거운 표면이나 강한 열원 가까이에 오팔을 두지 않습니다.",
      "차가운 곳에서 뜨거운 곳으로 이동하는 등 급격한 온도 변화를 피합니다."
    ]
  },
  {
    "title": "세척과 보관 방법",
    "paragraphs": [
      "오팔 세척에는 미지근한 비눗물과 부드러운 천을 사용하며, 조심스럽게 닦는 방법이 권장됩니다. 세척이 끝나면 비눗물이 남지 않도록 가볍게 헹군 뒤 부드러운 천으로 물기를 닦아 완전히 건조합니다.",
      "오팔이 손상될 수 있으므로 초음파 세척기와 증기 세척은 피하는 것이 안전합니다. 보관할 때에는 다른 장신구와 부딪히거나 긁히지 않도록 개별 파우치나 부드러운 칸에 따로 두는 것이 좋습니다."
    ],
    "bullets": [
      "미지근한 비눗물과 부드러운 천을 사용합니다.",
      "초음파 세척기와 증기 세척은 사용하지 않습니다.",
      "단단한 보석이나 금속과 닿지 않도록 따로 보관합니다.",
      "표면에 이상이 보이면 문지르기보다 착용을 멈추고 상태를 확인합니다."
    ],
    "image": {
      "src": "/Image/guide/opal-hardness-daily-wear-care-section-4.webp",
      "alt": "미지근한 비눗물과 부드러운 천으로 오팔 장신구를 관리하는 모습",
      "caption": "오팔은 강한 세척 장비보다 부드러운 세척과 개별 보관이 적합합니다."
    }
  }
]
const cautions = [
  "오팔의 실제 착용 가능 범위는 종류, 두께, 상태와 세팅에 따라 달라질 수 있으므로 사진이나 일반 정보만으로 손상 위험을 판단하지 마세요.",
  "균열, 들뜸, 이 빠짐 또는 세팅 흔들림이 보이면 착용을 중단하고 보석 상태를 확인한 뒤 관리 방법을 상담하세요.",
  "고열과 급격한 온도 변화에 노출된 뒤에는 겉으로 보이지 않는 손상이 있을 가능성도 있어 무리하게 세척하거나 문지르지 않는 것이 좋습니다."
]
const relatedLinks = [
  {
    "to": "/guide/diamond-ring-cleaning-care",
    "label": "다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서",
    "description": "보석이 세팅된 반지를 세척할 때 점검할 부분과 안전한 세척 순서를 정리했습니다."
  },
  {
    "to": "/guide/jongno-ring-polishing-cost",
    "label": "종로 반지 광택 비용, 잔기스 제거와 새제품 마감 견적 기준",
    "description": "반지 표면의 잔기스와 마감 상태를 살펴볼 때 확인할 기준을 정리했습니다."
  },
  {
    "to": "/guide/silver-necklace-repair-possible",
    "label": "은목걸이 수리 가능 여부, 끊어짐·잠금장치·변색별로 정리",
    "description": "목걸이의 연결 부위와 잠금장치 상태를 점검할 때 참고할 수 있는 안내입니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '오팔은 반지보다 펜던트와 귀걸이가 일상 착용에 더 적합합니다'
const gmArticleLead = '일반적으로 오팔은 모스 경도 약 5에서 6.5 범위로 알려져 있습니다. 비교적 부드럽고 인성이 낮은 보석이므로 펜던트와 귀걸이는 충격에 주의하면서 일상 착용을 고려할 수 있습니다. 반면 마찰과 부딪힘이 잦은 반지는 매일 착용할 때 더 신중한 관리가 필요합니다.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '오팔 경도 일상 착용'
const gmInquiryType = 'other' as const
const gmInquiryTopic = '오팔의 경도와 장신구 종류별 일상 착용 범위'
const gmHeroAlt = '보호적인 세팅을 한 오팔 반지와 오팔 펜던트'
const gmSourceNote = '오팔의 경도, 인성, 열과 온도 변화에 대한 주의, 반지 세팅과 세척 방법은 아래 승인된 공식 자료를 바탕으로 정리했습니다. 개별 장신구의 상태와 세팅에 따른 판단은 별도 확인이 필요합니다.'
const gmSources = [
  {
    "label": "GIA, Opal Care and Cleaning Guide",
    "url": "https://www.gia.edu/opal-care-cleaning?wm=8001",
    "note": "오팔의 경도 범위와 인성, 열과 온도 변화에 대한 취약성, 안전한 세척 방법을 설명하는 공식 안내입니다."
  },
  {
    "label": "GIA, Is opal durable enough for rings?",
    "url": "https://www.gia.edu/FAQ/gia-faq-opal-durable-for-rings",
    "note": "오팔 반지의 긁힘과 이 빠짐 위험, 보호적인 세팅의 필요성을 설명하는 공식 안내입니다."
  },
  {
    "label": "GIA, Colored Gemstone Engagement Rings: Buying Guide",
    "url": "https://4cs.gia.edu/en-us/blog/colored-gemstone-engagement-rings-buying-guide/",
    "note": "오팔을 인성이 낮은 보석으로 분류하고 반지에서는 특별한 날 착용을 권하는 공식 교육 자료입니다."
  },
  {
    "label": "Geoscience Australia, Opal",
    "url": "https://www.ga.gov.au/education/minerals-energy/australian-mineral-facts/opal",
    "note": "오팔의 모스 경도를 5.5에서 6으로 제시하고 일부 오팔의 얇고 취약한 특성을 설명하는 공공 지질기관 자료입니다."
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
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
    :source-note="gmSourceNote"
    :sources="gmSources"
  />
</template>
