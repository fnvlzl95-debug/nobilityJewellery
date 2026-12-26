<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/graduation-ring-group-order-timeline'
const pageTitle = '졸업반지 제작 기간, 단체 주문은 언제까지? | 귀족'
const pageDescription = '졸업반지 제작 기간은 종로 귀족 기준 최소 4주입니다. 단체 사진 촬영 전 수령일에서 거꾸로 계산해 학과 공통 도안과 개인별 호수·각인 마감일을 정하는 법, 추가 신청 때 물어볼 내용을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/graduation-ring-group-order-timeline-hero.webp`
const publishedAt = '2026-12-21'
const updatedAt = ''
const faqItems = [
  {
    "question": "졸업반지 단체 주문도 4주면 받을 수 있나요?",
    "answer": "귀족에서 새로 제작하는 데 필요한 최소 기간이 4주입니다. 수량과 사양을 확인해야 실제 수령일을 안내할 수 있으므로 여러 개를 같은 날 받으려면 더 일찍 문의하세요."
  },
  {
    "question": "신청 인원이 확정되기 전에도 상담할 수 있나요?",
    "answer": "현재 신청 인원과 추가로 예상하는 인원을 구분해 알려주세요. 예를 들어 10개 확정, 최대 15개 예정이라고 적고 수량이 바뀔 때 일정과 견적이 달라지는지 물어보세요."
  },
  {
    "question": "학과 로고 대신 졸업 연도만 넣으면 더 빨리 나오나요?",
    "answer": "시안을 정하는 과정은 간단해질 수 있습니다. 다만 연도만 넣어도 반지 자체를 새로 제작한다면 귀족의 최소 4주 기준은 같습니다."
  },
  {
    "question": "호수가 늦게 나온 사람만 나중에 받을 수 있나요?",
    "answer": "먼저 확정된 주문과 나눠 제작할 수 있는지 확인해야 합니다. 늦게 신청하는 사람의 호수 확인 예정일과 희망 수령일을 함께 알려주세요."
  },
  {
    "question": "졸업사진 촬영까지 2주밖에 안 남았다면요?",
    "answer": "귀족의 새 주문제작에 필요한 기간보다 짧습니다. 졸업식이나 동문 모임처럼 다음에 함께 모일 날짜를 정하고 그때까지 수령할 수 있는지 확인하세요."
  }
]
const quickAnswers = [
  "2월 12일 촬영을 앞두고 2월 10일에 반지를 받으려면, 최소 제작 기간 28일을 뺀 날짜는 1월 13일입니다. 이 계산에는 시안 수정이나 배송에 쓸 여유가 없습니다.",
  "단체 신청을 마감할 때는 공통 도안과 개인별 주문 내용을 나눠 확인하세요. 졸업 연도와 학과 약자는 대표자가, 호수와 이니셜은 착용할 사람이 직접 확인하면 좋습니다.",
  "추가 신청자가 생기면 먼저 확정한 인원의 수령일을 유지할 수 있는지 물어보세요. 늦게 신청한 사람의 반지는 별도 일정으로 받을 수 있는지도 확인하세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "졸업식보다 사진 촬영이 빠르면 언제 주문할까요?",
    "paragraphs": [
      "2월 19일 졸업식에 앞서 2월 12일에 학과 단체 사진을 찍는다고 가정해 보겠습니다. 대표자가 수량과 각인을 확인하고 이틀에 걸쳐 반지를 나눠 주려면 2월 10일까지는 반지를 손에 받아야 합니다.",
      "이 일정에서 1월 13일에 신청을 마감하면 남은 4주를 온전히 제작에 써야 합니다. 그날부터 누락된 호수를 받고 시안을 고치기 시작하면 시간이 부족합니다. 먼저 매장에 예상 수량과 도안을 보내고, 실제로 제작을 시작할 수 있는 날을 확인한 뒤 학과 공지를 올리세요."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "일정 예시",
        "할 일",
        "대표자가 확인할 내용"
      ],
      "rows": [
        [
          "1월 13일 이전",
          "도안과 신청 명단 확인",
          "수량, 개인별 호수와 문구, 시안 수정 가능일"
        ],
        [
          "1월 13일",
          "수령 희망일의 4주 전",
          "이날까지 제작을 시작할 수 있는지"
        ],
        [
          "2월 10일",
          "대표자 수령",
          "개별 주문과 완성 반지 대조"
        ],
        [
          "2월 12일",
          "학과 단체 사진 촬영",
          "촬영 참여자 전원에게 전달했는지"
        ],
        [
          "2월 19일",
          "졸업식",
          "촬영에 불참한 사람의 수령 여부"
        ]
      ]
    }
  },
  {
    "title": "졸업 연도와 기수는 시안에서 어떻게 구분할까요?",
    "paragraphs": [
      "같은 졸업반지라도 누군가는 학번을, 누군가는 졸업 연도나 기수를 새기고 싶어 합니다. 예를 들어 앞면의 2027은 졸업 연도, 안쪽의 23은 입학 연도를 나타내는 학번이라면 숫자 옆에 그 의미를 적은 확인용 시안을 공유하세요.",
      "졸업반지 제작사 조스텐스는 학위와 졸업 연도를 옆면에 담거나 안쪽에 개인 문구를 새긴 구성을 소개합니다. 같은 학과라도 졸업 연도가 다른 사람이 섞여 있다면 연도를 모두 같은 면에 새길지, 안쪽에 개인별로 다르게 넣을지 시안 확정 전에 결정하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "단체 주문 마감 전에 어떤 답을 받아야 하나요?",
    "paragraphs": [
      "단체 대화방에서 디자인 투표를 끝냈어도 각자 받을 반지가 확정됐는지는 따로 확인해야 합니다. 예를 들어 “신청 07번 · 12호 · 안쪽 J.H. · 바깥쪽 2027 · 확인 완료”처럼 각자의 주문 내용을 한 줄로 보내 답을 받아 두세요.",
      "JH와 J.H.처럼 작은 차이도 실제로 새길 때는 다른 문구가 됩니다. 신청자가 내용을 바꾸면 이전 답변에 덧붙이지 말고 수정된 한 줄을 다시 보내세요. 대표자가 마지막으로 확인받은 명단에 날짜를 붙여 두면 제작 상담 때 어느 파일을 써야 할지 분명해집니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "마감 뒤 한 명이 더 신청하면 전부 늦어질까요?",
    "paragraphs": [
      "예를 들어 12명 중 10명은 호수와 문구가 확정됐고 2명은 답을 기다리고 있다면, 열 명의 반지부터 제작할 수 있는지 먼저 물어보세요. 전원이 한날에 받아야 할 때는 남은 두 명이 언제까지 답해야 하는지도 함께 확인하세요.",
      "제작을 시작한 뒤 새로 신청한 반지는 기존 주문에 추가할 수 있는지, 따로 주문해야 하는지에 따라 수령일이 달라질 수 있습니다. 추가분의 제작 가능일과 견적을 확인한 뒤 해당 신청자에게 촬영 전 수령 여부를 알려주세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 단체 제작 일정을 어떻게 문의할까요?",
    "paragraphs": [
      "“학과 졸업반지를 14K로 12개 정도 맞추고 싶습니다. 2월 12일에 단체 사진을 찍어 2월 10일까지 대표자가 방문 수령하려고 합니다. 앞면은 책 그림과 2027로 통일하고 안쪽에는 각자 이니셜을 넣을 예정입니다. 도안과 최종 명단은 각각 언제까지 보내면 될까요?”",
      "이렇게 예상 수량과 수령 희망일을 적고 원하는 반지 모양을 보여 주는 사진이나 그림을 첨부하세요. 배송을 원한다면 대표자 한 곳에서 받을지 여러 곳으로 나눠 받을지도 알려주고, 실제 도착까지 걸릴 시간을 확인하세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "표의 날짜는 가상 일정입니다. 수량과 디자인, 보석 준비, 휴무일, 수령 방식에 따라 일정이 달라질 수 있어 최소 4주만으로 특정 날짜의 수령을 보장할 수 없습니다.",
  "신청자들에게는 매장에서 확인받은 수령일을 안내하세요. 발송 예정일과 직접 받아 반지를 나눠 줄 수 있는 날은 다를 수 있습니다."
]
const relatedLinks = [
  {
    "to": "/guide/signet-ring-face-shape-selection-guide",
    "label": "시그넷 반지 윗면 모양 비교",
    "description": "학과 상징이나 졸업 연도를 넣을 면의 모양을 정할 때 참고하세요."
  },
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 호수 재는 법",
    "description": "신청자가 각자 호수를 확인할 때 공유하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "예상 수량과 공통 도안, 촬영 전 수령 희망일을 알려주세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '졸업반지 제작 기간, 단체 주문은 언제까지?'
const gmArticleLead = '종로 귀족의 졸업반지 제작 기간은 최소 4주입니다. 졸업사진을 찍을 때 모두 반지를 끼려면 대표자가 반지를 받을 날부터 정하세요. 그날보다 적어도 4주 전에는 제작을 시작할 수 있도록 인원 모집과 시안 확인을 미리 마치는 게 좋습니다.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '졸업반지 제작 기간'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '졸업반지 단체 제작과 촬영 전 수령 일정'
const gmHeroAlt = '둥근 윗면에 펼친 책과 2027을 새긴 금색 졸업반지 세 개가 나란히 놓인 모습'
const gmHeroCaption = '펼친 책과 졸업 연도를 공통 도안으로 정한 AI 생성 예시입니다. 실제 납품 사례는 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '최소 제작 기간은 귀족 주문제작 안내를 기준으로 했습니다. 졸업반지의 연도와 각인 위치는 조스텐스의 사례를, 디자인에 따른 일정 차이는 미국보석연구소(GIA)의 맞춤 반지 안내를 참고했습니다. 명단 확인 방식과 날짜표는 단체 주문을 돕기 위한 예시입니다.'
const gmSources = [
  {
    "label": "귀족 — 종로 주얼리 주문제작 안내",
    "url": "https://noblessegold.com/custom",
    "note": "귀족의 새 주문제작은 최소 4주가 걸리며 디자인과 사양을 확인한 뒤 수령일을 안내합니다."
  },
  {
    "label": "Jostens — College Class Rings",
    "url": "https://www.jostens.com/jewelry/class-jewelry/college/",
    "note": "대학 졸업반지 옆면에 학위나 졸업 연도를 담거나 안쪽에 개별 문구를 새기는 예시를 소개합니다."
  },
  {
    "label": "GIA — Custom Made Engagement Rings Guide For Everyone",
    "url": "https://4cs.gia.edu/en-us/blog/guys-guide-custom-engagement-rings/",
    "note": "맞춤 반지는 디자인의 복잡도에 따라 제작에 필요한 시간이 달라질 수 있습니다."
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
