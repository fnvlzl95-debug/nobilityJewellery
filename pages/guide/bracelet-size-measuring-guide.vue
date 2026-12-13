<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/bracelet-size-measuring-guide'
const pageTitle = '손목 둘레 재는 법과 팔찌 사이즈: 여유 길이·뱅글 측정 | 귀족'
const pageDescription = '체인 팔찌는 손목 둘레와 실제 착용 길이를 구분해 확인하세요. 뱅글은 손을 통과하는 안쪽 지름이 중요합니다. 측정 위치, 기존 팔찌 실측, 제품별 사이즈표 확인 순서를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/bracelet-size-measurement-hero.webp`
const publishedAt = '2026-07-22'

const faqItems = [
  {
    "question": "팔찌 사이즈는 손목 둘레와 같게 주문하면 되나요?",
    "answer": "체인형 팔찌에서는 손목 둘레와 완성 팔찌 길이가 다른 치수일 수 있습니다. 원하는 착용감, 체인 폭, 장식 부피, 잠금 방식과 판매처의 사이즈표를 함께 확인해야 합니다."
  },
  {
    "question": "손목 둘레는 어느 위치에서 재야 하나요?",
    "answer": "팔찌를 실제로 착용할 위치에서 측정하세요. 줄자나 끈을 피부에 가볍게 밀착하고 손을 자연스럽게 편 상태로 잰 뒤, 같은 방법으로 두 번 확인하는 것이 좋습니다."
  },
  {
    "question": "편안한 팔찌 여유 길이는 몇 cm인가요?",
    "answer": "모든 팔찌에 적용되는 고정된 여유 길이는 없습니다. 가는 체인형이라도 착용감과 제품 구조에 따라 달라지므로, 특정 수치는 후보를 좁히는 참고값으로만 보고 제품별 사이즈표와 상담 내용을 우선해야 합니다."
  },
  {
    "question": "기존 팔찌로 새 팔찌 사이즈를 정할 수 있나요?",
    "answer": "현재 잘 맞는 팔찌를 꼬임 없이 펴고, 잠금장치가 실제로 체결되는 지점부터 반대편 걸림 지점까지 측정하면 참고할 수 있습니다. 새 제품의 폭·장식·잠금 방식이 다르면 같은 길이도 다르게 느껴질 수 있습니다."
  },
  {
    "question": "뱅글도 손목 둘레만 재면 되나요?",
    "answer": "폐쇄형 뱅글은 손을 통과해야 하므로 손목 둘레만으로 고르기 어렵습니다. 엄지를 접은 상태에서 손의 가장 넓은 부분을 측정하고, 제품의 안쪽 지름이나 안쪽 둘레와 비교하세요."
  }
]

const quickAnswers = [
  "체인형 팔찌는 손목 둘레와 실제 체결 길이가 같은 뜻이 아니므로, 제품의 잠금 지점과 판매처 사이즈표를 함께 확인해야 합니다.",
  "폐쇄형 뱅글은 손목 둘레만으로 고르지 말고 엄지를 접은 상태에서 손의 가장 넓은 부분과 제품의 안쪽 치수를 비교하세요.",
  "여유 길이는 착용감·체인 폭·장식 부피·잠금 방식에 따라 달라지므로 고정 수치가 아닌 제품별 상담과 실측의 참고값으로 사용하세요."
]

