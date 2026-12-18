<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/wedding-ring-gym-weight-training-care'
const pageTitle = '헬스장 결혼반지, 웨이트할 때 빼야 할까? | 귀족'
const pageDescription = '덤벨을 잡을 때 결혼반지를 빼야 하는 이유와 퇴근 후 헬스장에서 반지를 잃어버리지 않도록 보관하는 순서를 안내합니다. 운동 후 잔기스, 밴드 눌림, 보석 흔들림에 따른 점검 기준도 확인하세요.'
const ogImage = `${siteConfig.url}/Image/guide/wedding-ring-gym-weight-training-care-hero.webp`
const publishedAt = '2026-12-18'
const updatedAt = ''
const faqItems = [
  {
    "question": "헬스 장갑을 끼면 결혼반지를 그대로 껴도 되나요?",
    "answer": "장갑을 끼면 금속 손잡이와 직접 닿는 부분은 줄어도 반지를 누르는 힘까지 막기는 어렵습니다. 웨이트를 시작하기 전에 반지를 빼 두세요."
  },
  {
    "question": "가벼운 덤벨은 몇 kg까지 괜찮나요?",
    "answer": "반지 폭과 두께, 손잡이가 닿는 위치와 쥐는 방식이 달라 무게만으로 기준을 정하기 어렵습니다. 가벼운 덤벨도 반지를 빼고 드는 편이 좋습니다."
  },
  {
    "question": "운동하는 동안 반지를 빼서 물병 옆에 두면 어떨까요?",
    "answer": "기구를 바꿀 때 반지만 두고 이동하기 쉽습니다. 첫 세트 전에 케이스에 넣고 운동을 마칠 때까지 한곳에 보관하세요."
  },
  {
    "question": "운동 후 결혼반지에 잔기스가 생기면 바로 광택을 내야 하나요?",
    "answer": "잔기스만 보이고 형태에 변화가 없다면 서둘러 광택을 낼 필요는 없습니다. 특히 무광 밴드는 원래 표면 질감을 유지할 수 있는지 먼저 확인하세요."
  },
  {
    "question": "결혼반지의 보석은 얼마나 자주 점검하나요?",
    "answer": "주얼러스 뮤추얼은 결혼반지의 보석과 금속 발을 연 2회 점검받도록 권합니다. 기구에 부딪힌 뒤 보석이 흔들리거나 한쪽 발이 들렸다면 정기 점검일까지 기다리지 말고 착용을 멈춘 뒤 점검을 받으세요."
  }
]
const quickAnswers = [
  "집에서 운동하러 출발한다면 반지는 집에 보관하세요. 퇴근 후 바로 헬스장에 간다면 지퍼가 달린 반지 케이스를 운동 가방 안쪽에 미리 넣어 두세요.",
  "운동 장갑을 끼더라도 손잡이를 쥘 때 반지는 손가락과 손잡이 사이에 그대로 있습니다. 장갑을 끼기 전에 반지를 빼는 순서로 정해 두세요.",
  "이미 반지를 끼고 운동했다면 손바닥 쪽의 긁힌 자국과 반지 안쪽의 둥근 윤곽을 따로 살펴보세요. 모양이 달라졌거나 보석이 흔들리면 다시 끼기 전에 점검을 받으세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "보석 없는 금반지도 웨이트할 때 빼야 하나요?",
    "paragraphs": [
      "민자 반지는 손등 쪽 장식이 걸릴 일이 적어 그대로 끼고 운동하기 쉽습니다. 하지만 덤벨을 꽉 쥘 때 손잡이에 닿는 곳은 주로 손바닥 쪽 밴드입니다. 손등에서 보이는 면이 멀쩡해도 반대쪽에 눌린 자국이 남을 수 있습니다.",
      "14K와 18K 중 어떤 금반지인지에 관계없이 기구를 잡기 전에 빼 두는 편이 좋습니다. 주얼리 전문 보험사 주얼러스 뮤추얼은 운동 기구를 쥐거나 단단한 표면에 반지를 부딪치면 밴드가 휘거나 보석 고정이 느슨해질 수 있다고 설명합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "퇴근하고 바로 헬스장에 갈 때는 어디에 둘까요?",
    "paragraphs": [
      "반지를 뺀 뒤 둘 곳을 찾다 보면 벤치나 세면대 위에 잠시 올려놓게 됩니다. 먼저 탈의실에서 케이스를 열고, 손가락에서 뺀 반지를 바로 케이스로 옮기세요. 웨딩밴드와 가드링을 겹쳐 낀 날에는 두 칸이 있는 케이스가 편리합니다.",
      "지퍼를 닫은 케이스는 가방 안쪽의 정해 둔 주머니에 넣고 가방을 개인 사물함에 넣고 잠그세요. 운동복 주머니나 수건 속에 넣어 두면 옷을 갈아입거나 수건을 반납할 때 반지까지 함께 옮겨 갈 수 있습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "확인할 때",
        "할 일",
        "놓치기 쉬운 부분"
      ],
      "rows": [
        [
          "운동복으로 갈아입기 전",
          "케이스를 먼저 열고 반지 넣기",
          "겹쳐 낀 반지가 모두 들어갔는지 확인"
        ],
        [
          "운동을 시작하기 전",
          "케이스 지퍼와 사물함 잠금 확인",
          "가방 바깥의 열린 주머니 피하기"
        ],
        [
          "샤워를 마친 뒤",
          "손을 말리고 탈의실에서 케이스 열기",
          "세면대 가장자리에 올려놓지 않기"
        ],
        [
          "사물함을 비울 때",
          "반지와 케이스 위치 확인",
          "빌린 수건과 운동복 주머니도 확인"
        ]
      ]
    }
  },
  {
    "title": "덤벨을 들고 난 뒤 반지에 선이 생겼다면요?",
    "paragraphs": [
      "반지를 뺀 상태에서 손바닥 쪽 표면과 안쪽 원을 차례로 보세요. 빛을 비스듬히 비췄을 때 가는 선이 보인다면 흠집이 난 부분을 찍어 두세요. 무광 반지라면 주변과 달리 그 부분만 반짝이는지도 살펴보세요.",
      "이번에는 반지 구멍이 정면으로 보이게 놓고 안쪽 윤곽을 확인하세요. 한쪽이 평평해졌거나 전체가 타원처럼 보인다면 광택 작업을 맡기기 전에 형태 점검을 요청하세요. 비스듬한 사진에서는 둥근 반지도 타원으로 보이므로 카메라 각도를 맞추는 게 중요합니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "다이아몬드가 있는 웨딩밴드는 어디를 볼까요?",
    "paragraphs": [
      "미국보석연구소(GIA)는 보석을 잡아 주는 작은 금속 부분을 프롱이라고 설명합니다. 흔히 ‘발’이라고 부르는 부분입니다. 기구에 부딪힌 뒤에는 옆에서 보았을 때 유독 한쪽 발만 들떠 보이거나 보석이 기울어 보이는지 확인하세요.",
      "평소에는 괜찮던 반지가 운동 뒤 수건에 자꾸 걸리거나 작은 보석이 움직이는 느낌이 들면 착용을 멈추세요. 걸리는 곳을 찾으려고 다시 수건에 문지르거나 손톱으로 보석을 밀어 볼 필요는 없습니다. 반지를 따로 보관하고 고정 상태를 확인받으세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 점검을 문의할 때 어떤 사진이 좋을까요?",
    "paragraphs": [
      "사진은 3장이면 서로 다른 부분을 보여주기 좋습니다. 반지 안쪽 원이 정면으로 보이는 사진, 손잡이가 닿은 밴드 아래쪽 사진, 보석과 금속 발의 높이가 보이는 옆면 사진입니다. 민자 반지는 마지막 사진에 눌린 부분의 옆선을 담아 주세요.",
      "예를 들어 “덤벨을 들고 나서 18K 무광 결혼반지 아래쪽에 반짝이는 선이 생겼습니다. 안쪽도 조금 납작해 보이는데 표면 마감과 모양을 함께 봐 주실 수 있나요?”처럼 문의해 주세요. 운동 전 사진이 있으면 원래 모양과 비교하는 데 도움이 됩니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "반지를 둥근 막대에 끼워 힘으로 펴거나 공구로 누르지 마세요. 보석이 있는 반지는 주변 세팅도 함께 살펴야 합니다.",
  "사진으로는 가는 균열이나 보석 고정 상태를 모두 확인하기 어렵습니다. 실제 작업 범위와 비용은 실물 점검 후 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/jongno-ring-polishing-cost",
    "label": "반지 잔기스와 광택 비용",
    "description": "유광과 무광 반지의 마감 작업이 어떻게 다른지 확인하세요."
  },
  {
    "to": "/guide/thin-gold-ring-shank-repair",
    "label": "손바닥 쪽 금반지 두께 확인하기",
    "description": "밴드가 얇아져 자주 휘는 경우에 참고하세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 반지 수리 상담",
    "description": "운동 후 달라진 부분을 사진으로 보내 점검 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '헬스장 결혼반지, 웨이트할 때 빼야 할까?'
const gmArticleLead = '헬스장에서 덤벨이나 바벨을 잡기 전에는 결혼반지를 빼 두세요. 손잡이와 손가락 사이에 반지가 눌리면 금속에 흠집이 나거나 밴드 모양이 변할 수 있습니다. 보석이 없는 민자 웨딩밴드도 마찬가지입니다.'
const gmArticleCategory = '관리'
const gmArticleKeyword = '헬스장 결혼반지'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '운동 후 결혼반지 변형과 보석 고정 상태 점검'
const gmHeroAlt = '덤벨 옆 수건 위에 놓인 지퍼형 반지 케이스와 그 안의 둥근 금색 웨딩밴드'
const gmHeroCaption = '웨이트를 시작하기 전에 결혼반지를 따로 보관하는 모습을 담은 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '운동 기구로 인한 반지 손상과 보관 방법, 정기 점검 주기는 주얼러스 뮤추얼의 결혼반지 관리 안내를, 보석을 잡는 금속 발의 역할은 GIA 자료를 참고했습니다. 탈의실에서의 보관 순서와 사진 예시는 상담을 돕기 위한 제안입니다.'
const gmSources = [
  {
    "label": "Jewelers Mutual — When Not to Wear Your Wedding Ring",
    "url": "https://www.jewelersmutual.com/resources/individuals/ring/when-not-to-wear-your-wedding-ring",
    "note": "운동 기구를 쥘 때 생길 수 있는 반지 변형과 흠집, 보석 고정 문제 및 운동 중 분실을 줄이는 보관 방법을 설명합니다."
  },
  {
    "label": "GIA — How to Protect Your Diamond Engagement Ring",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-protect-your-diamond-engagement-ring/",
    "note": "다이아몬드를 잡는 금속 발의 형태와 보석을 고정하는 역할을 설명합니다."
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
