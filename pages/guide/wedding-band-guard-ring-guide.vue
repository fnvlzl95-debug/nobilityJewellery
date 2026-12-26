<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/wedding-band-guard-ring-guide'
const pageTitle = '결혼반지 가드링 고르는 법: 곡선·높이·호수 확인 기준 | 귀족'
const pageDescription = '결혼반지 가드링은 메인 반지의 세팅 높이와 옆면 곡률, 접촉 위치를 먼저 확인해야 합니다. 직선형·곡선형·V자형 차이와 겹침 착용 시 호수·전체 폭 점검법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/wedding-band-guard-ring-hero.webp`
const publishedAt = '2026-07-12'

const faqItems = [
  {
    "question": "결혼반지 가드링은 어떤 반지인가요?",
    "answer": "가드링은 메인 결혼반지나 다이아 반지 옆에 겹쳐 끼는 보조 반지입니다. 민자 형태나 보석이 세팅된 형태 등을 메인 반지와 조합해 레이어드 인상을 바꿀 수 있습니다."
  },
  {
    "question": "직선형과 곡선형과 V자형 중 무엇을 골라야 하나요?",
    "answer": "메인 반지 옆면이 평평한지, 중앙 세팅이 얼마나 돌출되는지, 원하는 앞면 선이 어떤지에 따라 비교합니다. 직선형은 평평한 밴드 조합에서, 곡선형과 V자형은 중앙 장식 주변 공간을 고려할 때 살펴볼 수 있지만 최종 선택은 메인 반지 실물 구조를 기준으로 하는 것이 좋습니다."
  },
  {
    "question": "가드링은 메인 반지와 같은 소재로 맞춰야 하나요?",
    "answer": "반드시 같아야 하는 것은 아닙니다. 같은 색상과 비슷한 마감은 세트 같은 인상을 줄 수 있고, 다른 색상이나 광택은 레이어드 선을 강조할 수 있습니다. 실제 소재 표기와 표면 처리, 보석 세팅 사양은 주문서 또는 제품 설명으로 확인하세요."
  },
  {
    "question": "가드링 호수는 기존 반지와 같게 주문하면 되나요?",
    "answer": "기존 호수만으로 확정하기보다 메인 반지와 가드링을 함께 낀 상태에서 착용감을 확인하는 편이 좋습니다. 겹치는 반지의 수와 전체 폭, 마디 통과감, 손가락 상태에 따라 느낌이 달라질 수 있습니다."
  },
  {
    "question": "가드링 상담 때 기존 반지를 가져가야 하나요?",
    "answer": "가능하면 메인 반지 실물을 가져가는 것이 좋습니다. 사진은 사전 상담에 도움이 되지만 옆면 돌출, 세팅 높이, 실제 곡률과 접촉 위치를 최종 확인하기에는 한계가 있습니다. 제작 가능 여부와 조건은 실물 및 희망 조합을 확인한 뒤 상담하세요."
  }
]

const quickAnswers = [
  "가드링은 메인 결혼반지나 다이아 반지 옆에 겹쳐 끼는 보조 반지입니다. 보호 효과를 단정하기보다 두 반지의 접촉 위치와 간격을 확인하세요.",
  "메인 반지 옆면이 평평하면 직선형을, 세팅이 돌출되면 곡선형이나 V자형을 실물 곡률에 맞춰 비교하는 편이 좋습니다.",
  "가드링을 함께 끼면 손가락에 닿는 폭이 넓어질 수 있으므로 기존 호수만 전달하지 말고 완성 조합 상태에서 착용감을 확인하세요."
]

