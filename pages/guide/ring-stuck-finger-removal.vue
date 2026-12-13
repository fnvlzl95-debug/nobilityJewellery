<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ring-stuck-finger-removal'
const pageTitle = '반지 안 빠질 때 빼는 법: 붓기 줄이는 순서와 즉시 도움 신호 | 귀족'
const pageDescription = '반지가 안 빠지면 먼저 손끝 색·감각·통증과 외상을 확인하세요. 이상이 없을 때만 손을 올리고 소량의 윤활제로 천천히 돌려 빼며, 색 변화·감각 저하·심한 통증이 있으면 즉시 의료기관의 도움을 받습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-stuck-finger-removal-hero.webp`
const publishedAt = '2026-07-26'

const faqItems = [
  {
    "question": "반지가 안 빠질 때 바로 잡아당겨도 되나요?",
    "answer": "바로 세게 잡아당기기보다 손끝 색과 감각, 통증과 외상 여부를 먼저 확인하세요. 이상이 없는 가벼운 붓기에서만 손을 높게 두고 윤활제를 소량 사용한 뒤 반지를 조금씩 돌려 보세요. 통증이나 붓기가 커지면 즉시 중단해야 합니다."
  },
  {
    "question": "비눗물이나 윤활제를 사용해도 되나요?",
    "answer": "상처가 없고 손끝 색과 감각이 정상인 경우에는 비눗물이나 윤활제를 소량 사용해 마찰을 줄여 볼 수 있습니다. 보석이나 접착 장식에는 직접 묻히지 않도록 주의하세요."
  },
  {
    "question": "어떤 상태면 의료기관에 가야 하나요?",
    "answer": "손끝이 파랗거나 창백해지거나 감각 저하, 심한 통증, 빠르게 커지는 붓기 또는 외상이 있으면 자가 제거를 멈추고 즉시 의료기관에 도움을 요청하세요. 반지가 움직이지 않는 경우에도 반복하지 말고 전문 제거를 우선하세요."
  },
  {
    "question": "실이나 치실로 감아서 빼도 되나요?",
    "answer": "실을 감는 방법은 손가락을 압박하는 과정이 포함됩니다. 통증이 심하거나 반지가 움직이지 않으면 즉시 풀고 응급진료를 받아야 하므로 무리하게 반복하지 마세요."
  },
  {
    "question": "반지가 빠지지 않으면 어떻게 제거하나요?",
    "answer": "윤활제와 천천히 돌리는 방법으로도 빠지지 않으면 의료기관에서 반지 절단기를 사용해 제거할 수 있습니다. 집에서 니퍼나 펜치 같은 공구로 자르지 마세요."
  }
]

const quickAnswers = [
  "손끝이 파랗거나 창백해지거나, 감각 저하·심한 통증·외상이 있으면 자가 제거를 멈추고 즉시 의료기관에 도움을 요청하세요.",
  "이상이 없는 가벼운 붓기라면 손을 심장보다 높게 두고, 피부에 소량의 윤활제를 바른 뒤 반지를 조금씩 돌려 보세요.",
  "반지가 움직이지 않거나 통증과 붓기가 커지면 반복하지 말고 전문 제거를 우선하세요."
]

