<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/wedding-band-polishing-timeline'
const pageTitle = '웨딩 촬영 전 웨딩밴드 폴리싱, 언제 맡길까? | 귀족'
const pageDescription = '웨딩 촬영 전 웨딩밴드 폴리싱은 촬영일이 정해지면 두 반지를 함께 점검하고 마지막 수령 가능일에서 거꾸로 일정을 잡으세요. 세척만 해도 되는 경우와 본식 전 재연마 여부를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/wedding-band-polishing-timeline-hero.webp`
const publishedAt = '2026-12-29'
const updatedAt = ''
const faqItems = [
  {
    "question": "웨딩밴드 폴리싱을 촬영 전날 맡겨도 되나요?",
    "answer": "전날에는 반지를 맡기기 전에 두 개 모두 언제 돌려받을 수 있는지 확인하세요. 촬영 전 수령이 어렵다면 급하지 않은 표면 작업은 촬영 뒤로 미루는 방법이 있습니다."
  },
  {
    "question": "본식까지 한 달 남았다면 언제 광택을 내는 게 좋을까요?",
    "answer": "촬영 때 이미 연마했다면 지금 상태를 먼저 살펴보세요. 본식 전에 손볼 부분이 있을 때만 마지막 방문 가능일을 기준으로 작업 일정을 문의하세요."
  },
  {
    "question": "무광 웨딩밴드도 폴리싱하면 처음처럼 되나요?",
    "answer": "전체를 유광으로 다듬으면 기존의 무광 결이 바뀔 수 있습니다. 처음 구입했을 때 사진을 준비하고 무광 부분과 반짝이는 테두리를 나눠 보여 주세요."
  },
  {
    "question": "두 반지 중 한쪽만 먼저 맡겨도 될까요?",
    "answer": "각각 맡길 수 있는지 매장에 문의하세요. 두 반지의 색과 표면 결을 맞추고 싶다면 먼저 한 쌍을 함께 보여 주는 편이 좋습니다."
  },
  {
    "question": "반지를 찾는 날 매장에서 무엇을 확인하나요?",
    "answer": "두 반지를 나란히 두고 맡기기 전에 요청한 마감과 각인을 살펴보세요. 보석 점검도 요청했다면 확인 결과를 듣고 두 반지를 모두 챙겼는지 확인하세요."
  }
]
const quickAnswers = [
  "촬영 전에 반지를 찾으러 갈 수 있는 날을 먼저 정하세요. 매장에 맡길 때는 두 반지가 모두 그날까지 준비되는지 확인합니다.",
  "지문과 화장품 자국이 고민이라면 세척 후 표면을 보고 폴리싱 여부를 정해도 됩니다.",
  "촬영과 본식이 두 번 있다고 해서 연마도 두 번 할 필요는 없습니다. 본식 전에는 새로 생긴 흠집과 보석 상태를 살펴보세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "웨딩 촬영 며칠 전에 맡겨야 할까요?",
    "paragraphs": [
      "두 분 중 누가 반지를 찾으러 갈 수 있는지부터 달력에 표시하세요. 토요일 오전 촬영에 맞춰 금요일 아침에 출발하고, 목요일에는 두 분 모두 늦게 퇴근한다면 실제로 찾아갈 수 있는 마지막 날은 수요일입니다.",
      "이 경우 촬영 3일 전인 수요일 저녁까지 반지 두 개를 모두 받을 수 있는지 물어보세요. 여기서 3일은 촬영일과 수령일 사이의 간격입니다. 실제로 맡기는 날은 매장에서 반지 상태와 필요한 작업을 확인한 뒤 정합니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "달력에 표시할 날",
        "두 사람의 일정",
        "확인할 일"
      ],
      "rows": [
        [
          "토요일 오전",
          "웨딩 촬영",
          "반지 두 개를 모두 촬영에 사용"
        ],
        [
          "금요일 아침",
          "촬영지로 출발",
          "출발 전에 반지 챙기기"
        ],
        [
          "목요일 저녁",
          "두 사람 모두 야근",
          "매장 방문 어려움"
        ],
        [
          "수요일 저녁",
          "마지막 방문 가능일",
          "두 반지의 수령 가능 시각 확인"
        ]
      ]
    }
  },
  {
    "title": "촬영용 사진을 한 장 찍어 보면 무엇이 보일까요?",
    "paragraphs": [
      "창가에서 두 반지를 손에 낀 모습과 반지만 나란히 둔 모습을 찍어 보세요. 손을 잡은 사진에서는 가려진 안쪽 흠집도 각인을 크게 담는 사진에서는 보일 수 있습니다. 촬영할 구도에서 신경 쓰이는 부분을 표시해 두면 상담이 쉽습니다.",
      "지문이나 유분 때문에 뿌옇게 보인다면 먼저 세척으로 얼마나 달라지는지 확인하세요. 미국보석연구소(GIA)는 손에서 묻은 유분이 다이아몬드의 외관에 미치는 영향을 사진으로 보여 줍니다. 보석이 흐려 보일 때 금속까지 연마할 이유가 있는지 따로 살펴보세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "한 쌍인데 왜 수령일이 달라질까요?",
    "paragraphs": [
      "한쪽은 매끈한 18K 금반지에 지문만 남고, 다른 쪽은 무광 바탕에 유광 테두리가 있는 14K 반지에 찍힘이 생겼다고 가정해 보겠습니다. 첫 반지는 세척으로 충분할 수 있지만 두 번째 반지는 원래 결을 어디까지 살릴지 정해야 합니다.",
      "보석이 흔들리거나 옷에 걸리는 발이 있다면 착용을 멈추고 그 반지부터 점검받으세요. 두 반지의 작업이 다른 경우에는 각각의 완료 예정일을 물어보세요. 한 번에 찾으려면 늦게 끝나는 반지의 검수까지 마쳐야 합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "촬영 전에 한 번, 본식 전에 또 폴리싱할까요?",
    "paragraphs": [
      "촬영과 본식 사이가 한 달이어도 두 번 모두 연마할 필요는 없습니다. 티파니의 금·백금 관리 안내에 따르면 연마 과정에서 금속이 조금씩 깎입니다. 촬영 전에 이미 표면을 다듬었다면 본식 전에는 그 뒤에 생긴 변화부터 확인하세요.",
      "촬영 후 반지를 보관해 두었다면 꺼내서 두 반지의 표면과 보석을 살펴보세요. 매일 착용했다면 촬영 직전에 찍어 둔 사진과 같은 방향에서 비교해 보세요. 눈에 띄는 변화가 없다면 새로 연마하지 않고 세척만 할 수 있는지 문의하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "촬영이 코앞이라면 종로 귀족에 어떻게 문의하나요?",
    "paragraphs": [
      "촬영이 2일 남았더라도 실제로 방문할 수 있는 날은 오늘뿐일 수 있습니다. 반지 두 개가 함께 보이는 사진과 각각의 흠집을 찍은 사진을 보내고, 맡길 수 있는 시각과 반드시 돌려받아야 하는 시각을 함께 적어 주세요.",
      "“토요일 촬영이고 수요일 오후 6시까지 두 개를 찾아야 합니다. 넓은 반지는 무광 결을 유지하고 싶고, 얇은 반지는 보석 주변이 흐립니다. 둘 다 일정에 맞출 수 있을까요? 시간이 부족하면 촬영 전에는 어디까지 손볼 수 있을까요?”처럼 물어보시면 됩니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "종로 귀족은 반지 상태와 작업 범위를 확인한 뒤 완료일을 안내합니다. 당일 접수가 가능해도 당일 수령 여부는 따로 확인하세요.",
  "보석이 헐거워 보이면 직접 흔들어 확인하거나 세척하지 말고 따로 보관해 점검을 요청하세요."
]
const relatedLinks = [
  {
    "to": "/guide/jongno-ring-polishing-cost",
    "label": "종로 반지 광택 비용 확인법",
    "description": "세척과 폴리싱, 재마감 견적을 구분해 보세요."
  },
  {
    "to": "/guide/wedding-band-matte-gloss",
    "label": "결혼반지 무광과 유광 비교",
    "description": "반짝이는 테두리와 무광 바탕의 차이를 확인하세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 수리 상담",
    "description": "촬영 전 점검할 반지 사진과 희망 수령일을 준비하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '웨딩 촬영 전 웨딩밴드 폴리싱, 언제 맡길까?'
const gmArticleLead = '웨딩밴드 폴리싱은 촬영일이 정해지는 대로 상담하고, 두 반지를 함께 찾을 수 있는 마지막 날부터 거꾸로 일정을 잡으세요. 토요일 촬영을 위해 금요일에 출발한다면 반지를 언제까지 받아야 할까요? 두 분의 근무 일정에 따라 수요일이 마지막 기회일 수 있습니다.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '웨딩밴드 폴리싱'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '웨딩 촬영 전 반지 점검과 폴리싱 일정'
const gmHeroAlt = '아이보리색 천 위에 놓인 무광 금빛 웨딩밴드 한 쌍과 반지 점검용 확대경'
const gmHeroCaption = '무광 바탕과 유광 테두리가 만나는 웨딩밴드의 AI 생성 예시입니다. 실제 작업 전후 사진은 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = 'GIA와 티파니의 관리 자료를 참고했습니다. 표의 요일과 본문의 시각은 두 사람이 방문 일정을 정하는 예시이며 매장의 영업시간이나 확정 작업 기간을 뜻하지 않습니다.'
const gmSources = [
  {
    "label": "Tiffany & Co. — Gold & Platinum Care",
    "url": "https://www.tiffany.com/client-services/care-and-repair/gold-platinum-jewelry-care.html",
    "note": "금과 백금의 연마 과정에서 금속이 제거되므로 반복적인 폴리싱을 제한하도록 권합니다."
  },
  {
    "label": "GIA — How to Clean Your Diamond Jewelry",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-clean-your-diamond-jewelry/",
    "note": "다이아몬드 표면의 유분이 보이는 모습에 미치는 영향과 보석 세팅이 느슨할 때 주의할 점을 설명합니다."
  },
  {
    "label": "종로 귀족 — 귀금속 수리·AS 안내",
    "url": "https://noblessegold.com/repair",
    "note": "제품 상태와 작업 범위에 따라 수리 소요 시간이 다르며 당일 접수 시에도 상태 확인 후 완료일을 안내합니다."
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