const sections = [
  {
    "title": "가드링의 역할과 조합 방식",
    "paragraphs": [
      "가드링은 메인 웨딩밴드나 다이아 반지 옆에 겹쳐 끼는 얇은 보조 반지입니다. 민자 링, 작은 보석이 이어진 밴드, 가장자리에 장식을 더한 형태처럼 선택 폭이 있으며, 메인 반지의 인상을 바꾸거나 레이어드 폭을 더하는 용도로 비교할 수 있습니다.",
      "약혼반지와 웨딩밴드를 함께 착용하는 방식은 정해진 답이 아니라 반지 조합과 개인의 편안함에 따라 달라질 수 있습니다. 가드링도 마찬가지로 한쪽에만 둘지, 메인 반지 양쪽에 둘지, 단독 착용도 고려할지를 먼저 정하면 형태와 폭을 고르기 쉬워집니다.",
      "가드링이라는 이름만으로 메인 반지를 항상 보호한다고 보기는 어렵습니다. 두 반지가 맞닿는 위치와 착용 중 움직임은 조합마다 다르므로, 보호 여부보다 실제 접촉부를 확인하는 기준으로 접근하세요."
    ],
    "bullets": [
      "한쪽 가드링: 비대칭 포인트를 더하는 조합",
      "양쪽 가드링: 메인 반지를 가운데에 두는 균형 있는 조합",
      "보석 가드링: 반짝임과 레이어드 폭을 더하는 구성",
      "민자 가드링: 색상과 표면 마감의 대비를 살피는 구성"
    ]
  },
  {
    "title": "직선형·곡선형·V자형 차이",
    "paragraphs": [
      "직선형 가드링은 앞면 선이 반듯한 형태입니다. 메인 반지의 옆면이 비교적 평평하고 중앙 세팅이 크게 돌출되지 않은 조합에서 먼저 비교할 수 있으며, 단독으로 착용할 때도 일반적인 얇은 밴드처럼 보일 수 있습니다.",
      "곡선형은 앞부분에 완만한 굴곡을 주어 메인 반지의 중앙 장식 주변 공간을 비워 두는 형태입니다. V자형은 가운데가 더 뚜렷하게 내려가므로 중앙 세팅의 위치와 원하는 선의 인상을 함께 살펴볼 수 있습니다. 어느 형태가 맞는지는 메인 반지의 실제 구조와 곡률에 따라 달라집니다.",
      "반지는 세팅과 형태가 다양하므로 이름이나 정면 사진만으로 밀착 정도를 정하기보다, 메인 반지 실물과 가드링 견본을 나란히 놓고 옆면까지 확인하는 편이 좋습니다."
    ],
    "bullets": [
      "직선형: 평평한 밴드 조합에서 우선 비교",
      "완만한 곡선형: 둥근 중앙 장식 주변 공간을 고려할 때 비교",
      "V자형: 중앙이 내려가는 선과 뚜렷한 레이어드를 원할 때 비교",
      "비대칭형: 메인 반지 장식 위치가 한쪽으로 치우친 경우 상담으로 검토"
    ]
  },
  {
    "title": "간격보다 먼저 높이와 접촉면을 보세요",
    "paragraphs": [
      "정면에서 틈이 작아 보이는 조합도 옆면 구조는 다를 수 있습니다. 메인 반지의 밴드 높이, 가드링의 두께, 중앙 세팅의 가장 높은 부분을 함께 보며 두 반지가 어느 지점에서 가까워지는지 살펴보세요. 작은 간격을 남기는 편이 각 반지의 윤곽을 보기에 더 자연스러운 조합도 있습니다.",
      "보석 발, 받침 가장자리, 각진 장식처럼 돌출부가 있는 조합은 정면 사진만 보고 밀착 여부를 결정하지 마세요. 상담 시에는 두 반지를 자연스럽게 붙였을 때 어느 부위가 먼저 닿는지, 손을 쥐거나 반지를 돌릴 때 세팅끼리 닿는지를 함께 확인해 달라고 요청하면 됩니다.",
      "접촉으로 인한 사용 흔적의 정도와 조정 가능 여부는 반지 구조와 착용 습관, 제품 상태에 따라 달라질 수 있습니다. 이 부분은 실물 점검 결과와 판매처 안내를 기준으로 확인하세요."
    ],
    "bullets": [
      "정면 간격: 메인 장식과 가드링 곡선의 선이 자연스러운지",
      "옆면 높이: 두 반지의 윗면 단차와 돌출부를 확인하는지",
      "접촉 위치: 보석 세팅이나 모서리가 먼저 닿는지",
      "회전 여부: 손을 움직일 때 반지 위치가 달라지는지"
    ]
  },
  {
    "title": "소재·색상·보석 배열을 비교하는 법",
    "links": [{"to": "/guide/eternity-ring-half-full-selection", "label": "가드링 양옆까지 보석을 넣을 때 비교할 하프·풀 세팅"}],
    "paragraphs": [
      "같은 골드 색상과 비슷한 표면 마감을 고르면 하나의 세트처럼 보일 수 있습니다. 색상이나 광택을 다르게 고르면 레이어드 선이 더 분명해집니다. 실제 금 함량, 표면 처리, 보석 세팅 사양은 주문서 또는 제품 설명으로 확인한 뒤 비교하세요.",
      "보석이 있는 가드링은 보석의 크기, 배열 범위, 세팅 높이를 메인 반지와 함께 봅니다. 손가락 정면 일부에만 보석을 둔 형태와 둘레를 따라 이어지는 형태는 보이는 인상과 옆면 구조가 다를 수 있습니다. 원하는 반짝임뿐 아니라 옆 손가락에 닿는 느낌도 착용해 보고 판단하세요.",
      "동일 사양 여부를 확인할 때에는 골드 색상만 보지 말고 소재 표기, 표면 마감, 보석 배열과 세팅 방식을 함께 기록해 두면 상담 때 비교하기 편합니다."
    ],
    "bullets": [
      "세트 느낌: 비슷한 색상과 표면 광택을 비교",
      "대비 조합: 다른 골드 색상 또는 유광·무광 조합을 비교",
      "보석 배열: 앞면 중심 배열과 둘레를 따라 이어지는 배열을 비교",
      "마감 확인: 세팅 가장자리와 옆 손가락의 접촉감을 확인"
    ]
  },
  {
    "title": "가드링 호수와 전체 폭을 함께 재세요",
    "paragraphs": [
      "얇은 가드링 하나만 보면 기존 결혼반지와 같은 호수로 충분해 보일 수 있습니다. 그러나 두 개 또는 세 개를 겹치면 손가락에 닿는 전체 폭이 달라져 착용감도 달라질 수 있습니다. 기존 반지 호수는 참고하되, 완성할 조합 전체를 낀 상태에서 확인하는 것이 좋습니다.",
      "가드링을 메인 반지 위쪽에 둘지 아래쪽에 둘지, 한쪽만 착용할지 양쪽에 착용할지도 미리 정하세요. 조합 순서에 따라 마디를 통과하는 느낌과 메인 장식의 위치가 달라질 수 있으므로 손이 편안한 시간대에도 직접 확인해 보세요.",
      "겹침 착용 전 측정 순서는 관련 가이드에서 이어서 확인할 수 있습니다."
    ],
    "bullets": [
      "기존 반지 호수만 복사하지 않고 겹쳐 낀 상태로 확인",
      "손가락 붓기와 마디 통과감을 함께 확인",
      "한쪽 또는 양쪽 가드링을 포함한 전체 폭 비교",
      "메인 반지가 이미 헐겁거나 조이는지 먼저 점검"
    ]
  },
  {
    "title": "맞춤 상담 전 준비할 것",
    "paragraphs": [
      "귀족의 맞춤 가드링은 화이트골드·로즈골드·옐로우골드 세 가지 색상으로 주문할 수 있으며, 주문제작 기간은 최소 4주입니다. 세부 금 함량을 포함한 소재 사양과 사이즈, 가격은 메인 반지 실물과 희망 조합을 확인한 뒤 전화 또는 카카오톡 상담으로 안내합니다.",
      "실물을 가져가기 어렵다면 반지를 평평한 곳에 둔 정면 사진, 옆면 높이가 보이는 사진, 손에 착용한 사진을 준비할 수 있습니다. 자를 옆에 둔 사진은 대략적인 크기를 전달하는 데 도움이 될 수 있지만, 사진만으로 곡률과 높이를 정확히 복제하거나 최종 사양을 확정하기는 어렵습니다.",
      "촬영이나 예식 일정이 있다면 최소 4주의 제작 기간을 고려해 희망 수령일과 예산 범위를 처음 상담할 때 알려주세요. 최종 일정과 견적, 기존 반지의 조정 또는 수리 가능 여부는 제품 상태와 주문 사양에 따라 달라질 수 있으므로 개별 확인이 필요합니다."
    ],
    "bullets": [
      "메인 결혼반지 실물과 보증서가 있다면 함께 준비",
      "정면·옆면·착용 상태 사진 준비",
      "희망 형태와 한쪽 또는 양쪽 착용 계획 정리",
      "원하는 소재와 예산 범위 전달",
      "촬영·예식 전 희망 수령일 전달"
    ]
  },
  {
    "title": "출처 및 확인 범위",
    "paragraphs": [
      "약혼반지와 웨딩밴드를 함께 착용하는 방식은 조합과 개인의 선택에 따라 달라질 수 있다는 설명은 GIA 자료를 참고했습니다. 반지의 세팅과 형태가 다양하므로 실제 구조를 기준으로 조합을 확인해야 한다는 점은 Jewelers of America의 반지 스타일 자료를 참고했습니다.",
      "이 글의 형태 비교와 상담 준비 항목은 일반적인 선택을 돕기 위한 안내입니다. 가드링 제작 가능 여부, 소재와 사이즈, 제작 기간, 가격, 기존 반지의 조정 또는 수리 가능 여부는 사업자 상담에서 메인 반지 실물과 희망 조합을 확인한 뒤 안내받으세요."
    ],
    "bullets": []
  }
]

