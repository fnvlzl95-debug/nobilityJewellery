<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/lab-grown-diamond-natural-difference'
const pageTitle = '랩그로운 다이아몬드 천연 다이아 차이, 예물 반지 선택 기준 | 귀족'
const pageDescription = '랩그로운 다이아몬드와 천연 다이아 차이를 생성 방식, 감정서, 4C, 가격, 예물 의미 기준으로 정리했습니다. 구매 전 확인할 체크리스트를 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/lab-grown-diamond-ring-guide.webp`
const publishedAt = '2026-07-07'

const faqItems = [
  {
    "question": "랩그로운 다이아몬드는 큐빅이나 모이사나이트와 같은가요?",
    "answer": "아닙니다. 랩그로운 다이아몬드는 실험실 또는 제조 시설에서 성장시킨 다이아몬드입니다. 큐빅 지르코니아와 모이사나이트는 다이아몬드와 다른 대체석이므로 제품 설명과 감정서의 명칭을 구분해 확인해야 합니다."
  },
  {
    "question": "랩그로운 다이아몬드와 천연 다이아몬드는 눈으로 구별할 수 있나요?",
    "answer": "육안으로 구별되지 않을 수 있습니다. 일반적인 관찰만으로 확정하기 어려울 수 있으므로 전문 감정기관의 고급 분석과 보고서를 확인하는 것이 좋습니다."
  },
  {
    "question": "예물 반지로 랩그로운 다이아몬드를 선택해도 되나요?",
    "answer": "선택 기준은 개인의 예산과 선호, 예물에 부여하는 의미에 따라 달라집니다. 원하는 크기와 4C, 생성 방식, 제품 표시와 세팅 조건을 천연 다이아몬드와 같은 기준으로 비교해 보세요."
  },
  {
    "question": "감정서에서 무엇을 확인해야 하나요?",
    "answer": "감정기관, 보고서 번호, 천연 또는 랩그로운 여부, 캐럿, 컬러, 클래리티, 컷 등 기재 항목을 확인하세요. 보고서 정보와 실제 스톤의 식별 정보가 일치하는지도 상담 시 대조하는 것이 좋습니다."
  }
]

const quickAnswers = [
  "랩그로운 다이아몬드는 큐빅이 아니라 실험실이나 제조 시설에서 성장시킨 다이아몬드이며, 천연 다이아몬드와는 생성 방식과 제품 표시가 다릅니다.",
  "예물 반지 선택은 4C뿐 아니라 감정서의 랩그로운 표기, 스톤 식별 정보, 컷 품질과 세팅 조건까지 함께 확인해야 합니다.",
  "크기와 예산을 우선할지, 천연 생성 여부와 전통적인 예물 의미를 우선할지 정한 뒤 같은 조건으로 비교하는 것이 좋습니다."
]

