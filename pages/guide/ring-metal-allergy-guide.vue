<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ring-metal-allergy-guide'
const pageTitle = '반지 금속 알레르기: 니켈·합금·도금 확인 전 체크리스트 | 귀족'
const pageDescription = '반지 착용 뒤 가려움이나 발진이 반복될 때 니켈 등 금속 접촉 가능성을 단정 없이 살펴봅니다. 실제 합금·도금 사양 확인법과 착용 중단·의료 상담 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-metal-allergy.webp`
const publishedAt = '2026-06-03'
const faqItems = [
  {
    "question": "K수만으로 니켈 포함 여부를 알 수 있나요?",
    "answer": "알 수 없습니다. K수는 금 함량에 관한 표기이며, 특정 알레르겐의 포함 여부를 단독으로 뜻하지 않습니다. 제품별 실제 합금 구성과 도금 사양은 판매처에 확인하세요."
  },
  {
    "question": "14K 반지를 착용하면 반드시 피부 반응이 생기나요?",
    "answer": "그렇게 단정할 수 없습니다. 피부 반응은 증상만으로 원인을 확정할 수 없고, K수 표기만으로 개인의 반응 가능성을 판단할 수도 없습니다. 반응이 반복되면 착용을 멈추고 의료 전문가와 상담하세요."
  },
  {
    "question": "화이트골드 반지가 가려우면 재도금으로 해결되나요?",
    "answer": "재도금이 개인의 증상을 해결한다고 보장할 수는 없습니다. 우선 착용을 중단하고, 제품의 실제 합금 구성과 도금 사양을 확인하세요. 증상이 지속·반복되거나 심하면 의료 전문가와 상담하는 것이 우선입니다."
  },
  {
    "question": "판매처에는 무엇을 문의할 수 있나요?",
    "answer": "제품의 K수, 확인 가능한 합금 구성, 도금 종류와 사양을 문의할 수 있습니다. 다만 이러한 제품 정보는 피부 질환을 진단하거나 증상 원인을 확정하는 정보는 아닙니다."
  }
]

const updatedAt = '2026-08-25'
const quickAnswers = [
  "반지 착용 부위의 가려움·발진은 니켈 등을 포함한 금속 접촉 알레르기와 관련될 수 있지만, 증상만으로 원인을 확정할 수는 없습니다.",
  "14K·18K·화이트골드라는 표기만으로 니켈 포함 여부나 개인의 반응 가능성을 판단할 수 없으므로, 실제 합금과 도금 사양을 판매처에 확인해야 합니다.",
  "붓기, 진물, 심한 통증 또는 증상이 지속·반복되면 반지 착용을 중단하고 의료 전문가와 상담하는 것이 우선입니다."
]

const sections = [
  {
    "title": "니켈과 접촉피부염의 관계",
    "paragraphs": [
      "니켈은 알레르기성 접촉피부염을 일으킬 수 있으며, 장신구는 니켈에 노출될 수 있는 제품 가운데 하나로 안내됩니다. 반지 착용 부위에 생긴 가려움이나 발진이 반드시 금속 때문이라고 단정할 수는 없지만, 반복되는 반응이 있다면 제품 접촉과 증상 시점을 함께 살펴볼 필요가 있습니다.",
      "피부 반응의 원인은 개인별로 다를 수 있으므로 판매처가 피부 질환을 진단할 수는 없습니다. 귀족은 제품의 K수, 확인 가능한 합금 구성, 도금 사양처럼 제품과 관련된 정보를 안내할 수 있습니다."
    ],
    "bullets": [
      "장신구 착용 뒤 증상이 반복되는지 확인합니다.",
      "반응이 있었던 제품의 소재와 표면 마감 정보를 기록합니다.",
      "증상만으로 특정 금속이나 피부 질환의 원인을 확정하지 않습니다."
    ]
  },
  {
    "title": "K수 표기와 합금·도금 사양을 나누어 확인하세요",
    "paragraphs": [
      "24K·18K·14K 같은 K수 표기는 금 함량에 관한 표기입니다. K수만으로 특정 알레르겐의 포함 여부나 개인에게 나타날 반응 가능성을 판단할 수는 없습니다.",
      "화이트골드처럼 합금 구성과 표면 마감이 함께 고려되는 제품은 실제 합금 구성과 도금 사양을 확인하세요. 도금 제품은 도금 종류와 확인 가능한 아래 금속 사양을 판매처에 문의하는 것이 좋습니다."
    ],
    "bullets": [
      "24K·18K·14K 표기: K수와 별도로 확인 가능한 합금 구성을 문의합니다.",
      "화이트골드: 합금 구성과 표면 마감 사양을 확인합니다.",
      "도금 제품: 도금 종류와 아래 금속의 확인 가능한 사양을 확인합니다.",
      "과거 반응이 있었다면: 반응 제품의 소재·도금 정보와 증상 시점을 기록합니다."
    ]
  },
  {
    "title": "착용 뒤 피부 반응이 있으면 이렇게 확인하세요",
    "paragraphs": [
      "가려움이나 발진이 생기면 우선 반지를 빼고, 해당 제품과의 접촉을 피하세요. 피부를 자극하지 않도록 주의하고, 증상이 지속되거나 반복되는 경우 의료 전문가와 상담하는 것이 좋습니다.",
      "붓기, 진물, 심한 통증처럼 증상이 심한 경우에도 판매 상담보다 의료 상담을 우선하세요. 판매처에는 제품의 K수, 확인 가능한 실제 합금 구성, 도금 종류 등 제품 사양을 문의할 수 있지만, 그 정보만으로 증상의 원인을 진단하거나 개선을 보장할 수는 없습니다."
    ],
    "bullets": [
      "반지를 빼고 의심 제품과의 접촉을 피합니다.",
      "증상 발생 시점과 착용한 제품 정보를 기록합니다.",
      "증상이 지속·반복되거나 심하면 의료 전문가와 상담합니다."
    ]
  },
  {
    "title": "주문·착용 전에 확인하면 좋은 것",
    "paragraphs": [
      "새 반지를 주문하거나 소재 상담을 받을 때는 과거에 반응이 있었던 제품의 종류, 확인 가능한 소재·도금 정보, 증상이 나타난 시점을 함께 전달하면 제품 사양을 확인하는 데 도움이 됩니다. 운동, 물일처럼 반지를 착용하는 환경도 함께 고려하세요.",
      "피부 반응과 별개로 반지의 압박감이나 착용감이 문제라면 사이즈 측정 기준도 함께 확인하세요. 손가락이 붓는 시간대나 반지 폭은 착용감에 영향을 줄 수 있습니다."
    ],
    "bullets": [
      "과거 반응 제품의 소재와 표면 마감 정보를 정리합니다.",
      "평소 착용 환경과 반지를 빼는 상황을 점검합니다.",
      "상담 시 K수, 확인 가능한 합금 구성, 도금 사양을 구분해 문의합니다."
    ]
  },
  {
    "title": "판매처 상담과 의료 상담의 범위",
    "paragraphs": [
      "귀족은 제품별 K수와 확인 가능한 합금 구성, 도금 사양을 안내할 수 있습니다. 다만 개인의 피부 상태를 진단하거나 특정 소재·도금·재도금이 증상을 해결한다고 보장하지는 않습니다.",
      "반복되거나 심한 피부 증상은 의료 전문가의 평가가 필요한 영역입니다. 제품 사양 확인과 피부 증상 상담을 분리하면 주문 전 확인해야 할 내용과 건강 관련 대응을 더 명확히 정리할 수 있습니다."
    ],
    "bullets": [
      "제품 상담: K수, 확인 가능한 합금 구성, 도금 사양을 문의합니다.",
      "의료 상담: 지속·반복되거나 심한 피부 증상의 원인을 평가합니다.",
      "재도금이나 소재 변경은 개인 증상 해결을 보장하는 방법으로 판단하지 않습니다."
    ]
  }
]