const sections = [
  {
    "title": "체인형과 뱅글의 측정 기준부터 나누세요",
    "paragraphs": [
      "착용할 위치에서 손목 둘레를 먼저 측정하는 체인·클래스프 팔찌는 원하는 착용감과 제품 구조까지 반영해 실제 체결 길이를 확인합니다. 따라서 손목 둘레와 완성 팔찌 길이는 서로 다른 치수입니다.",
      "폐쇄형 뱅글은 손목에서 잠그는 제품이 아니라 손을 통과해 착용하므로, 먼저 손의 가장 넓은 부분이 통과할 수 있는지 확인해야 합니다. 사이즈를 정할 때는 판매처가 안내하는 사이즈표와 측정 기준도 최종 확인합니다."
    ],
    "bullets": [
      "체인형: 손목 둘레와 실제 체결 길이를 구분",
      "폐쇄형 뱅글: 손의 가장 넓은 부분과 안쪽 치수 확인",
      "힌지형 뱅글·커프: 입구와 단면 형태를 별도 확인",
      "제품 설명이 전체 길이인지 착용 가능한 길이인지 확인"
    ]
  },
  {
    "title": "착용할 위치에서 손목 둘레를 측정하세요",
    "paragraphs": [
      "팔찌가 실제로 머물기를 원하는 위치에 부드러운 줄자나 끈을 두르고 손목 둘레를 측정합니다. 이때 피부에 닿을 정도로만 대고 눌러 자국이 생기지 않게 하며, 손과 팔은 자연스럽게 편 상태를 유지합니다.",
      "줄자는 비틀지 말고 않고 수평으로 감아 같은 방법으로 두 번 측정한 뒤 기록합니다. 끈을 사용했다면 금속 자에 곧게 펴서 다시 확인하며, 측정값과 원하는 착용감을 함께 상담 시 전달하는 것이 좋습니다."
    ],
    "bullets": [
      "실제 착용할 손목 위치를 먼저 결정",
      "줄자를 비틀지 않고 피부에 가볍게 밀착",
      "손을 주먹 쥐거나 손목을 꺾지 않기",
      "측정값과 원하는 밀착감·여유감을 함께 기록"
    ],
    "image": {
      "src": "/Image/guide/bracelet-size-measuring-guide-section-2.webp",
      "alt": "착용할 위치에서 손목 둘레를 측정하세요 예시 이미지",
      "caption": "착용할 위치에서 손목 둘레를 측정하세요에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "손목 둘레와 완성 팔찌 길이를 구분하세요",
    "paragraphs": [
      "신체의 치수를 나타내는 손목 둘레와 달리, 완성 팔찌 길이는 잠금장치와 끝 부속을 포함한 제품 치수일 수 있습니다. 따라서 판매처의 사이즈표에서 전체 길이, 착용 길이, 안쪽 둘레 중 어떤 항목을 의미하는지 확인해야 합니다.",
      "연장 체인이 있는 제품은 평소 사용하는 고리와 최소·최대 위치를 나누어 확인해야 합니다. 기존 팔찌가 잘 맞는 경우에는 잠금장치 바깥 끝이 아니라 실제로 체결되는 두 지점 사이를 재는 방법을 참고할 수 있습니다."
    ],
    "bullets": [
      "손목 둘레: 착용 위치에서 잰 신체 치수",
      "전체 길이: 제품의 부속을 포함한 측정값일 수 있음",
      "착용 길이: 잠금장치가 실제로 걸린 상태의 길이",
      "기존 팔찌: 실제 잠금 지점부터 반대편 걸림 지점까지 측정"
    ]
  },
  {
    "title": "여유 길이는 고정 공식이 아닌 참고값으로 보세요",
    "paragraphs": [
      "손목 둘레에 일정한 길이를 일률적으로 더한다고 해서 체인 팔찌의 여유가 정해지는 것은 아닙니다. 원하는 착용감이 밀착인지 편안한 착용인지, 또 팔찌가 손목뼈를 넘어 움직이기를 원하는지에 따라 선택이 달라집니다.",
      "가는 체인형의 참고 시작값을 검토할 수는 있습니다. 다만 공식 제조사 사이즈표나 해당 제품의 실측이 없다면 특정 수치를 모든 제품에 적용해서는 안 됩니다. 폭이 넓은 체인, 스톤 세팅, 참 추가, 뱅글과 커프에는 이 기준을 그대로 적용하지 않습니다."
    ],
    "bullets": [
      "착용감은 밀착·편안·느슨함 중 원하는 방향으로 먼저 정하기",
      "체인 폭과 링크의 유연성 확인",
      "스톤 세팅과 참의 부피가 내부 공간에 미치는 영향 확인",
      "최종 선택은 제품별 사이즈표와 실제 구조를 기준으로 상담"
    ],
    "image": {
      "src": "/Image/guide/bracelet-size-measuring-guide-section-4.webp",
      "alt": "여유 길이는 고정 공식이 아닌 참고값으로 보세요 예시 이미지",
      "caption": "여유 길이는 고정 공식이 아닌 참고값으로 보세요에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "뱅글과 커프는 안쪽 형태를 따로 확인하세요",
    "paragraphs": [
      "폐쇄형 뱅글은 엄지를 손바닥 쪽으로 접은 상태에서 손의 가장 넓은 부분을 측정하는 방식으로 확인해야 합니다. 손이 제품을 통과한 뒤에는 제품 안쪽 지름이나 안쪽 둘레가 손목에서 지나치게 크지는 않은지, 압박되지는 않는지도 함께 살펴봐야 합니다.",
      "열리는 폭과 닫힌 상태의 안쪽 형태를 먼저 살펴야 하는 것은 힌지형 뱅글입니다. 커프는 입구 폭뿐 아니라 손목의 폭·두께와 탈착 방향도 확인해야 합니다. 뱅글과 커프에는 체인 팔찌의 여유 길이 공식을 적용해 환산하지 마세요."
    ],
    "bullets": [
      "폐쇄형 뱅글: 엄지를 접은 손의 가장 넓은 부분 측정",
      "제품의 안쪽 지름 또는 안쪽 둘레 확인",
      "힌지형: 열린 폭과 닫힌 상태의 안쪽 형태 확인",
      "커프: 입구 폭과 손목 단면·탈착 방향 확인"
    ]
  },
  {
    "title": "주문 전에 전달할 치수 네 가지를 정리하세요",
    "paragraphs": [
      "상담이나 주문 전에 손목 둘레만 전달하지 말고, 제품 구조와 착용 목적도 함께 알려야 합니다. 기존 팔찌의 실측값이 있다면 참고 자료로 사용할 수 있으며, 새 제품의 폭·장식·잠금 방식과 비교해 보세요.",
      "손목 치수와는 다른 측정 기준을 사용하는 반지는 [반지 사이즈 재는 법](/guide/ring-size-measuring-method)을 따로 확인하세요. 발찌는 착용 위치가 다르므로 [발찌 길이 재는 법](/guide/gold-anklet-size-guide)에서 발목둘레 기준을 확인하는 것이 좋습니다."
    ],
    "bullets": [
      "손목 둘레 또는 뱅글 착용을 위한 손의 가장 넓은 부분",
      "원하는 착용감과 움직임의 정도",
      "현재 잘 맞는 팔찌의 실제 체결 길이",
      "새 제품의 폭·장식·잠금 방식"
    ]
  }
]

const cautions = [
  "여유 길이에 관한 특정 수치는 모든 브랜드·제품 구조에 공통 적용되는 규격이 아닙니다. 공식 사이즈표나 제품 실측이 확인되지 않으면 참고 시작값으로만 사용하세요.",
  "폭이 넓은 체인, 스톤 세팅, 참이 많은 팔찌는 가는 체인과 같은 길이에서도 착용감이 달라질 수 있습니다.",
  "폐쇄형 뱅글과 커프는 손의 통과 치수와 입구 형태가 중요하므로 체인 팔찌의 손목 둘레 계산식을 그대로 적용하지 마세요.",
  "끈이나 종이띠는 늘어나거나 비틀릴 수 있어 측정 오차가 생길 수 있습니다. 사용했다면 곧게 펴서 다시 확인하세요."
]

const relatedLinks = [
  {
    "to": "/custom",
    "label": "손목 치수와 구조에 맞춘 팔찌 주문 상담",
    "description": "체인형·뱅글·커프 중 원하는 구조와 실제 측정값을 함께 전달하세요."
  },
  {
    "to": "/guide/gold-anklet-size-guide",
    "label": "금발찌 길이 재는 법, 발목둘레와 여유 길이 주문 기준",
    "description": "발찌는 착용 위치가 달라 발목둘레와 원하는 여유를 별도로 확인해야 하는 기준을 정리했습니다."
  },
  {
    "to": "/guide/necklace-bracelet-chain-repair",
    "label": "목걸이 끊어짐 수리 전 확인할 곳 | 팔찌 체인·잠금장식 상담",
    "description": "팔찌 체인과 잠금장식의 구조를 확인하고 상담 전에 전달할 사진과 상태를 정리했습니다."
  }
]

const updatedAt = '2026-09-05'
// guide-manager:data:start
const gmArticleTitle = '손목 둘레 재는 법과 팔찌 사이즈: 여유 길이·뱅글 측정'
const gmArticleLead = '팔찌 사이즈는 손목 둘레에 일정한 숫자만 더해서 정하기 어렵습니다. 체인형 팔찌는 손목 둘레와 실제 체결 길이를 따로 살펴봐야 하며, 폐쇄형 뱅글은 손을 통과하는 가장 넓은 부분과 제품 안쪽 치수를 확인해야 합니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '팔찌 사이즈 재는 법'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '팔찌 손목 둘레와 완성 길이 상담'
const gmHeroAlt = '줄자로 손목 둘레를 측정하고 체인 팔찌와 폐쇄형 뱅글의 측정 차이를 비교하는 모습'
const gmSourceNote = '팔찌의 손목 측정, 편안한 착용감, 손을 통과하는 뱅글의 측정 방식은 아래 기관과 업계의 자료를 바탕으로 정리했습니다. 제품별 사이즈와 여유 길이는 구조와 판매처 기준에 따라 달라질 수 있습니다.'
const gmSources = [
  {
    "label": "GIA 4Cs — Tennis Bracelet Buying Guide",
    "url": "https://4cs.gia.edu/en-us/blog/tennis-bracelet-buying-guide/",
    "note": "체인·클래스프 팔찌의 손목 측정과 손가락 하나 정도의 여유를 참고 기준으로 설명한 공식 가이드입니다."
  },
  {
    "label": "GIA — Why are jade bangles so small?",
    "url": "https://www.gia.edu/gia-faq-jade-bangles-small",
    "note": "손을 통과해 착용하는 뱅글은 일반 팔찌와 달리 손에 맞는 크기가 필요함을 설명합니다."
  },
  {
    "label": "Jewelers Mutual · 팔찌와 뱅글 사이즈 재는 법",
    "url": "https://www.jewelersmutual.com/resources/individuals/bracelet/how-to-measure-bracelet-size",
    "note": "열리지 않는 뱅글은 엄지를 안으로 접고 손의 가장 넓은 부분 둘레를 재는 방법을 안내합니다."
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
    { property: 'og:locale', content: 'ko_KR' },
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
        { name: '팔찌 사이즈 재는 법', path: pagePath },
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