const cautions = [
  "가드링이 메인 반지의 보석 세팅이나 돌출 장식과 닿는지 여부는 정면 사진만으로 판단하지 말고 옆면까지 확인하세요.",
  "다른 매장 또는 다른 브랜드의 반지는 사진만으로 곡률과 높이를 정확히 맞추기 어려울 수 있으므로 가능하면 실물을 기준으로 상담하세요.",
  "여러 반지를 겹치면 같은 호수도 다르게 느껴질 수 있으므로 완성 조합 전체의 착용감을 확인하세요.",
  "귀족 주문제작 제품은 최소 4주 이상 소요됩니다. 세부 소재 사양, 사이즈, 최종 일정, 가격과 기존 반지의 조정 또는 수리 가능 여부는 전화 또는 카카오톡 상담으로 확인하세요."
]

const relatedLinks = [
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준",
    "description": "가드링을 겹쳐 착용하기 전 손가락 붓기와 반지 폭, 마디 통과감을 확인하는 기준을 살펴보세요."
  },
  {
    "to": "/guide/wedding-band-matte-gloss",
    "label": "웨딩밴드 무광 유광 차이, 종로 결혼반지 선택 기준",
    "description": "가드링과 메인 반지의 표면 광택을 맞추거나 대비할 때 참고할 마감 비교 가이드입니다."
  },
  {
    "to": "/guide/wedding-ring-production-time",
    "label": "결혼반지 제작 기간, 촬영·예식 날짜 맞추는 주문 시점",
    "description": "촬영이나 예식 일정이 있을 때 상담 전 확인할 주문 흐름과 일정 준비 내용을 안내합니다."
  },
  {
    "to": "/guide/diamond-ring-setting-types",
    "label": "다이아 반지 세팅 종류｜프롱·베젤·파베·채널, 예물 선택 기준",
    "description": "메인 반지와 가드링의 세팅 높이와 돌출부를 살필 때 참고할 반지 세팅 형태 가이드입니다."
  }
]