const cautions = [
  "같은 K수라도 제품별 합금 구성과 도금 사양은 다를 수 있으므로, 표기만으로 니켈 포함 여부를 단정하지 마세요.",
  "니켈이 포함되지 않았다는 표현은 제품별 시험 기준과 적용 범위가 확인되지 않았다면 안전 보장으로 받아들이지 마세요.",
  "붓기, 진물, 심한 통증이 있거나 증상이 지속·반복되면 반지 착용을 중단하고 의료 전문가와 상담하세요.",
  "귀족은 제품 사양 안내를 도울 수 있지만 피부 질환의 진단이나 증상 개선을 보장하지 않습니다."
]

const relatedLinks = [
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준",
    "description": "피부 반응과 별개로 압박감과 착용감을 점검할 때 확인할 반지 사이즈 기준을 정리했습니다."
  },
  {
    "to": "/guide/ring-stuck-finger-removal",
    "label": "반지 안 빠질 때 빼는 법: 붓기 줄이는 순서와 즉시 도움 신호",
    "description": "손가락 붓기로 반지가 빠지지 않을 때 먼저 확인할 상태와 도움을 받아야 할 신호를 안내합니다."
  },
  {
    "to": "/guide/platinum-ring-drawbacks-wear-guide",
    "label": "백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다",
    "description": "백금 반지의 생활 스크래치, 무게감, 원형 변화와 표면 마감의 특성을 확인하는 가이드입니다."
  }
]

// guide-manager:data:start
const gmArticleTitle = '반지 금속 알레르기: 니켈·합금·도금 확인 전 체크리스트'
const gmArticleLead = '반지 착용 뒤 가려움이나 발진이 반복되면 니켈 등을 포함한 금속 접촉 알레르기와 관련될 수 있습니다. 다만 증상만으로 원인을 확정할 수 없으므로, K수 표기와 별도로 실제 합금·도금 사양을 확인하세요. 붓기·진물·심한 통증이 있거나 증상이 지속되면 착용을 중단하고 의료 전문가와 상담하세요.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '반지 금속 알레르기'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '반지 소재 상담'
const gmHeroAlt = '여러 색상의 금 반지를 부드러운 천 위에 놓은 모습'
const gmSourceNote = '니켈 접촉 알레르기와 접촉피부염이 의심될 때의 접촉 회피 및 의료 상담 원칙은 아래 American Academy of Dermatology 안내를 참고했습니다. 제품별 합금·도금 사양은 개별 제품 확인이 필요합니다.'
const gmSources = [
  {
    "label": "American Academy of Dermatology Nickel Allergy",
    "url": "https://www.aad.org/public/diseases/eczema/insider/nickel-allergy",
    "note": "니켈 알레르기의 원인, 흔한 노출 제품과 회피 원칙을 설명합니다."
  },
  {
    "label": "American Academy of Dermatology Contact Dermatitis",
    "url": "https://www.aad.org/public/everyday-care/itchy-skin/rash/itchy-rash-contact-dermatitis",
    "note": "접촉피부염이 의심될 때 원인 접촉을 피하고 지속되는 증상은 피부과 진료를 받도록 안내합니다."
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
        { name: '반지 금속 알레르기', path: pagePath },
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
