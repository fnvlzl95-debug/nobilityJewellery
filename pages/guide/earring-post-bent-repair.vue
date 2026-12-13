<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/earring-post-bent-repair'
const pageTitle = '귀걸이 침 휘어짐·부러짐 수리, 교체 전 확인할 것 | 귀족'
const pageDescription = '귀걸이 침 휘어짐과 부러짐을 접합부·소재·장식 상태별로 구분하고, 펴기·재접합·침 교체를 상담하기 전에 확인할 사항과 사진 준비법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/earring-post-repair-hero.webp`
const publishedAt = '2026-07-21'

const faqItems = [
  {
    "question": "휘어진 귀걸이 침을 집에서 펴도 되나요?",
    "answer": "반복해서 굽혔다 펴면 같은 부위에 부담이 커지거나 접합부 상태가 더 나빠질 수 있습니다. 특히 침 뿌리가 흔들리거나 꺾인 자국이 뚜렷하면 착용을 멈추고 상태 확인을 받는 편이 좋습니다."
  },
  {
    "question": "부러진 귀걸이 침은 다시 붙일 수 있나요?",
    "answer": "몸체와 접합할 면적, 소재, 장식 상태에 따라 재접합이나 새 침 교체를 상담할 수 있습니다. 파손 위치와 도금 여부, 속이 빈 구조, 열에 민감한 보석이나 접착 장식의 유무에 따라 작업 방식과 가능 여부가 달라질 수 있습니다."
  },
  {
    "question": "귀걸이 한쪽 침만 수리해도 되나요?",
    "answer": "한쪽만 상담할 수 있지만 수리 후 양쪽 침의 길이, 굵기, 각도와 뒷마개 결합 위치를 비교해야 합니다. 정상 쪽 귀걸이와 사용하던 뒷마개를 함께 가져가면 비교에 도움이 됩니다."
  },
  {
    "question": "수리 후 기존 뒷마개를 그대로 써도 되나요?",
    "answer": "새 침의 굵기와 홈 위치가 기존 뒷마개와 맞는지, 잠금이 지나치게 헐겁거나 뻑뻑하지 않은지 확인해야 합니다. 실제 뒷마개로 체결 상태를 점검한 뒤 사용하는 것이 좋습니다."
  }
]

const quickAnswers = [
  "귀걸이 침 수리의 출발점은 곧바로 펴는 것이 아니라 침 중간의 변형인지 몸체와 만나는 뿌리의 균열인지 먼저 구분하는 것입니다.",
  "침이 부러졌더라도 몸체 소재와 접합 면적, 보석이나 접착 장식 상태에 따라 재접합 또는 새 침 교체를 상담할 수 있습니다.",
  "수리 상담에는 귀걸이 앞·뒤·옆면과 파손 부위 확대 사진, 남은 침 조각과 사용하던 뒷마개를 함께 준비하세요."
]