const sections = [
  {
    "title": "먼저 손끝 색과 감각, 부상 여부를 확인하세요",
    "paragraphs": [
      "색 변화·감각 저하·심한 통증·외상은 자가 제거를 중단해야 하는 신호입니다. 손끝이 평소와 같은 색인지, 감각이 남아 있는지, 통증과 붓기가 빠르게 심해지는지 확인하세요. 손끝이 파랗거나 창백해지는 등 혈류 문제가 의심되면 반지를 보존하려고 반복하지 말고 즉시 의료기관에 도움을 요청해야 합니다. (Northwestern Feinberg School of Medicine, Harvard Health Publishing)",
      "넘어지거나 부딪힌 뒤 반지가 끼었거나 손가락에 상처와 변형이 있으면 집에서 여러 방법을 시도하지 말고 손상과 반지 제거 방법을 함께 평가받으세요."
    ],
    "bullets": [
      "손끝이 파랗거나 창백하게 변했는지 확인",
      "저림이나 감각 저하가 있는지 확인",
      "통증과 붓기가 짧은 시간에 심해지는지 확인",
      "외상, 상처 또는 손가락 변형이 있는지 확인",
      "반지가 피부를 깊게 누르거나 파고드는지 확인"
    ]
  },
  {
    "title": "가벼운 붓기라면 손을 높게 두고 잠시 기다리세요",
    "paragraphs": [
      "외상이 없고 손끝 색과 감각이 정상인 가벼운 붓기에서만 손과 팔을 심장보다 높게 두고 잠시 쉬어 보세요. 손을 아래로 늘어뜨린 채 계속 당기거나 손가락을 강하게 주무르는 행동은 피하세요.",
      "상태가 좋아지지 않거나 반지가 더 조여지면 다음 자가 단계를 반복하기보다 전문 제거를 우선하세요. 손가락 상태가 나빠지면 즉시 도움을 요청해야 합니다."
    ],
    "bullets": [
      "손과 팔을 심장보다 높게 유지",
      "손가락을 세게 주무르거나 반지 쪽으로 피부를 밀지 않기",
      "붓기와 통증이 줄어드는지 관찰",
      "색 변화나 감각 저하가 생기면 즉시 중단"
    ],
    "image": {
      "src": "/Image/guide/ring-stuck-finger-removal-section-2.webp",
      "alt": "가벼운 붓기라면 손을 높게 두고 잠시 기다리세요 예시 이미지",
      "caption": "가벼운 붓기라면 손을 높게 두고 잠시 기다리세요에서 확인할 부분을 보여주는 이미지입니다."
    }
  },
  {
    "title": "마찰을 줄일 재료는 손가락에 소량만 바르세요",
    "paragraphs": [
      "손끝 색과 감각이 정상이고 피부에 상처가 없다면, 마찰을 줄이기 위해 비눗물이나 윤활제를 사용해 볼 수 있습니다. 반지와 손가락 사이에 필요한 만큼만 얇게 바르세요. (Northwestern Feinberg School of Medicine)",
      "보석이나 접착 장식이 있는 반지는 제품 전체에 묻지 않게 주의하면서 손가락 쪽에만 소량을 사용하세요. 반지가 빠진 다음에는 잔여물을 닦고, 소재와 장식에 맞는 관리 방법도 확인하세요."
    ],
    "bullets": [
      "상처가 없는 피부인지 먼저 확인",
      "윤활제는 필요한 양만 얇게 사용",
      "보석과 접착 장식에는 직접 묻히지 않기",
      "반지가 빠진 뒤 잔여물 닦기"
    ]
  },
  {
    "title": "곧게 당기지 말고 조금씩 돌려 관절을 넘기세요",
    "paragraphs": [
      "반지를 한 번에 곧게 잡아당기지 말고, 양쪽에 힘을 고르게 주세요. 작은 회전 동작을 번갈아 하면서 손끝 방향으로 천천히 옮기세요. 관절 앞에 피부가 몰리면 잠시 멈춘 뒤 피부를 편 다음 다시 시도해 보세요.",
      "반지가 움직이지 않거나 통증과 붓기가 커진다면 즉시 멈추고 전문 도움을 받으세요. 윤활제를 쓰고 천천히 돌려도 빠지지 않을 때는 의료기관에서 반지 절단기로 제거할 수 있습니다. (Northwestern Feinberg School of Medicine)"
    ],
    "bullets": [
      "반지 양쪽에 힘을 고르게 분산",
      "작은 회전과 이동을 번갈아 진행",
      "피부가 관절 앞에 몰리면 잠시 멈추기",
      "움직이지 않거나 통증과 붓기가 커지면 즉시 중단"
    ],
    "image": {
      "src": "/Image/guide/ring-stuck-finger-removal-section-4.webp",
      "alt": "손가락에 소량의 윤활제를 바른 뒤 금반지를 천천히 돌려 빼는 모습",
      "caption": "반지를 곧게 잡아당기기보다 마찰을 줄이고 작은 회전 동작으로 이동합니다."
    }
  },
  {
    "title": "실 감기와 가정용 절단 공구는 사용하지 마세요",
    "paragraphs": [
      "실이나 치실을 손가락에 감아 반지를 빼는 방법은 손가락을 압박하게 됩니다. 통증이 심하거나 반지가 움직이지 않는다면 바로 풀고 응급진료를 받아야 하므로, 상태가 불확실할 때 무리해서 반복하지 마세요. (Harvard Health Publishing)",
      "가정용 니퍼나 펜치, 쇠톱 등으로 피부 가까이의 반지를 직접 자르지 마세요. 압박되거나 상처가 생길 위험이 있을 수 있습니다. 의료기관에서는 반지 절단기를 사용해 상태에 맞춰 제거할 수 있습니다. (Northwestern Feinberg School of Medicine)"
    ],
    "bullets": [
      "붓거나 감각이 둔한 손가락에 실과 치실을 강하게 감지 않기",
      "통증이 심하거나 반지가 움직이지 않으면 즉시 풀기",
      "가정용 절단 공구를 사용하지 않기",
      "응급 신호가 있으면 반지 보존보다 전문 제거 우선"
    ]
  },
  {
    "title": "제거 후에는 손가락과 반지 사이즈를 함께 점검하세요",
    "paragraphs": [
      "반지가 빠진 뒤에는 눌린 자국과 피부 손상이 있는지 먼저 확인하세요. 저림과 붓기가 계속되는지도 살펴보세요. 통증이나 감각 이상이 남아 있거나 외상 뒤에 생긴 문제라면, 반지가 빠졌더라도 의료기관에서 확인받는 편이 안전합니다.",
      "반지가 빠진 뒤에는 원형과 안쪽 변형, 보석 세팅 상태를 살펴보세요. 붓기가 가라앉으면 반지 사이즈 재는 법을 확인한 뒤 전문 링게이지로 다시 측정하세요. 평소에도 관절을 통과하기 어렵다면, 측정 결과와 반지 상태를 바탕으로 수리 가능 여부를 상담할 수 있습니다."
    ],
    "bullets": [
      "눌린 자국과 피부 손상 확인",
      "계속되는 통증과 감각 이상 확인",
      "반지 원형과 안쪽 변형 점검",
      "보석 세팅이 흔들리지 않는지 확인",
      "절단한 반지와 조각은 함께 보관"
    ]
  }
]

