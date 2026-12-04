<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-grading-time-before-ring-setting'
const pageTitle = '다이아몬드 감정 기간과 반지 수령일 잡는 법 | 귀족'
const pageDescription = '다이아몬드 감정 기간과 반지 주문제작 기간을 어떻게 맞출까요? GIA 감정서가 있는 나석, 새 감정이 필요한 나석, 이미 반지에 물린 보석으로 나눠 종로 상담 전에 확인할 날짜를 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-grading-time-before-ring-setting-hero.webp`
const publishedAt = '2026-12-05'
const updatedAt = ''
const faqItems = [
  {
    "question": "다이아몬드 감정은 보통 며칠 걸리나요?",
    "answer": "GIA는 접수일·검사소·보석 조건별로 반환 예정일을 안내합니다. 의뢰할 때 검사기관의 예상일과 실물을 다시 받을 날을 각각 확인하세요."
  },
  {
    "question": "감정서가 이미 있어도 반지 제작 전에 다시 받아야 하나요?",
    "answer": "먼저 보고서 번호와 실물을 대조하고 새로 확인하고 싶은 내용이 있는지 살펴보세요. 기존 보고서를 활용할 수 있다면 새 감정에 드는 대기 시간을 따로 잡을 필요가 없습니다."
  },
  {
    "question": "반지에 물린 다이아몬드를 직접 빼야 하나요?",
    "answer": "분리는 전문가에게 맡기세요. 새 등급 보고서에 나석이 필요한지 확인하고, 반지 틀과 보석 상태를 살핀 뒤 작업 가능 여부를 판단하는 순서입니다."
  },
  {
    "question": "감정 기간이 귀족의 주문제작 최소 3주에 포함되나요?",
    "answer": "최소 3주는 새 반지의 제작 기간입니다. 외부 감정이 필요하면 보석이 돌아오는 날과 그전에 진행할 수 있는 준비를 확인한 뒤 전체 수령 일정을 안내합니다."
  },
  {
    "question": "예식보다 촬영이 먼저라면 어떤 날짜로 문의하나요?",
    "answer": "실제로 반지를 처음 착용할 촬영일과 그전에 손에 받고 싶은 날짜를 적어 주세요. 실물 도착, 세팅, 검수, 방문 또는 배송 순서로 가능 일정을 확인할 수 있습니다."
  }
]
const quickAnswers = [
  "보고서가 있고 보석도 손에 있다면 발급기관과 보고서 번호를 먼저 확인하세요. 새 감정을 원하는지에 따라 제작 전에 기다릴 단계가 달라집니다.",
  "GIA 반환 예정일은 검사가 끝나 보석을 돌려보낼 준비가 되는 시점입니다. 제작처까지의 운송과 반지 세팅, 검수에 드는 시간까지 포함한 날짜는 따로 확인하세요.",
  "이미 반지에 물려 있는 천연 다이아몬드로 GIA 등급 보고서를 새로 받으려면 나석 상태가 필요합니다. 분리 가능 여부와 보석을 돌려받은 뒤의 재세팅 일정을 먼저 물어보세요."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "가지고 있는 다이아몬드는 어느 상태인가요?",
    "paragraphs": [
      "같은 0.5캐럿 다이아몬드여도 보고서와 실물이 모두 있는 경우와 검사기관에 돌을 보내야 하는 경우의 출발점은 다릅니다. 나석은 반지나 펜던트에 고정하지 않은 보석입니다. 상담할 때는 캐럿 중량 옆에 지금 보석이 어디에 있는지도 적어 주세요.",
      "보고서 사진만 받고 실물은 판매처가 보관 중이라면, 그 돌을 확보했는지와 제작처에 전달할 수 있는 날부터 물으세요. 감정서가 있다는 사실만으로 세팅을 시작할 날짜까지 정해지지는 않습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "현재 상태",
        "먼저 확인할 내용",
        "일정표에 적을 날짜"
      ],
      "rows": [
        [
          "보고서와 나석 모두 보유",
          "기존 보고서를 사용할지, 새 감정을 원할지",
          "제작처가 실물을 확인할 날"
        ],
        [
          "보고서 없는 나석",
          "원하는 보고서 종류와 접수처",
          "실제 접수일과 보석 반환 예정일"
        ],
        [
          "기존 반지에 세팅된 보석",
          "분리 가능 여부와 기존 반지 보존 희망 여부",
          "분리·접수가 가능한 날과 재세팅일"
        ]
      ]
    }
  },
  {
    "title": "GIA 반환 예정일을 어디까지 일정에 반영할까요?",
    "paragraphs": [
      "GIA의 Return Dates에서 보석 종류와 캐럿 중량, 접수일, 검사소를 선택하면 해당 조건의 예상 반환일을 볼 수 있습니다. 이 날짜는 검사소에서 반송을 준비할 수 있는 날입니다. 국내 접수처에 맡긴다면 접수처에 건넨 날과 실제 검사소에 접수된 날을 구분해 적으세요.",
      "예상 날짜는 매일 갱신되며, 결과를 받은 뒤 추가 서비스를 신청하면 늦어질 수 있습니다. 날짜를 전달받았을 때는 “이날이 검사 완료 예정일인가요, 보석이 제작처에 도착하는 날인가요?”라고 물으면 다음 작업을 언제 잡을지 판단하기 쉽습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "부모님 반지의 다이아몬드도 그대로 감정받을 수 있나요?",
    "paragraphs": [
      "GIA의 천연 D~Z 컬러 다이아몬드용 Diamond Grading Report는 0.15캐럿 이상인 나석이 대상입니다. 물려받은 반지를 이 서비스로 감정하려면 먼저 보석을 분리할 수 있는지 전문가에게 확인하세요. 반지 전체 사진과 보석을 잡고 있는 발이 보이는 옆면 사진이 상담에 도움이 됩니다.",
      "원래 반지 틀을 보관할지, 보석을 꺼내 새 반지에 넣을지도 미리 정해 두세요. 가족 반지를 그대로 보존하는 것이 우선이라면, 분리 작업을 맡기기 전에 기존 서류에서 확인할 수 있는 정보와 새 감정으로 알고 싶은 내용을 먼저 짚어보는 편이 좋습니다."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "감정을 기다리는 동안 반지 제작은 어디까지 준비할까요?",
    "paragraphs": [
      "나석이 돌아오기 전에도 평소 끼는 반지 호수, 원하는 금 색상, 반지 옆모습, 보석을 받치는 발의 모양은 상담할 수 있습니다. 반면 세팅 자리를 확정할 때는 실제 보석의 가로·세로·깊이와 형태를 살펴야 합니다. 같은 캐럿은 무게가 같다는 뜻이라 세팅 치수까지 같다고 볼 수 없습니다.",
      "예를 들어 촬영까지 4주가 남아 있고 나석은 아직 검사 중이라면, 귀족의 최소 제작 기간인 3주를 빼고 나머지 한 주를 감정에 쓸 수 있다고 계산하기 어렵습니다. 실물 도착 전에 가능한 준비와 도착 후에 시작할 작업을 나눠 본 뒤, 촬영 전에 수령할 수 있는지 확인하세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 주문제작 상담에서 어떤 날짜를 알려주면 될까요?",
    "paragraphs": [
      "“어머니께 받은 다이아몬드로 반지를 만들고 싶습니다. 보석은 아직 원래 반지에 있고 감정서가 없습니다. 촬영 전에 직접 찾아가려면 감정 접수 전에 어떤 사진과 치수가 필요할까요?”처럼 현재 상태와 처음 착용할 날을 함께 알려주세요.",
      "이미 감정을 접수했다면 검사기관 이름, 안내받은 반환 예정일, 실물을 받을 곳을 적어 주세요. 새 감정의 접수 가능 여부와 소요 기간은 해당 접수처에서, 반지 디자인과 제작 가능 일정은 귀족에서 확인하면 됩니다. 방문 수령과 배송 중 원하는 방법도 함께 알려주시면 날짜를 맞춰보기가 수월합니다."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "감정서 조회 화면은 발급 기록을 확인하는 자료입니다. 가지고 있는 보석과 보고서가 일치하는지 판단하려면 실물 대조가 필요할 수 있습니다.",
  "GIA의 보고서 대상과 반환 일정은 해당 기관의 기준입니다. 다른 감정기관에 의뢰하거나 다른 종류의 보고서를 원한다면 그 접수처의 대상과 일정을 확인하세요."
]
const relatedLinks = [
  {
    "to": "/guide/gemstone-grading-vs-identification-report",
    "label": "감정서와 감별서 구분하기",
    "description": "가지고 있는 보고서에 어떤 정보가 담겨 있는지 살펴보세요."
  },
  {
    "to": "/guide/wedding-ring-production-time",
    "label": "촬영 전 결혼반지 제작 일정",
    "description": "디자인 확정부터 세팅과 검수까지 제작 순서를 확인하세요."
  },
  {
    "to": "/custom",
    "label": "종로 귀족 주문제작 안내",
    "description": "나석의 현재 상태와 희망 수령일로 새 반지 제작을 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '다이아몬드 감정 기간과 반지 수령일 잡는 법'
const gmArticleLead = '다이아몬드 감정 기간을 반지 제작 일정에 넣을 때는 검사소의 반환 예정일, 제작처에 보석이 도착할 날, 완성된 반지를 받을 날을 차례로 적으세요. GIA는 접수일과 검사소별로 예상 반환일을 안내합니다. 귀족의 새 반지 주문제작은 최소 3주이므로, 원하는 착용일이 있다면 실물이 돌아오기 전에 준비할 작업도 함께 확인하세요.'
const gmArticleCategory = '기간'
const gmArticleKeyword = '다이아몬드 감정 기간'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '다이아몬드 감정 후 반지 제작 일정'
const gmHeroAlt = '흰 종이 위에 놓인 라운드 다이아몬드와 그 뒤의 빈 금빛 반지 틀'
const gmHeroCaption = '세팅 전 다이아몬드와 빈 반지 틀을 보여주는 AI 생성 예시입니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '감정 대상은 GIA의 Natural Diamond Reports 안내, 검사 일정은 GIA의 Return Dates를 기준으로 정리했습니다. 국내 접수 절차는 다이아몬드 감정 인증센터(DCC), 새 반지 제작 기간은 귀족 공식 주문제작 안내를 참고했습니다. 촬영까지 남은 기간은 설명을 위한 예시입니다.'
const gmSources = [
  {
    "label": "GIA · 검사소별 반환 예정일",
    "url": "https://www.gia.edu/gem-lab-return-dates",
    "note": "접수일과 검사소, 보석 조건에 따른 반환 예정일이 매일 갱신되며 추가 서비스로 기간이 늘어날 수 있습니다."
  },
  {
    "label": "GIA · 천연 다이아몬드 등급 보고서",
    "url": "https://www.gia.edu/gem-lab-service/diamond-grading",
    "note": "천연 D~Z 컬러 다이아몬드의 해당 보고서는 0.15캐럿 이상 나석을 대상으로 합니다."
  },
  {
    "label": "DCC · 국내 GIA 감정 접수 안내",
    "url": "https://www.diamond.re.kr/sub4_1.php",
    "note": "국내에서 GIA 감정을 접수하는 경로와 서비스 종류를 확인했습니다."
  },
  {
    "label": "귀족 · 반지 주문제작 절차",
    "url": "https://noblessegold.com/custom",
    "note": "귀족은 새 주문제작 기간을 최소 3주로 안내하며, 사양 확인 후 수령 일정을 정합니다."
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
        reviewedBy: { '@type': 'Organization', '@id': siteConfig.url + '/#organization', name: gmReviewedBy, url: siteConfig.url },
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