const sections = [
  {
    "title": "가장 큰 차이는 생성 방식입니다",
    "paragraphs": [
      "천연 다이아몬드는 자연의 지질학적 과정으로 형성된 원석을 채굴하고 연마한 제품입니다. 랩그로운 다이아몬드는 사람이 실험실 또는 제조 시설에서 기술적으로 성장시킨 뒤 연마한 다이아몬드입니다.",
      "랩그로운 다이아몬드의 대표적인 성장 방식은 HPHT와 CVD입니다. 랩그로운 다이아몬드는 다이아몬드와 다른 대체석을 뜻하는 말이 아니므로, 큐빅 지르코니아나 모이사나이트와 구분해 확인해야 합니다."
    ],
    "bullets": [
      "천연 다이아몬드: 자연에서 형성된 원석을 채굴해 연마",
      "랩그로운 다이아몬드: 제조 시설에서 기술적으로 성장시킨 원석을 연마",
      "HPHT와 CVD: 대표적인 랩그로운 다이아몬드 성장 방식",
      "구매 시 확인할 내용: 천연 또는 랩그로운 여부와 제품 표시"
    ]
  },
  {
    "title": "화학 조성과 외관만으로는 판단하기 어렵습니다",
    "paragraphs": [
      "랩그로운 다이아몬드는 천연 다이아몬드와 본질적으로 같은 화학적·물리적·광학적 특성을 가지므로 단순한 모조석과는 다릅니다. 두 종류는 육안으로 바로 구별되지 않을 수 있습니다.",
      "일반적인 관찰이나 일반 검사만으로 생성 방식을 확정하기 어려울 수 있습니다. 천연 여부와 생성 방식을 확인하려면 전문 감정기관의 고급 분석과 검사 장비가 필요할 수 있습니다."
    ],
    "bullets": [
      "육안만으로 천연 여부를 단정하지 않기",
      "일반 검사 결과만으로 생성 방식을 확정하지 않기",
      "전문 감정기관의 분석 내용과 보고서 확인하기",
      "제품 표시와 실제 스톤 정보를 함께 대조하기"
    ],
    "image": {
      "src": "/Image/guide/lab-grown-diamond-natural-difference-section-2.webp",
      "alt": "다이아몬드 감별을 위해 감정 장비와 보고서를 확인하는 모습",
      "caption": "천연 여부와 생성 방식은 전문 분석과 보고서로 확인하는 영역입니다."
    }
  },
  {
    "title": "4C와 감정서 표기를 함께 확인하세요",
    "paragraphs": [
      "비교 기준으로는 천연 다이아몬드와 랩그로운 다이아몬드 모두 캐럿, 컬러, 클래리티, 컷을 활용할 수 있습니다. 다만 중량이 같더라도 컷과 스톤의 상태에 따라 보이는 크기와 반짝임의 인상이 달라질 수 있습니다.",
      "4C를 비교하기 전에 감정기관과 랩그로운 여부를 먼저 확인하는 것이 좋습니다. 이때 보고서 번호와 스톤의 식별 정보도 함께 살펴보고, 상담 과정에서는 감정서의 내용이 제품 설명과 일치하는지 대조하는 것이 좋습니다."
    ],
    "bullets": [
      "캐럿: 다이아몬드의 무게 기준",
      "컬러: 색의 정도를 나타내는 기준",
      "클래리티: 내포물과 표면 특징을 평가하는 기준",
      "컷: 연마와 마감이 빛의 표현에 미치는 평가",
      "감정서: 생성 방식 표기와 식별 정보를 확인할 자료"
    ]
  },
  {
    "title": "예물 반지는 우선순위를 정한 뒤 비교하세요",
    "paragraphs": [
      "예산과 원하는 크기 및 등급에 따라 적합한 선택이 달라질 수 있으며, 생성 방식에 대한 선호도 영향을 줄 수 있습니다. 또한 예물에 부여하는 의미를 어떻게 생각하는지까지 고려해야 하므로 모든 구매자에게 동일한 결론을 내리기는 어렵습니다.",
      "비교할 때는 같은 형태와 비슷한 4C 조건을 기준으로 삼고, 가격과 거래 조건은 상담 시점에 확인하는 것이 좋습니다. 장기 보관이나 향후 처분을 중요한 기준으로 생각한다면 특정 가치를 보장한다고 단정하기보다 현재의 거래 조건과 감정서 내용을 따로 확인하는 편이 안전합니다."
    ],
    "bullets": [
      "예산과 원하는 크기를 먼저 정하기",
      "비슷한 4C 조건으로 두 제품 비교하기",
      "천연 또는 랩그로운 표기가 명확한지 확인하기",
      "가격과 거래 조건은 상담 시점에 확인하기",
      "장기 보관 가치를 보장하는 표현은 경계하기"
    ],
    "image": {
      "src": "/Image/guide/lab-grown-diamond-natural-difference-section-4.webp",
      "alt": "예물 반지 선택 기준을 상담하는 장면",
      "caption": "예산과 4C, 생성 방식, 예물의 의미를 함께 비교해 선택 기준을 정합니다."
    }
  },
  {
    "title": "구매 전 확인 질문을 준비하세요",
    "paragraphs": [
      "상담 전에 원하는 반지 형태와 예산 범위, 선호하는 스톤 크기 및 생성 방식을 정리해 두면 제품을 비교하기가 쉬워집니다. 제품을 살펴볼 때는 가격만 묻기보다 제품의 종류와 감정서 정보를 먼저 확인하는 것이 좋습니다.",
      "반지는 스톤뿐 아니라 프롱과 난집 구조, 밴드 폭, 착용감 등도 함께 살펴야 합니다. 제작 기간, 사이즈 조절, 사후 관리 범위처럼 판매처별로 달라질 수 있는 조건은 상담 시점에 확인하세요."
    ],
    "bullets": [
      "천연 또는 랩그로운 여부가 견적서에 명확히 적히는지",
      "감정기관과 보고서 번호를 확인할 수 있는지",
      "감정서의 생성 방식 표기와 실제 스톤 정보가 일치하는지",
      "컷과 4C 중 어떤 기준을 우선할지",
      "세팅 구조와 착용감이 생활 습관에 맞는지",
      "제작 기간과 사후 관리 범위를 어떻게 안내하는지"
    ]
  }
]