const updatedAt = '2026-11-07'
// guide-manager:data:start
const gmArticleTitle = '결혼반지 가드링 고르는 법: 곡선·높이·호수 확인 기준'
const gmArticleLead = '가드링은 메인 결혼반지 옆에 겹쳐 끼는 보조 반지입니다. 디자인을 고르기 전 메인 반지의 세팅 높이, 옆면 곡률, 두 반지가 닿는 위치를 확인하세요. 맞춤 곡선과 호수는 사진만으로 확정하기 어려우므로 가능하면 메인 반지 실물을 기준으로 상담하는 편이 안전합니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '결혼반지 가드링'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '결혼반지 가드링 맞춤제작'
const gmHeroAlt = '메인 결혼반지와 곡선형 다이아 가드링을 함께 착용한 손'
const gmSourceNote = '외부 출처는 반지 조합과 스타일을 이해하기 위한 참고 자료입니다. 귀족 맞춤 가드링은 화이트골드·로즈골드·옐로우골드 세 색상 주문이 가능하고 제작 기간은 최소 4주이며, 세부 소재 사양·사이즈·가격과 기존 반지 관련 작업 가능 여부는 상담으로 확인합니다.'
const gmSources = [
  {
    "label": "GIA How to Wear an Engagement Ring and Wedding Band",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-wear-engagement-ring-wedding-band/",
    "note": "약혼반지와 웨딩밴드를 함께 착용할 때의 조합과 개인 선택을 설명하는 자료입니다."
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
        { name: '결혼반지 가드링', path: pagePath },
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
