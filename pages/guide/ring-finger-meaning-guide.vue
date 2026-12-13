<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/ring-finger-meaning-guide'
const pageTitle = '반지 끼는 손가락 의미: 왼손·오른손별 위치와 선택 기준 | 귀족'
const pageDescription = '반지 위치 의미는 고정된 규칙이 아닙니다. 왼손 약지의 결혼·커플링 관습, 오른손 약지와 엄지·검지·중지·새끼손가락의 인상, 손가락별 호수 선택 기준을 정리합니다.'
const ogImage = `${siteConfig.url}/Image/guide/ring-finger-meaning-hero.webp`
const publishedAt = '2026-07-16'

const faqItems = [
  {
    "question": "결혼반지는 꼭 왼손 약지에 껴야 하나요?",
    "answer": "왼손 약지에 약혼반지나 결혼반지를 착용하는 방식은 널리 알려진 전통이지만 반드시 지켜야 하는 규칙은 아닙니다. 문화적 배경, 직업, 손 사용 습관과 개인 취향에 따라 오른손이나 다른 손가락을 선택할 수 있습니다."
  },
  {
    "question": "오른손 약지에 낀 반지는 어떤 의미인가요?",
    "answer": "하나로 정해진 의미는 없습니다. 패션이나 개인적인 기념, 커플링처럼 여러 이유로 착용할 수 있으며, 반지의 손과 착용 방식은 문화와 개인 선택에 따라 달라질 수 있습니다. 반지 위치만 보고 관계 상태를 단정하지 않는 편이 정확합니다."
  },
  {
    "question": "검지와 중지 중 어디에 반지를 끼는 게 편한가요?",
    "answer": "검지는 손을 움직일 때 눈에 잘 띄고 옆 반지와의 간섭을 비교하기 좋지만 물건을 잡을 때 닿을 수 있습니다. 중지는 손의 중심이라 균형감을 보기 좋지만 양옆 손가락의 반지와 간섭할 수 있어, 실제 디자인을 끼우고 생활 동작을 해보며 비교하는 편이 좋습니다."
  },
  {
    "question": "커플링은 두 사람이 같은 손가락에 껴야 하나요?",
    "answer": "같은 위치에 착용하면 상징을 맞추기 쉽지만 필수는 아닙니다. 각자 자주 쓰는 손, 직업 환경, 손가락 굵기와 편한 위치를 고려해 다른 손이나 손가락을 선택할 수 있습니다."
  },
  {
    "question": "손가락이 바뀌어도 같은 반지 호수를 사용할 수 있나요?",
    "answer": "대부분 그대로 맞지 않을 수 있습니다. 같은 사람도 손과 손가락마다 둘레와 마디 굵기가 다르고 시간대에 따라 붓기도 달라집니다. 착용할 위치를 먼저 정한 뒤 해당 손가락을 직접 측정하세요."
  }
]

const quickAnswers = [
  "반지 끼는 손가락 의미는 문화와 개인 해석에 따라 달라지며, 어느 위치가 반드시 맞다는 규칙은 없습니다.",
  "왼손 약지는 결혼반지나 커플링 위치로 널리 알려져 있지만, 오른손 약지나 다른 손가락을 선택할 수 있습니다.",
  "반지 위치는 상징뿐 아니라 주로 쓰는 손, 반지 폭과 높이, 옆 반지와의 간섭, 해당 손가락의 실제 호수를 함께 보고 정하는 편이 좋습니다."
]

