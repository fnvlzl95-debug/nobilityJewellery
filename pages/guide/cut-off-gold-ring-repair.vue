<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/cut-off-gold-ring-repair'
const pageTitle = '절단한 금반지 수리, 다시 붙일 수 있을까? | 귀족'
const pageDescription = '절단한 금반지를 다시 붙일 수 있는지 판단할 때는 잘린 단면, 남은 조각, 휘어진 범위를 봅니다. 결혼반지 각인을 살리고 크기도 바꾸려면 어떤 사진과 정보를 준비할지 안내합니다.'
const ogImage = `${siteConfig.url}/Image/guide/cut-off-gold-ring-repair-hero.webp`
const publishedAt = '2026-12-22'
const updatedAt = ''
const faqItems = [
  {
    "question": "절단한 금반지를 당일에 다시 붙일 수 있나요?",
    "answer": "절단한 곳의 수만으로 당일 수령을 확정하기는 어렵습니다. 모양 복원과 접합 외에 금속 추가, 보석 고정, 재각인이 필요한지 확인한 뒤 일정을 문의하세요."
  },
  {
    "question": "잘라낸 금 조각이 없어도 수리 상담을 받을 수 있나요?",
    "answer": "네. 남은 반지의 전체 모습과 두 단면을 보여주세요. 빠진 부분을 보완할 수 있는지와 원하는 호수까지 늘릴 수 있는지를 함께 확인합니다."
  },
  {
    "question": "이미 벌어져 있으니 큰 호수로 수리하기가 더 쉬운가요?",
    "answer": "벌어진 틈은 반지가 휘어진 결과일 수 있습니다. 완성할 호수에 맞춰 모양을 바로잡았을 때 부족한 금속과 밴드 두께를 확인해야 합니다."
  },
  {
    "question": "절단한 자리를 붙이면 수리 흔적이 없어지나요?",
    "answer": "접합 부위를 다듬어도 원래 금속의 색상이나 무광 질감, 반복 무늬에 따라 경계가 보일 수 있습니다. 남기고 싶은 질감과 무늬를 먼저 알려주세요."
  },
  {
    "question": "보석이 빠지지 않았다면 그대로 수리해도 될까요?",
    "answer": "보석이 제자리에 있어도 주변 금속이 휘었을 수 있습니다. 보석을 눌러 시험하지 말고 절단 부위와 보석의 거리가 보이는 사진을 함께 보내세요."
  }
]
const quickAnswers = [
  "벌어진 틈의 폭만으로 금이 얼마나 없어졌는지 알 수는 없습니다. 한 곳을 자르고 양끝을 벌린 경우와 중간 조각이 빠진 경우를 구분해 주세요.",
  "잘라낸 조각이나 빠진 보석이 있다면 각각 작은 봉투에 담아 두세요. 사진을 찍으려고 금속을 손으로 구부리거나 잘린 면을 맞붙이지 마세요.",
  "결혼반지 안쪽에 기념일이나 이니셜이 있다면 잘린 곳과 글자가 한 화면에 나오게 찍으세요. 원래 글자를 보존할 수 있는지, 일부를 다시 새겨야 하는지 상담할 때 유용합니다."
]
const sections: Array<{
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: { headers: string[]; rows: string[][] } | null
  image?: { src: string; alt: string; caption: string; width?: number; height?: number }
}> = [
  {
    "title": "잘린 반지의 틈만큼 금을 채워야 하나요?",
    "paragraphs": [
      "예를 들어 절단한 반지 양 끝이 4mm 떨어져 있어도 금이 4mm만큼 사라졌다는 뜻은 아닙니다. 반지를 꺼내면서 양쪽이 바깥으로 벌어졌다면, 원래의 둥근 모양으로 돌아갔을 때 두 끝 사이의 거리는 달라집니다.",
      "먼저 한 곳을 자른 뒤 벌렸는지, 두 곳을 잘라 짧은 조각을 떼어냈는지 떠올려 보세요. 정확히 기억나지 않아도 괜찮습니다. 현재 남아 있는 조각을 모두 나란히 놓고 찍으면 어디부터 살펴봐야 할지 설명하기 쉽습니다."
    ],
    "bullets": [],
    "table": {
      "headers": [
        "지금 보이는 상태",
        "먼저 확인할 부분",
        "상담할 작업"
      ],
      "rows": [
        [
          "한 곳이 잘리고 양 끝이 벌어짐",
          "단면 주변의 찌그러짐과 두께",
          "모양을 바로잡은 뒤 접합할 수 있는지"
        ],
        [
          "두 곳이 잘리고 작은 조각도 남음",
          "조각의 길이와 눌린 정도",
          "기존 조각을 살릴 수 있는지"
        ],
        [
          "잘라낸 조각을 찾지 못함",
          "남은 금속과 원하는 완성 호수",
          "금속을 얼마나 추가해야 하는지"
        ],
        [
          "잘린 곳 근처에 보석이 있음",
          "보석을 잡는 금속의 변형과 빈자리",
          "접합 외에 보석 고정 작업이 필요한지"
        ]
      ]
    }
  },
  {
    "title": "원래 조각이 있어도 밴드를 바꾸는 경우가 있나요?",
    "paragraphs": [
      "반지에서 손가락을 감싸는 부분을 밴드라고 합니다. 잘린 끝만 좁게 손상된 경우와 손바닥 쪽 밴드가 넓게 눌리고 얇아진 경우에는 다시 쓸 수 있는 금속의 범위가 다릅니다. 조각이 모두 있어도 끝과 끝을 잇는 작업만으로 충분한지 살펴야 합니다.",
      "미국 수리업체 마이주얼리리페어가 공개한 결혼반지 사례에서는 절단 과정에서 손상된 밴드 일부를 교체하고 크기를 맞춘 뒤 안쪽 문구도 다시 새겼습니다. 오래 간직한 반지라면 상담할 때 기존 금속을 최대한 남기고 싶은 부분을 먼저 알려주세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "원래 호수로 붙일까요, 크기도 바꿀까요?",
    "paragraphs": [
      "평소에도 꽉 끼던 12호 반지라면 “원래 12호였습니다”와 “수리 후에도 12호를 원합니다”는 다른 요청입니다. 예전 호수는 참고용으로 적고, 앞으로 어느 손의 어느 손가락에 착용할지 따로 알려주세요.",
      "원하는 호수를 모르면 미정으로 두고 매장에서 반지 호수 측정기로 확인하는 편이 좋습니다. 미국보석연구소(GIA)는 보석이 둘레 전체에 이어진 이터니티 반지의 크기 조절이 어려울 수 있다고 설명합니다. 이런 반지는 절단 부위뿐 아니라 전체 보석 배열도 보여주세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "결혼반지 안쪽의 날짜와 각인은 남길 수 있나요?",
    "paragraphs": [
      "잘린 선이 숫자 사이를 지나는지, 글자 자체가 잘렸는지 확인하세요. 겉면 무늬가 안쪽 각인과 같은 위치에 있다면 앞뒤 사진을 함께 준비합니다. 손상된 구간을 다듬거나 바꿀 때 어떤 부분을 보존할 수 있을지 살피는 데 도움이 됩니다.",
      "글자가 사라졌다면 절단 전 사진이나 함께 맞춘 배우자의 반지를 참고할 수 있습니다. 두 반지에 각자 다른 이름을 새겼을 수도 있으니 복원할 문구는 대소문자와 날짜 구분 기호까지 직접 적어 주세요."
    ],
    "bullets": [],
    "table": null
  },
  {
    "title": "종로 귀족에 어떤 사진을 보내면 될까요?",
    "paragraphs": [
      "반지와 조각을 위에서 찍은 전체 사진, 양쪽 단면의 두께가 보이는 옆면 사진, 안쪽 각인 사진을 준비하세요. 14K나 18K 표시가 보인다면 함께 찍고, 보석이 빠진 자리가 있다면 해당 부분도 가까이 찍어 주세요.",
      "예를 들어 “18K 결혼반지를 두 곳 잘랐고 작은 조각도 갖고 있습니다. 예전에는 12호였는데 이번에 다시 재고 싶습니다. 안쪽 날짜를 살릴 수 있을까요? 조각을 다시 쓰는 경우와 밴드를 교체하는 경우의 비용과 기간도 궁금합니다.”라고 문의해 보세요."
    ],
    "bullets": [],
    "table": null
  }
]
const cautions = [
  "이미 손가락에서 분리한 반지의 수리를 다룬 안내입니다. 절단면을 줄로 갈거나 접착제로 붙이면 원래 상태를 확인하기 어려워집니다.",
  "접합 자국이나 각인이 얼마나 남을지는 재질과 손상 위치에 따라 달라집니다. 최종 수리 가능 여부와 비용, 수령일은 실물 점검 후 안내합니다."
]
const relatedLinks = [
  {
    "to": "/guide/thin-gold-ring-shank-repair",
    "label": "얇아진 금반지의 밴드 보강",
    "description": "손바닥 쪽이 얇거나 넓게 눌린 경우에 참고하세요."
  },
  {
    "to": "/guide/ring-resizing-repair-time",
    "label": "반지 호수 조절에 걸리는 시간",
    "description": "사이즈 변경과 추가 수리가 필요할 때 일정을 확인하세요."
  },
  {
    "to": "/repair",
    "label": "종로 귀족 반지 수리 상담",
    "description": "잘린 반지와 남은 조각 사진으로 수리 범위를 문의하세요."
  }
]
const articleImages = [ogImage, ...sections.flatMap(({ image }) => image?.src ? [`${siteConfig.url}${image.src}`] : [])]

// guide-manager:data:start
const gmArticleTitle = '절단한 금반지 수리, 다시 붙일 수 있을까?'
const gmArticleLead = '한 곳을 잘라 빼낸 금반지는 잘린 양쪽 끝이 온전하고 주변 금속이 충분히 남아 있으면 모양을 바로잡아 다시 붙일 수 있습니다. 끝이 심하게 눌렸거나 일부가 사라졌다면 금속을 덧대거나 손상된 구간을 교체해야 할 수 있습니다. 작은 조각도 버리지 말고 반지와 함께 보관하세요.'
const gmArticleCategory = '수리'
const gmArticleKeyword = '절단한 금반지 수리'
const gmInquiryType = 'repair' as const
const gmInquiryTopic = '절단한 금반지 복원과 호수 조절 상담'
const gmHeroAlt = '회색 작업대 위에 잘린 양 끝이 벌어진 금색 반지와 보석용 확대경이 놓인 모습'
const gmHeroCaption = '한 곳이 잘려 양쪽 단면이 드러난 금반지를 표현한 AI 생성 예시입니다. 실제 수리 사례는 아닙니다.'
const gmHeroWidth = 1672
const gmHeroHeight = 941
const gmReviewedBy = '귀족 주얼리 상담팀'
const gmSourceNote = '절단 후 조각 보관과 손상별 점검은 실바 주얼러스의 안내를, 밴드 부분 교체와 재각인은 마이주얼리리페어의 공개 사례를 참고했습니다. 호수 측정과 디자인에 따른 제약은 GIA 자료를 참고했으며, 치수와 문의 문구는 설명을 위한 예시입니다.'
const gmSources = [
  {
    "label": "Silva Jewelers — My ring was cut off my finger",
    "url": "https://silvajewelerscorp.com/blogs/news/my-ring-was-cut-off-my-finger-can-it-be-repaired-in-nyc",
    "note": "남은 조각과 빠진 보석을 보관하고 금속의 변형과 주변 세팅을 살펴 접합 가능 여부를 판단합니다."
  },
  {
    "label": "My Jewelry Repair — Before & After #70",
    "url": "https://myjewelryrepair.com/2018/02/before-after-70/",
    "note": "손상된 밴드 일부를 교체하고 호수를 조절한 뒤 안쪽 각인을 다시 새긴 수리 사례입니다."
  },
  {
    "label": "GIA — How to Determine Ring Size",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size-tips-and-ring-size-chart/",
    "note": "호수 측정기 사용법과 둘레 전체에 보석이 있는 디자인의 사이즈 조절 제약을 설명합니다."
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
