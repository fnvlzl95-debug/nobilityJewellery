<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/platinum-ring-drawbacks-wear-guide'
const pageTitle = '백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다 | 귀족'
const pageDescription = '백금 반지를 고르기 전에 생활 스크래치, 무게감, 원형 변형, 광택 변화가 실제 착용에 어떤 의미인지 확인하는 방법을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/platinum-ring-drawbacks-wear-guide-hero.webp`
const publishedAt = '2026-08-14'
const updatedAt = ''
const faqItems = [
  {
    "question": "백금 반지는 스크래치가 잘 생기나요?",
    "answer": "일상 착용 중 표면에 선형 흠집이나 작은 자국이 생길 수 있습니다. 볼록한 부분과 손가락에 닿는 면을 비스듬한 빛에서 확인하고, 깊이와 위치에 따라 버니싱이나 마감 상담 여부를 판단하세요."
  },
  {
    "question": "백금 반지가 무거우면 함량이 높은 제품인가요?",
    "answer": "백금은 밀도가 약 21.45 g/cm³라 무게감이 클 수 있지만, 무게만으로 함량을 판정할 수는 없습니다. 반지의 폭과 두께, 구조, 실제 중량과 함량 표기를 함께 확인해야 합니다."
  },
  {
    "question": "백금 반지가 타원형처럼 보이면 바로 수리해야 하나요?",
    "answer": "위에서 본 원형의 찌그러짐, 평면의 휨, 가장자리 두께의 불균일을 확인한 뒤 상담하는 것이 좋습니다. 보석 세팅이나 합금 종류에 따라 점검 방법과 작업 가능 범위가 달라질 수 있습니다."
  },
  {
    "question": "백금의 광택이 흐려진 것은 변색인가요?",
    "answer": "미세한 스크래치가 누적되어 표면이 흐릿하거나 회색빛의 패티나처럼 보일 수 있습니다. 반지를 여러 방향으로 돌려 표면 상태를 확인하고 연마나 버핑 방법을 상담하세요."
  },
  {
    "question": "백금 반지 안쪽 각인은 무엇을 확인해야 하나요?",
    "answer": "PT 또는 Plat. 같은 표기와 함량 표시를 확인할 수 있습니다. 미국 연방거래위원회 안내에는 850Pt, 900Pt, 950Pt처럼 함량을 나타내는 표기가 소개되어 있으므로, 실제 제품의 표기 의미는 판매자에게 확인하세요."
  }
]
const quickAnswers = [
  "백금 반지는 일상 착용 중 표면에 선형 흠집이나 작은 자국이 생길 수 있으며, 비스듬한 빛에서 확인하면 더 잘 보입니다.",
  "백금은 밀도가 약 21.45 g/cm³라 같은 부피라면 무게감이 크게 느껴질 수 있으므로 폭과 두께, 실제 중량을 함께 확인해야 합니다.",
  "변형과 마감 변화는 원형, 폭과 두께, 평면과 곡면, 광택 상태를 나누어 보고 합금과 수리 이력까지 상담하는 것이 좋습니다."
]
const sections = [
  {
    "title": "스크래치는 빛의 각도와 자국의 깊이로 확인하기",
    "paragraphs": [
      "밝은 곳에서 반지의 볼록한 부분과 손가락에 닿는 면을 비스듬히 비춰 보면 됩니다. 그렇게 관찰하면 길게 이어진 선형 흠집과 표면이 눌려 생긴 움푹한 자국을 구분할 수 있습니다.",
      "금속이 완전히 사라진 경우가 아니더라도 백금에 스크래치가 생길 수 있습니다. 표면은 버니싱이나 적절한 마감으로 정리할 수 있습니다. 다만 연마재를 과도하게 사용하면 금속과 세부 설계가 줄어들 수 있으므로, 수리 이력과 마감 방식을 확인해야 합니다."
    ],
    "bullets": [
      "볼록한 가장자리와 손가락에 닿는 안쪽을 따로 확인하기",
      "빛을 정면과 비스듬한 방향에서 바꾸어 비추기",
      "흠집과 눌림, 보석 주변의 손상 여부를 나누어 살펴보기"
    ]
  },
  {
    "title": "무게감은 함량이 아니라 크기와 밀도를 함께 보기",
    "paragraphs": [
      "백금의 밀도는 약 21.45 g/cm³입니다. 따라서 같은 부피의 반지라면 가벼운 금속으로 만든 반지보다 무겁게 느껴질 수 있습니다. 이 무게감이 착용감의 장점이 될 수도 있지만, 손에 부담스럽게 느껴지는지는 개인의 착용 방식과 디자인에 따라 다릅니다.",
      "구매 전에는 백금이라는 표시만으로 함량이나 품질을 판단하지 않는 것이 좋습니다. 반지의 폭과 두께, 속과 세부 설계가 속이 찬 구조인지 여부, 실제 중량을 함께 확인해야 합니다."
    ],
    "bullets": [
      "반지의 폭과 두께를 실제 제품으로 확인하기",
      "가능하면 실제 중량을 상담 시 확인하기",
      "무게감만으로 백금 함량을 판정하지 않기"
    ],
    "image": {
      "src": "/Image/guide/platinum-ring-drawbacks-wear-guide-section-2.webp",
      "alt": "저울 위에서 백금 반지의 실제 중량을 확인하는 모습",
      "caption": "무게감은 디자인 크기와 실제 중량을 함께 봐야 합니다."
    }
  },
  {
    "title": "변형은 원형과 폭과 두께의 균일성으로 점검하기",
    "paragraphs": [
      "반지를 위에서 보면서 원이 한쪽으로 찌그러졌는지 확인하세요. 평평한 면이 휘었는지와 좌우 폭, 가장자리 두께가 고른지도 함께 살펴보면 형태 변화를 파악하는 데 도움이 됩니다.",
      "백금 마감 기준에서는 원형과 폭, 두께가 원래 형태를 유지하는지 먼저 살펴봐야 합니다. 평면과 곡면의 형태도 함께 확인하고, 변형이나 수리 흔적이 보일 때는 내부 각인만으로 판단하지 말고 합금 종류와 수리 재료가 원래 제품과 맞는지 판매자 또는 제작자에게 확인하세요."
    ],
    "bullets": [
      "위에서 보아 원형이 한쪽으로 치우치지 않았는지 보기",
      "평평한 면과 곡면이 일정한지 확인하기",
      "보석 세팅 주변이 눌리거나 들리지 않았는지 살펴보기",
      "변형이 있으면 합금과 수리 재료를 상담하기"
    ]
  },
  {
    "title": "광택 변화는 새 표면과 생활 마감을 구분하기",
    "paragraphs": [
      "착용 중 미세한 흠집이 쌓이면 처음에는 거울처럼 반짝이던 표면이 흐릿하거나 회색빛의 패티나처럼 보일 수 있습니다. 반지를 천천히 돌려 밝은 반사와 흐린 부분의 차이를 관찰하고, 정면 광택만으로 판단하지 마세요.",
      "미세 스크래치를 줄여 표면을 매끄럽고 밝게 만드는 과정이 연마와 버핑입니다. 마감 과정에서도 치수와 설계 요소가 유지되어야 하므로, 반복적인 연마가 필요한 상태라면 표면을 어떤 방식으로 정리하는지 먼저 상담하는 것이 좋습니다."
    ],
    "bullets": [
      "반지를 돌리며 밝은 반사와 흐린 부분을 비교하기",
      "표면 변화와 깊은 눌림 자국을 따로 확인하기",
      "재마감 전 금속과 설계 세부가 줄어들 가능성을 상담하기"
    ],
    "image": {
      "src": "/Image/guide/platinum-ring-drawbacks-wear-guide-section-4.webp",
      "alt": "광택이 다른 백금 반지 표면을 가까이 비교하는 모습",
      "caption": "표면 광택은 여러 방향에서 비교해야 변화가 잘 보입니다."
    }
  },
  {
    "title": "구매 전 상담에서 확인할 항목",
    "paragraphs": [
      "백금 반지는 소재 이름만으로 단점을 판단하기보다 제품의 설계와 현재 상태를 함께 살펴봐야 합니다. 확인할 항목은 안쪽 각인과 함량 표기, 실제 중량, 폭과 두께, 표면 마감, 변형과 수리 이력이며, 이 순서대로 확인하세요.",
      "미국 연방거래위원회 소비자 안내에서는 별도 조건 없이 백금으로 표시하려면 일반적으로 순백금 함량이 95% 이상이어야 하며, 850Pt, 900Pt, 950Pt처럼 함량을 나타내는 표기도 사용된다고 설명합니다. 국내 판매 제품의 표기와 상담 기준은 판매자에게 확인하세요."
    ],
    "bullets": [
      "안쪽의 PT 또는 Plat. 각인과 함량 표기 확인하기",
      "폭과 두께, 실제 중량을 함께 비교하기",
      "합금 종류와 수리 재료가 서로 맞는지 질문하기",
      "광택 재마감이나 변형 점검이 필요한 경우 제품 상태를 보여 주고 상담하기"
    ]
  }
]
const cautions = [
  "백금 반지의 무게감만으로 함량이나 진위를 단정하지 마세요. 각인, 함량 표기, 제품 정보와 실제 상태를 함께 확인해야 합니다.",
  "스크래치가 있다고 바로 강한 연마를 요청하지 마세요. 연마 방식과 수리 이력에 따라 금속과 세부 설계가 줄어들 수 있으므로 제품 상태를 먼저 상담해야 합니다.",
  "합금 종류에 따라 작업 특성이 달라질 수 있으므로 변형이나 수리 흔적이 있는 반지는 원래 합금과 맞는 재료를 사용했는지 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/platinum-vs-white-gold-difference",
    "label": "화이트골드·백금 차이와 선택 기준",
    "description": "백금과 화이트골드의 색, 무게, 관리 차이를 비교해 소재 선택 기준을 살펴봅니다."
  },
  {
    "to": "/guide/jongno-ring-polishing-cost",
    "label": "종로 반지 광택과 표면 마감 확인법",
    "description": "잔흠집 제거와 표면 재마감의 차이를 제품 상태별로 확인하는 방법을 정리합니다."
  },
  {
    "to": "/guide/rose-gold-couple-ring-selection-guide",
    "label": "커플링의 도금과 스크래치 확인법",
    "description": "반지 표면 마감과 스크래치, 다른 반지와의 착용 조화를 확인하는 기준을 소개합니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다'
const gmArticleLead = '백금 반지는 같은 크기의 다른 금속 반지보다 무겁게 느껴질 수 있으며, 표면에 흠집이 생기기도 합니다. 그렇다고 스크래치가 곧 금속의 큰 손실을 뜻하는 것은 아닙니다. 반지의 형태와 합금, 마감 상태에 따라 점검과 관리 방법이 달라집니다.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '백금 반지 단점'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '백금 반지의 생활 스크래치, 무게감, 변형, 마감 변화 확인 상담'
const gmHeroAlt = '비스듬한 빛 아래에서 표면 흠집과 광택 변화를 살펴보는 백금 반지'
const gmSourceNote = '백금의 스크래치, 마감, 형태 유지, 합금 작업 특성, 함량 표기와 밀도에 관한 내용은 아래 승인 출처를 바탕으로 정리했습니다. 실제 제품의 상태와 상담 가능 범위는 제품 정보와 점검 시점에 따라 달라질 수 있습니다.'
const gmSources = [
  {
    "label": "GIA, Evaluating the Quality of Platinum Jewelry that was Furbished by Burnishing",
    "url": "https://www.gia.edu/quality-assurance-benchmark/evaluating-burnished-platinum",
    "note": "백금 반지의 생활 스크래치와 흠집, 버니싱으로 금속의 무게와 형태를 보존하는 방식에 관한 보석감정·제조 품질 기준을 제공합니다."
  },
  {
    "label": "GIA, Prefinishing Platinum",
    "url": "https://www.gia.edu/quality-assurance-benchmark/prefinish-platinum",
    "note": "백금 반지의 원형, 폭과 두께, 평면과 곡면을 점검하고 마감 과정에서 치수와 설계 요소를 유지해야 한다는 기준을 제공합니다."
  },
  {
    "label": "GIA, Prefinishing, Polishing and Buffing",
    "url": "https://www.gia.edu/quality-assurance-benchmark/prefinish-polish-buff-platinum",
    "note": "연마와 버핑이 미세 스크래치를 줄이고 표면을 매끄럽고 밝게 만드는 과정임을 설명합니다."
  },
  {
    "label": "GIA, Identify and Characterize Platinum Alloys",
    "url": "https://www.gia.edu/gia-website/quality-assurance-benchmark/identify-characteristic-platinum-alloy",
    "note": "백금 합금 종류에 따라 작업 특성이 달라질 수 있고, 수리나 사이즈 조정 때 원래 합금과 맞는 재료를 사용해야 한다는 기준을 제공합니다."
  },
  {
    "label": "Federal Trade Commission, Buying Platinum, Gold, and Silver Jewelry",
    "url": "https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry",
    "note": "미국에서 백금으로 표시할 때의 일반적인 함량 기준과 백금 함량 표기를 확인하는 소비자 안내입니다."
  },
  {
    "label": "NIST, Composition of PLATINUM",
    "url": "https://www.physics.nist.gov/cgi-bin/Star/compos.pl?matno=078&mode=text&refer=ap",
    "note": "백금의 밀도 값을 제공해 같은 부피에서 무게감이 크게 느껴질 수 있는 이유를 확인하는 기초 물성 근거입니다."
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