const sections = [
  {
    "title": "손가락별 의미는 관습이지 고정된 규칙이 아닙니다",
    "paragraphs": [
      "반지를 끼는 위치에는 사랑, 약속, 개성 같은 상징이 연결되곤 합니다. 다만 반지의 손과 손가락, 착용 순서는 문화와 개인의 편안함, 선택에 따라 달라질 수 있습니다. 약혼반지와 결혼반지를 왼손 네 번째 손가락에 착용하는 방식은 널리 알려진 전통 중 하나이지만, 모든 사람에게 적용되는 의무는 아닙니다.",
      "따라서 반지 위치만 보고 결혼 여부나 관계를 단정하기보다 착용자가 부여한 의미를 우선하는 편이 좋습니다. 선물이나 커플링을 준비한다면 서로 중요하게 생각하는 상징과 일상에서 편한 위치를 함께 확인하세요. 귀족은 손가락 의미를 규칙으로 강요하지 않으며, 착용감과 개인 선택을 우선해 상담합니다."
    ],
    "bullets": [
      "왼손 약지 착용은 약혼·결혼과 연결해 알려진 전통 중 하나입니다.",
      "반지의 손과 착용 순서는 문화와 개인 선택에 따라 달라질 수 있습니다.",
      "패션 반지는 손가락 의미보다 디자인 균형을 우선할 수 있습니다.",
      "타인의 반지 위치만으로 관계 상태를 판단하지 않는 편이 좋습니다."
    ]
  },
  {
    "title": "왼손과 오른손부터 나누어 생각하세요",
    "paragraphs": [
      "위치와 상징을 먼저 정하되, 실제 생활에서의 사용감도 함께 보세요. 왼손 약지는 결혼반지나 커플링을 떠올리기 쉬운 위치로 널리 알려져 있습니다. 그러나 오른손 약지에 같은 목적의 반지를 끼거나, 평소 편한 손을 선택하는 경우도 있어 한 가지 의미로 고정하기는 어렵습니다.",
      "오른손잡이가 오른손에 높고 돌출된 반지를 끼면 필기, 마우스, 도구 사용 중 부딪힘이 늘 수 있습니다. 반대로 자주 쓰는 손에 반지를 두어 눈에 잘 보이게 하고 싶을 수도 있습니다. 주로 쓰는 손과 반대 손에서 각각 착용해 보고 반복하는 생활 동작에 간섭이 적은 쪽을 고르세요."
    ],
    "bullets": [
      "왼손 약지 | 결혼·약속을 떠올리기 쉬운 관습적 위치 | 관습이지 의무는 아님",
      "오른손 약지 | 패션·개인 기념 등 해석이 다양함 | 문화와 개인 의미 확인",
      "주로 쓰는 손 | 눈에 잘 띔 | 충격·마찰·작업 간섭 확인",
      "반대 손 | 작업 간섭을 줄이는 선택이 될 수 있음 | 평소 동작으로 착용감 확인"
    ]
  },
  {
    "title": "엄지·검지·중지는 디자인 존재감이 달라집니다",
    "paragraphs": [
      "엄지는 다른 손가락과 떨어져 있어 폭이 넓거나 개성이 강한 반지를 단독으로 보여주기 좋습니다. 다만 컵이나 휴대전화를 잡을 때 반지 안쪽에 압력이 생길 수 있으므로, 모서리가 손에 닿는 느낌과 호수를 확인하세요.",
      "검지는 손짓과 동작에서 잘 보여 포인트 반지를 두기 좋고, 중지는 손의 중심이라 좌우 균형을 만들기 쉽습니다. 중지에 반지를 낄 때는 검지와 약지의 반지 두께가 서로 부딪히지 않는지 실제로 확인하는 것이 좋습니다."
    ],
    "bullets": [
      "엄지: 넓은 밴드와 단독 포인트 디자인을 비교하기 좋은 위치",
      "검지: 시선이 잘 모이고 장식이 정면에서 뚜렷하게 보이는 위치",
      "중지: 손 중심에서 균형감을 살피기 좋은 위치",
      "공통 확인: 주먹을 쥐고 물건을 잡을 때 눌림과 걸림이 없는지 확인"
    ]
  },
  {
    "title": "약지·새끼손가락은 상징과 비율을 함께 봅니다",
    "paragraphs": [
      "약지는 결혼반지와 커플링이 익숙한 자리이지만, 일상용 패션 반지를 착용하는 것도 자연스럽습니다. 메인 장식이 있는 반지는 손등 방향으로 중심이 돌아가지 않는지 보고, 다른 밴드와 함께 낀다면 전체 폭 때문에 조이지 않는지도 확인하세요.",
      "새끼손가락은 면적이 작아 가는 밴드나 작은 포인트가 또렷하게 보입니다. 손끝과 가까운 위치인 만큼 마디를 무리 없이 통과하면서도 손을 아래로 내렸을 때 지나치게 흔들리지 않는 착용감을 살피는 것이 좋습니다."
    ],
    "bullets": [
      "왼손 약지: 결혼·약속을 표현할 때 널리 선택되는 위치",
      "오른손 약지: 개인적인 의미와 스타일을 자유롭게 정하기 좋은 위치",
      "새끼손가락: 가는 밴드나 작은 포인트 디자인의 비율을 살피기 좋은 위치",
      "겹쳐 끼기: 반지 여러 개의 전체 폭과 마찰까지 확인"
    ]
  },
  {
    "title": "반지 디자인과 착용 위치를 같이 고르세요",
    "paragraphs": [
      "같은 반지도 어느 손가락에 두느냐에 따라 크기와 분위기가 다르게 보입니다. 폭이 넓은 밴드는 엄지나 중지에서 안정적으로 느껴질 수 있고, 가는 반지는 약지나 새끼손가락에서 섬세하게 보일 수 있습니다. 메인 장식이 높다면 옆 손가락과 맞닿거나 장갑과 옷에 걸리지 않는지도 살펴보세요.",
      "매장에서 비교할 때는 손을 편 모습만 보지 말고 주먹 쥐기, 휴대전화 잡기, 가방 들기처럼 반복하는 동작을 해보는 것이 좋습니다. 주로 쓰는 손의 마찰과 스크래치, 무게감, 표면 변화가 신경 쓰인다면 백금 반지의 사용감도 함께 확인해 보세요."
    ],
    "bullets": [
      "반지 폭과 손가락 길이의 비율",
      "스톤 높이와 양옆 손가락의 마찰",
      "주로 쓰는 손에서 발생하는 충격과 걸림",
      "단독 착용과 여러 반지 조합의 전체 균형"
    ]
  }
]

