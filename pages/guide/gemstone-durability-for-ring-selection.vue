<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gemstone-durability-for-ring-selection'
const pageTitle = '반지용 보석은 경도·인성·안정성을 함께 확인해야 합니다 | 귀족'
const pageDescription = '반지용 보석을 고를 때 모스 경도만으로 판단하기 어려운 이유를 경도, 인성, 안정성, 보석 형태와 세팅, 실제 착용 환경의 관점에서 정리합니다.'
const ogImage = `${siteConfig.url}/Image/guide/gemstone-durability-for-ring-selection-hero.webp`
const publishedAt = '2026-08-16'
const updatedAt = ''
const faqItems = [
  {
    "question": "경도가 높은 보석이면 반지로 적합한가요?",
    "answer": "경도만으로 반지 착용 적합성을 판단하기는 어렵습니다. 표면 긁힘에 대한 경도와 함께 충격으로 깨지거나 금이 가는 것에 대한 인성, 열과 화학물질 등에 대한 안정성, 형태와 세팅을 확인해야 합니다."
  },
  {
    "question": "인성과 경도는 어떻게 다른가요?",
    "answer": "경도는 표면이 긁히는 데 대한 저항이고, 인성은 충격으로 깨지거나 금이 가거나 모서리가 떨어져 나가는 데 대한 저항입니다. 두 성질은 서로 같은 의미가 아닙니다."
  },
  {
    "question": "반지용 보석을 상담할 때 무엇을 알려야 하나요?",
    "answer": "보석의 종류와 형태뿐 아니라 평소 착용할 손, 운동이나 작업 여부, 화학물질과 열에 노출되는 환경, 원하는 세팅 형태를 함께 알려주는 것이 좋습니다."
  },
  {
    "question": "세팅이 보석 내구성에 영향을 주나요?",
    "answer": "영향을 줄 수 있습니다. 세팅이 모서리와 취약한 부분을 얼마나 보호하는지에 따라 충격에 노출되는 정도가 달라질 수 있으므로 보석과 세팅을 함께 살펴야 합니다."
  }
]
const quickAnswers = [
  "경도는 표면 긁힘과 마모에 대한 저항을 뜻하며, 충격으로 깨지는 정도를 직접 나타내지는 않습니다.",
  "인성은 보석이 충격으로 깨지거나 금이 가거나 모서리가 떨어져 나가는 현상을 견디는 성질입니다.",
  "반지용 보석은 경도, 인성, 안정성, 보석 형태와 세팅, 실제 착용 환경을 함께 확인하는 것이 좋습니다."
]
const sections = [
  {
    "title": "경도는 표면 긁힘에 대한 저항입니다",
    "paragraphs": [
      "다른 물질로 인해 보석 표면이 긁히거나 마모되는 상황에 대한 저항을 비교하는 기준이 모스 경도입니다. 경도가 높다는 점은 표면 손상 가능성을 살펴보는 데 도움이 됩니다.",
      "경도가 높더라도 보석이 충격을 받았을 때 깨지거나 금이 가는지, 일부가 떨어져 나가는지까지 나타내지는 않습니다. 따라서 표면이 잘 긁히지 않는 보석도 특정 방향에서 충격을 받거나 모서리가 손상되면 취약할 수 있습니다."
    ],
    "bullets": [
      "경도는 표면 긁힘과 마모를 살피는 기준입니다.",
      "경도가 높아도 충격에 대한 저항이 높다고 단정하기는 어렵습니다.",
      "반지의 착용 환경에서는 긁힘과 충격을 별도로 살펴야 합니다."
    ]
  },
  {
    "title": "인성은 깨짐과 금이 감을 살피는 기준입니다",
    "paragraphs": [
      "충격으로 보석이 깨지거나 금이 가고 모서리가 떨어져 나가는 현상에 얼마나 잘 견디는지를 나타내는 것이 인성입니다. 손을 자주 사용하는 동안 반지가 단단한 물체에 부딪히거나 걸릴 수 있으므로, 인성은 별도로 확인해야 합니다.",
      "충격을 받는 지점이 될 수 있는 부분으로는 각진 형태나 돌출된 모서리가 있습니다. 같은 보석이라도 컷과 형태가 다르고 모서리 노출 정도에 따라 실제 손상 위험을 살피는 방식이 달라질 수 있습니다."
    ],
    "bullets": [
      "인성은 긁힘이 아니라 충격 손상과 관련된 성질입니다.",
      "각진 모서리와 돌출된 부분은 충격에 노출되기 쉽습니다.",
      "보석의 형태와 모서리를 세팅이 얼마나 보호하는지 확인해야 합니다."
    ],
    "image": {
      "src": "/Image/guide/gemstone-durability-for-ring-selection-section-2.webp",
      "alt": "각진 보석의 노출된 모서리와 이를 감싸는 세팅을 보여주는 실제 반지 사진",
      "caption": "보석의 형태와 모서리 보호 방식은 충격에 대한 점검 항목입니다."
    }
  },
  {
    "title": "안정성과 세팅, 착용 환경을 함께 봐야 합니다",
    "paragraphs": [
      "열, 빛, 화학물질, 온도 변화와 습도 변화에 대한 보석의 저항을 안정성이라고 합니다. 일상에서는 세척제나 화장품, 높은 열, 급격한 온도 변화에 노출될 수 있습니다. 따라서 경도만으로 관리 방법까지 판단하기는 어렵습니다.",
      "보석의 내구성을 살필 때는 보석 자체만이 아니라 여러 조건을 함께 고려해야 합니다. 세팅이 모서리와 표면을 얼마나 보호하는지, 반지를 어떤 활동 중에 착용하는지, 관리와 보관을 어떻게 하는지가 해당됩니다. 특정 보석의 반지 착용 적합성은 보석의 상태와 형태, 세팅, 생활 환경에 따라 상담 내용이 달라질 수 있습니다."
    ],
    "bullets": [
      "열과 화학물질, 빛, 온도와 습도 변화에 대한 안정성을 확인합니다.",
      "세팅이 보석의 모서리와 취약한 부분을 보호하는지 살펴봅니다.",
      "운동, 작업, 청소처럼 충격이나 화학물질 노출이 있는 활동에서는 착용을 재검토합니다.",
      "구매 전 보석의 종류와 형태, 세팅, 예상 착용 환경을 함께 상담합니다."
    ]
  }
]
const cautions = [
  "모스 경도 수치만으로 특정 보석이 모든 일상 활동에 안전하다고 판단하기는 어렵습니다.",
  "보석의 종류와 상태, 컷과 모서리, 세팅 방식, 착용 환경에 따라 손상 가능성과 관리 방법이 달라질 수 있습니다.",
  "열과 화학물질, 강한 충격에 노출된 뒤에는 외관만으로 손상 여부를 판단하지 말고 상담을 고려해야 합니다."
]
const relatedLinks = [
  {
    "to": "/guide/opal-hardness-daily-wear-care",
    "label": "오팔은 반지보다 펜던트와 귀걸이가 일상 착용에 더 적합합니다",
    "description": "오팔의 경도와 인성을 바탕으로 장신구 종류별 일상 착용 범위와 관리 방법을 정리한 안내입니다."
  },
  {
    "to": "/guide/platinum-ring-drawbacks-wear-guide",
    "label": "백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다",
    "description": "반지 소재의 표면 변화와 착용 중 확인할 점을 살펴보는 안내입니다."
  },
  {
    "to": "/guide/anniversary-ring-gift-selection",
    "label": "기념일 반지 선물, 관계와 착용 방식에 맞게 고르는 기준",
    "description": "반지를 선물할 때 관계와 실제 착용 방식을 기준으로 선택할 내용을 정리한 안내입니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '반지용 보석은 경도·인성·안정성을 함께 확인해야 합니다'
const gmArticleLead = '보석 표면이 긁히고 마모되는 상황을 얼마나 견디는지 보여주는 기준이 모스 경도입니다. 다만 반지는 일상생활에서 부딪히거나 걸릴 수 있으므로, 깨짐과 금이 감에 대한 저항인 인성과 열·화학물질 등에 대한 안정성도 함께 살펴야 합니다. 보석을 보호하는 형태와 세팅 역시 확인할 필요가 있습니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '반지용 보석 내구성'
const gmInquiryType = 'other' as const
const gmInquiryTopic = '반지용 보석 선택 시 경도 외 내구성 기준'
const gmHeroAlt = '다양한 보석 반지의 표면과 모서리, 세팅 구조를 비교하는 실제 귀금속 사진'
const gmSourceNote = '보석 내구성의 경도, 인성, 안정성 구분과 반지 선택 시 고려할 요소는 Gemological Institute of America의 안내를 바탕으로 정리했습니다. 보석의 종류와 상태, 형태, 세팅, 착용 환경에 따른 구체적인 판단은 상담 시 확인이 필요합니다.'
const gmSources = [
  {
    "label": "Gemological Institute of America, More than the Mohs Scale – Understanding Gem Durability",
    "url": "https://4cs.gia.edu/en-us/blog/more-than-mohs-scale-gem-durability/",
    "note": "보석 내구성을 경도·인성·안정성의 세 요소로 설명하고, 각 요소의 의미와 손상 사례를 제시합니다."
  },
  {
    "label": "Gemological Institute of America, How to Protect Your Diamond from Chipping",
    "url": "https://www.gia.edu/gia-news-research/how-protect-diamond-chipping",
    "note": "경도는 긁힘 저항, 인성은 깨짐·치핑 저항, 안정성은 화학물질과 열충격 저항이라는 구분을 직접 설명합니다."
  },
  {
    "label": "Gemological Institute of America, Sapphire Care and Cleaning Guide",
    "url": "https://www.gia.edu/UK-EN/sapphire-care-cleaning",
    "note": "높은 경도와 함께 인성 및 쪼개짐 여부를 설명하여 반지용 보석의 내구성 판단이 경도만으로 충분하지 않음을 보여주는 공식 사례입니다."
  },
  {
    "label": "Gemological Institute of America, Colored Gemstone Engagement Rings: Buying Guide",
    "url": "https://4cs.gia.edu/en-us/blog/colored-gemstone-engagement-rings-buying-guide/",
    "note": "반지용 보석은 일상 충격뿐 아니라 열·빛·화학물질·습도 변화까지 견뎌야 하며, 경도 외에 인성과 안정성도 고려해야 한다고 설명합니다."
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