const cautions = [
  "랩그로운 다이아몬드는 큐빅이나 모이사나이트와 다른 다이아몬드 제품이므로 명칭을 구분해 확인해야 합니다.",
  "육안 관찰이나 일반 검사만으로 천연 여부를 단정하지 말고, 전문 감정기관의 분석과 보고서를 확인하세요.",
  "가격, 거래 조건, 제작 기간과 사후 관리 범위는 제품과 상담 시점에 따라 달라질 수 있으므로 사전에 확인해야 합니다."
]

const relatedLinks = [
  {
    "to": "/guide/cubic-moissanite-diamond-difference",
    "label": "큐빅·모이사나이트·다이아 차이, 예물 메인스톤 고르는 법",
    "description": "큐빅과 모이사나이트를 다이아몬드와 비교하고 예물 메인스톤 선택 기준을 확인합니다."
  },
  {
    "to": "/guide/gemstone-grading-vs-identification-report",
    "label": "보석 감정서·감별서 차이, 다이아·유색보석 보고서 읽는 법",
    "description": "감정서와 감별서의 검사 범위와 보고서 확인 방법을 정리합니다."
  },
  {
    "to": "/guide/diamond-cut-grades",
    "label": "다이아몬드 컷 등급, Excellent·Very Good·Good 차이",
    "description": "컷 등급과 빛의 표현, 연마 관련 평가 항목을 비교합니다."
  }
]

const updatedAt = '2026-08-10'
// guide-manager:data:start
const gmArticleTitle = '랩그로운 다이아몬드 천연 다이아 차이, 예물 반지 선택 기준'
const gmArticleLead = '랩그로운 다이아몬드와 천연 다이아몬드는 화학적·물리적·광학적 특성이 매우 유사하지만, 생성 방식과 제품 표기가 다릅니다. 예물 반지를 고를 때는 4C뿐 아니라 생성 방식, 감정서, 스톤 식별 정보와 세팅 조건을 함께 확인해야 합니다.'
const gmArticleCategory = '소재·보석'
const gmArticleKeyword = '랩그로운 다이아몬드 천연 다이아 차이'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '랩그로운 다이아몬드 상담'
const gmHeroAlt = '랩그로운 다이아몬드와 천연 다이아몬드 예물 반지를 비교하는 장면'
const gmSourceNote = '생성 방식, 물성, 식별 원리와 제품 표시 원칙은 승인된 공식 자료를 바탕으로 정리했습니다. 가격, 재고, 제작 기간과 사후 관리 범위는 사업자 제공 사실이 없어 단정하지 않았으며 상담 시점에 확인해야 합니다.'
const gmSources = [
  {
    "label": "Gemological Institute of America — Is There a Difference Between Natural and Laboratory-Grown Diamonds?",
    "url": "https://www.gia.edu/gia-news-research/difference-between-natural-laboratory-grown-diamonds",
    "note": "천연 및 랩그로운 다이아몬드의 형성 방식, 화학적·물리적·광학적 특성, 식별 방법을 설명하는 GIA 공식 연구·교육 자료입니다."
  },
  {
    "label": "Gemological Institute of America — HPHT and CVD Diamond Growth Processes",
    "url": "https://www.gia.edu/gia-website/hpht-and-cvd-diamond-growth-processes",
    "note": "랩그로운 다이아몬드의 대표적인 성장 방식인 HPHT와 CVD의 원리 및 천연 다이아몬드와의 관계를 설명합니다."
  },
  {
    "label": "Gemological Institute of America — How do I identify laboratory-grown diamonds?",
    "url": "https://www.gia.edu/faqs/gia-faq-analysis-grading-identify-laboratory-grown-diamonds",
    "note": "육안 및 일반적인 보석학적 관찰만으로는 구별이 어렵고, 전문 감정기관의 고급 검사와 장비가 필요할 수 있다는 점을 직접 뒷받침합니다."
  },
  {
    "label": "Federal Trade Commission — In the Loupe: Advertising Diamond, Gemstones and Pearls",
    "url": "https://www.ftc.gov/business-guidance/resources/loupe-advertising-diamond-gemstones-pearls",
    "note": "미국 연방거래위원회의 공식 주얼리 광고 지침으로, 랩그로운 다이아몬드가 채굴된 천연 다이아몬드가 아님을 명확히 표시해야 한다는 내용을 설명합니다."
  },
  {
    "label": "Federal Trade Commission — Buying Gemstones, Diamonds, and Pearls",
    "url": "https://consumer.ftc.gov/articles/buying-gemstones-diamonds-and-pearls",
    "note": "소비자용 공식 안내에서 제조된 보석과 천연 보석의 관계 및 감정 보고서 확인의 필요성을 설명합니다."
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
        { name: '랩그로운 다이아몬드 천연 다이아 차이', path: pagePath },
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