const cautions = [
  "손가락별 상징은 문화와 개인에 따라 달라지므로 위치만 보고 결혼 여부나 관계를 단정할 수 없습니다.",
  "같은 손가락 이름이라도 왼손과 오른손의 호수가 다를 수 있어 주문할 손을 바꾸면 다시 측정하는 편이 좋습니다.",
  "폭이 넓거나 장식이 높은 반지는 의미보다 생활 동작에서의 간섭과 착용감을 먼저 확인하세요.",
  "반지가 지나치게 조이면 의미나 위치보다 착용 중단과 안전한 제거를 우선하고 무리하게 당기지 마세요."
]

const relatedLinks = [
  {
    "to": "/guide/ring-size-measuring-method",
    "label": "반지 사이즈 재는 법, 커플링·결혼반지 주문 전 실수 줄이는 기준",
    "description": "착용할 손가락을 정한 뒤 붓기, 반지 폭, 마디 통과감까지 고려해 호수를 확인하는 방법입니다."
  },
  {
    "to": "/guide/ring-stuck-finger-removal",
    "label": "반지 안 빠질 때 빼는 법: 붓기 줄이는 순서와 즉시 도움 신호",
    "description": "손가락이 바뀌면 호수를 다시 재야 합니다. 반지가 끼었을 때 무리하게 빼기보다 즉시 도움 신호를 확인해야 할 때 참고하세요."
  },
  {
    "to": "/guide/platinum-ring-drawbacks-wear-guide",
    "label": "백금 반지 단점은 스크래치·무게·변형·마감 변화에서 확인합니다",
    "description": "주로 쓰는 손의 마찰과 스크래치를 고려할 때 재질별 사용감과 확인 기준을 살펴볼 수 있습니다."
  },
  {
    "to": "/guide/anniversary-ring-gift-selection",
    "label": "기념일 반지 선물, 관계와 착용 방식에 맞게 고르는 기준",
    "description": "관계의 의미와 실제 착용 방식을 함께 고려해 기념 반지를 선택하는 기준을 정리했습니다."
  }
]

const updatedAt = '2026-08-25'
// guide-manager:data:start
const gmArticleTitle = '반지 끼는 손가락 의미: 왼손·오른손별 위치와 선택 기준'
const gmArticleLead = '반지 위치 의미는 고정된 규칙이 아닙니다. 왼손 약지는 결혼·커플링 위치로 널리 알려져 있지만, 오른손과 다른 손가락도 개인 취향과 문화에 따라 선택할 수 있습니다. 의미를 정한 뒤에는 주로 쓰는 손, 반지 폭·높이, 해당 손가락 호수를 확인하세요.'
const gmArticleCategory = '선택'
const gmArticleKeyword = '반지 끼는 손가락 의미'
const gmInquiryType = 'custom' as const
const gmInquiryTopic = '반지 착용 위치와 디자인 상담'
const gmHeroAlt = '왼손과 오른손의 여러 손가락에 서로 다른 디자인의 반지를 착용해 위치와 비율을 비교하는 모습'
const gmSourceNote = '반지의 손과 착용 순서는 문화와 개인 선택에 따라 달라질 수 있다는 설명, 왼손 네 번째 손가락에 착용하는 전통 관련 내용은 아래 승인 출처를 참고했습니다.'
const gmSources = [
  {
    "label": "GIA How to Wear an Engagement Ring and Wedding Band",
    "url": "https://4cs.gia.edu/en-us/blog/how-to-wear-engagement-ring-wedding-band/",
    "note": "왼손 네 번째 손가락 전통과 문화·개인 선택에 따른 착용 방식의 차이를 설명합니다."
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
        { name: '반지 끼는 손가락 의미', path: pagePath },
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