const cautions = [
  "손끝이 파랗거나 창백하고 심한 통증·감각 저하·외상이 있으면 자가 방법을 시도하지 말고 즉시 의료기관에서 도움을 받으세요.",
  "실이나 치실을 감는 방법과 가정용 절단 공구 사용은 손가락 압박과 상처 위험이 있으므로 권하지 않습니다.",
  "이 글은 일반적인 정보이며 손가락 손상이나 혈류 문제를 진단하거나 의료 처치를 대신하지 않습니다."
]

const relatedLinks = [
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 사이즈 재는 법, 주문 전 실수 줄이는 기준",
    "description": "붓기가 안정된 뒤 전문 링게이지로 다시 측정하는 방법을 확인합니다."
  },
  {
    "to": "/guide/ring-metal-allergy-guide",
    "label": "반지 금속 알레르기, 소재별 확인 기준",
    "description": "반지 착용 후 가려움과 발진이 생겼을 때 소재와 합금 확인 기준을 살펴봅니다."
  },
  {
    "to": "/guide/platinum-ring-drawbacks-wear-guide",
    "label": "백금 반지 착용 중 확인할 마감과 변형",
    "description": "제거 후 반지 표면과 원형, 착용 상태를 점검할 때 참고할 수 있습니다."
  }
]

const updatedAt = '2026-08-18'
// guide-manager:data:start
const gmArticleTitle = '반지 안 빠질 때 빼는 법: 붓기 줄이는 순서와 즉시 도움 신호'
const gmArticleLead = '반지가 안 빠진다고 힘으로 당기면 피부가 관절 앞에 몰리고 붓기가 더 심해질 수 있습니다. 먼저 자가 제거를 멈춰야 하는 신호를 확인하고, 이상이 없는 가벼운 붓기에서만 손 올리기, 소량 윤활, 작은 회전 순서로 시도하세요.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '반지 안 빠질 때 빼는 법'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '반지 제거 후 사이즈와 변형 점검'
const gmHeroAlt = '밝은 작업대 위 성인 손가락에 금반지가 꽉 끼어 있는 모습'
const gmSourceNote = '응급 신호, 윤활제 사용, 반지 제거의 필요성과 의료기관의 반지 절단기 사용에 관한 내용은 아래 승인 출처의 원문 범위에서 정리했습니다. 실이나 치실을 이용한 방법의 압박 위험과 실패 시 응급진료 안내도 승인 출처를 기준으로 반영했습니다. 개인의 손가락 상태에 따라 판단이 달라질 수 있으므로 증상이 있으면 의료기관의 평가를 우선하세요.'
const gmSources = [
  {
    "label": "Northwestern Feinberg School of Medicine, Hand Case 7 ED Management: Ring Entrapment",
    "url": "https://www.ortho-teaching.feinberg.northwestern.edu/cases/hand/case7/case21edmanagement.html",
    "note": "반지 제거가 혈류 문제 예방을 위해 중요하며 윤활제와 의료기관의 반지 절단기를 사용할 수 있다는 근거로 사용했습니다."
  },
  {
    "label": "Harvard Health Publishing, Emergencies and First Aid—Removing a Stuck Ring",
    "url": "https://www.health.harvard.edu/healthy-aging-and-longevity/emergencies-and-first-aid-removing-a-stuck-ring",
    "note": "실을 이용한 제거법의 압박 과정과 실패 시 즉시 응급진료를 받아야 한다는 주의사항의 근거로 사용했습니다."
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
        { name: '반지 안 빠질 때 빼는 법', path: pagePath },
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