const sections = [
  {
    "title": "휘어진 침은 착용을 멈추고 변형 위치부터 봅니다",
    "paragraphs": [
      "귀걸이 침 중간이 완만하게 굽었는지, 아니면 몸체 바로 뒤에서 꺾였는지는 나누어 확인해야 합니다. 침 뿌리가 흔들리거나 틈과 균열처럼 보이는 선이 발견되면 접합부까지 힘을 받았을 가능성이 있습니다.",
      "침이 휘어진 상태에서 뒷마개를 억지로 밀어 넣으면 침에 부담이 더해질 수 있습니다. 따라서 뒷마개를 빼고 밝은 곳에서 옆면을 확인해야 하며, 침을 손으로 흔들거나 여러 번 되굽히지 않은 상태로 보관해야 합니다."
    ],
    "bullets": [
      "침 중간의 완만한 굽힘인지 뿌리의 급격한 꺾임인지 확인",
      "몸체와 침 사이에 틈이나 균열처럼 보이는 부분이 있는지 확인",
      "뒷마개가 걸리는 홈과 침 끝부분이 눌리지 않았는지 확인",
      "침이 흔들리거나 소리가 나면 착용을 멈추고 상담"
    ]
  },
  {
    "title": "펴기와 침 교체는 다른 수리입니다",
    "paragraphs": [
      "기존 부품을 유지하는 침 펴기 작업에서는 직선 상태와 뒷마개 결합 위치를 확인합니다. 다만 표면 손상과 접합부 상태에 따라 교정을 검토할 수 있는지는 달라질 수 있습니다.",
      "침 교체는 손상된 부품을 제거한 다음, 몸체에 맞는 새 침을 연결하는 방식입니다. 단순 교정과 교체 중 어느 쪽을 검토할지는 균열이나 반복 굽힘, 홈 손상 또는 길이 부족 여부를 기준으로 비교할 수 있습니다."
    ],
    "bullets": [
      "국부적인 변형은 기존 침 교정 여부를 상담",
      "균열이나 뿌리 분리는 새 침 교체 여부를 상담",
      "완성 후 직선뿐 아니라 길이와 뒷마개 체결 위치도 확인",
      "한쪽만 수리할 때는 정상 쪽 침과 치수를 비교"
    ],
    "image": {
      "src": "/Image/guide/earring-post-bent-repair-section-2.webp",
      "alt": "펴기와 침 교체는 다른 수리입니다 예시 이미지",
      "caption": "펴기와 침 교체는 다른 수리입니다에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "소재와 장식, 뒷마개를 함께 확인합니다",
    "paragraphs": [
      "작업 조건은 몸체 소재와 표면 마감, 그리고 속이 빈 구조인지 여부에 따라 달라질 수 있습니다. 특히 도금 제품은 작업 부위의 색과 표면 마감이 달라질 가능성도 있어 상담 대상이 됩니다.",
      "가까이에 보석이나 접착 장식이 있다면 먼저 장식 종류와 고정 방식을 알려야 합니다. 작업 방식을 판단할 때에는 진주, 오팔, 접착 장식처럼 열이나 세척 과정에 민감할 수 있는 요소가 있는지도 영향을 줄 수 있습니다.",
      "귀걸이 뒷장식이 헐거운 경우에는 침 파손 여부와 별도로 뒷장식의 스프링 장력 및 침 홈 상태를 함께 점검해야 합니다. 새 침을 사용하더라도 기존 뒷마개와 규격이 맞는지 확인해야 합니다."
    ],
    "bullets": [
      "몸체와 새 침의 소재와 색상 확인",
      "도금층과 표면 무늬의 복원 범위 상담",
      "속이 빈 몸체인지, 눌림이나 변형이 있는지 확인",
      "보석과 접착 장식의 종류와 위치 전달",
      "사용하던 뒷마개와 남은 침 조각을 함께 지참"
    ]
  },
  {
    "title": "수리 상담과 완성 점검에 필요한 자료",
    "paragraphs": [
      "방문하기 전에 귀걸이 전체 앞면과 침이 보이는 옆면을 촬영하고, 몸체와 침이 만나는 뒤쪽 및 손상 부위는 확대해 찍어야 합니다. 한쪽만 파손된 경우에는 정상 쪽도 같은 각도로 촬영하며, 소재 각인과 뒷마개 사진도 추가하는 것이 좋습니다.",
      "부러진 침 조각은 버리지 말고 작은 봉투에 따로 보관해야 합니다. 원래 침의 굵기와 길이를 확인하는 참고 자료가 될 수 있으므로, 실제 재사용 여부와는 관계없이 보관하는 것이 좋습니다.",
      "완성한 뒤에는 침이 몸체에서 곧게 나오는지 먼저 확인해야 합니다. 이어서 접합부에 틈이나 날카로운 돌출이 없는지, 뒷마개가 과도한 힘 없이 고정되는지도 점검해야 합니다. 한쪽만 수리했다면 양쪽의 길이와 방향, 착용감을 서로 비교합니다."
    ],
    "bullets": [
      "앞·뒤·옆면과 손상 부위 확대 사진 준비",
      "정상 쪽 귀걸이와 분리 조각, 뒷마개 함께 지참",
      "소재 각인과 구매 기록이 있으면 함께 제시",
      "수리 범위와 필요한 시점을 상담 시 전달",
      "완성 후 접합부와 뒷마개 체결 상태 확인"
    ],
    "image": {
      "src": "/Image/guide/earring-post-bent-repair-section-4.webp",
      "alt": "귀걸이 침의 접합부와 뒷마개를 확대해 점검하는 모습",
      "caption": "수리 전후에는 침의 직선 상태뿐 아니라 접합부와 뒷마개 결합도 확인합니다."
    }
  }
]

const cautions = [
  "휘어진 침을 여러 번 앞뒤로 움직이면 같은 지점에 부담이 누적될 수 있으므로 상태 확인 전 반복 교정을 피하세요.",
  "순간접착제로 임시 접합한 뒤 착용하면 이후 작업 방식에 영향을 줄 수 있으므로 먼저 상담하세요.",
  "진주·오팔·접착 장식이 있는 제품은 일반 금속 귀걸이와 작업 조건이 다를 수 있어 장식 종류를 먼저 알려주세요.",
  "수리 가능 여부와 작업 방식은 파손 위치, 소재, 접합 면적, 장식 상태를 확인한 뒤 달라질 수 있습니다."
]

const relatedLinks = [
  {
    "to": "/guide/earring-back-lost-types",
    "label": "귀걸이 뒷마개 분실, 종류별 교체 기준",
    "description": "침 굵기와 잠금 방식에 따른 뒷마개 확인 기준을 정리했습니다."
  },
  {
    "to": "/guide/earring-types-guide",
    "label": "귀걸이 종류와 잠금 구조",
    "description": "귀걸이 형태와 움직임, 잠금 구조를 비교해 수리 상담 전에 살펴볼 내용을 안내합니다."
  },
  {
    "to": "/guide/gold-plating-repair",
    "label": "금속 표면 도금 수리 상담 기준",
    "description": "도금과 표면 마감 상태가 수리 상담에 미치는 영향을 확인할 수 있습니다."
  },
  {
    "to": "/guide/single-earring-reproduction-cost",
    "label": "귀걸이 한짝 제작 상담 기준",
    "description": "한쪽을 잃었거나 복원이 필요한 경우 확인할 규격과 장식 항목을 정리했습니다."
  }
]

const updatedAt = '2026-08-10'
// guide-manager:data:start
const gmArticleTitle = '귀걸이 침 휘어짐·부러짐 수리, 교체 전 확인할 것'
const gmArticleLead = '귀걸이 침이 휘거나 부러졌을 때는 바로 펴기보다, 변형 위치와 몸체와 만나는 접합부 상태부터 확인해야 합니다. 파손 범위와 소재, 장식 상태, 뒷마개 규격을 함께 살펴본 뒤 상담을 통해 기존 침을 교정할지 새 침으로 바꿀지 결정할 수 있습니다.'
const gmArticleCategory = '수리'
const gmArticleKeyword = '귀걸이 침 수리'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '귀걸이 침 휘어짐과 부러짐 수리'
const gmHeroAlt = '정상 상태와 휘어진 상태의 귀걸이 침을 비교하는 모습'
const gmSourceNote = '침 홈과 뒷장식의 스프링이 고정력에 영향을 주며, 뒷장식 문제는 침 파손과 별도로 점검할 수 있다는 근거를 공식 보석 교육 자료에서 확인했습니다. 개별 제품의 수리 가능 여부와 작업 방식은 제품 상태를 확인한 뒤 상담해야 합니다.'
const gmSources = [
  {
    "label": "Bench Tip 4: How To Adjust Earring Backs",
    "url": "https://www.gia.edu/bench-tip-how-to-adjust-earring-back",
    "note": "귀걸이 침의 홈과 뒷장식의 스프링이 고정력을 만드는 원리 및 뒷장식 조정 시 유의점을 설명합니다."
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
        { name: '귀걸이 침 수리', path: pagePath },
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
