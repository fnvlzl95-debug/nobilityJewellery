<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/hollow-vs-solid-gold-jewelry'
const pageTitle = '중공 금목걸이·솔리드 차이, 무게와 찌그러짐 확인법 | 귀족'
const pageDescription = '중공 금목걸이와 솔리드 금제품의 내부 구조, 같은 굵기에서 달라지는 중량과 가격, 눌림·찌그러짐 위험 및 구매 전 확인 항목을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/hollow-vs-solid-gold-jewelry-hero.webp`
const publishedAt = '2026-07-27'

const faqItems = [
  {
    question: '중공 금목걸이는 가짜 금이나 금도금 제품인가요?',
    answer: '아닙니다. 중공은 제품 내부가 비어 있는 구조를 뜻하고 금도금은 다른 바탕 금속 표면에 금층을 입힌 방식을 뜻합니다. 중공 제품도 본체를 14K·18K 금합금으로 만들 수 있으므로 구조와 순도를 별도로 확인해야 합니다.',
  },
  {
    question: '솔리드 골드는 순금이라는 뜻인가요?',
    answer: '순금이라는 뜻이 아닙니다. FTC 소비자 안내에서 solid gold는 속이 비어 있지 않은 금제품을 가리키며 실제 금 함량은 14K·18K 같은 순도 표시로 확인합니다. 국내 판매 설명에서도 솔리드가 어떤 구조를 뜻하는지 명세를 확인하는 편이 안전합니다.',
  },
  {
    question: '같은 굵기라면 중공 목걸이가 더 가벼운가요?',
    answer: '외형과 합금이 비슷하다면 내부 공간이 있는 중공 구조가 일반적으로 더 가볍습니다. 다만 링크 모양, 벽 두께, 길이, 잠금장식과 연결 부품이 달라질 수 있으므로 눈대중보다 완제품 실중량을 비교해야 합니다.',
  },
  {
    question: '중공 체인이 찌그러지면 원래 모양으로 수리할 수 있나요?',
    answer: '손상 위치와 눌린 정도, 벽 두께, 체인 구조에 따라 다릅니다. 얇은 벽이 접히거나 갈라진 경우 흔적 없이 복원하기 어렵고 열을 쓰는 수리가 제한될 수 있어 실물 확인이 필요합니다. 억지로 펴면 균열이 커질 수 있습니다.',
  },
  {
    question: '중공과 솔리드 중 어떤 제품이 더 좋은가요?',
    answer: '큰 볼륨을 비교적 가볍게 착용하려면 중공이 맞을 수 있고, 매일 착용하거나 충격과 눌림 가능성이 크다면 솔리드 구조가 관리에 유리할 수 있습니다. 디자인, 실중량, 착용 빈도와 수리 가능성을 함께 놓고 선택하세요.',
  },
]

const quickAnswers = [
  '중공 금목걸이 솔리드 차이는 금의 진위가 아니라 내부가 비어 있는지 채워져 있는지에 있습니다. 금 순도는 14K·18K 같은 별도 표기로 확인합니다.',
  '같은 굵기로 보이는 제품도 중공은 실중량을 줄여 큰 볼륨을 만들 수 있지만 국부 압력에 눌리거나 접히는 손상은 더 주의해야 합니다.',
  '구매할 때는 사진의 굵기만 비교하지 말고 완제품 중량, 길이, 링크 규격, 잠금장식, 중공 범위와 수리 정책을 명세에 남기세요.',
]

const sections = [
  {
    title: '중공과 솔리드는 순도가 아니라 내부 구조를 말합니다',
    paragraphs: [
      '중공은 금속을 관이나 얇은 껍질처럼 성형해 내부에 빈 공간을 둔 구조입니다. 솔리드는 같은 외형 안쪽이 금속으로 차 있는 구조를 뜻합니다. 두 제품 모두 14K 또는 18K로 제작할 수 있으므로 중공이라는 말만으로 금 함량이 낮거나 도금이라고 판단하면 안 됩니다.',
      '미국 FTC 소비자 안내도 solid gold를 속이 비어 있지 않은 금제품으로 설명하고, 14K·18K 표기가 금의 비율을 알려준다고 구분합니다. 즉 솔리드와 순금은 같은 말이 아닙니다. 판매처마다 구조를 표현하는 용어가 다를 수 있으니 hollow·중공·할로우 또는 solid·통금 같은 표현이 무엇을 가리키는지 확인하세요.',
    ],
    bullets: [
      '중공·할로우: 내부에 빈 공간이 있는 구조',
      '솔리드·통금: 내부까지 금합금으로 채워진 구조',
      '14K·18K: 제품에 사용된 금합금의 순도 표시',
      '도금: 바탕 금속 위에 금층을 더한 표면 처리',
    ],
  },
  {
    title: '같은 굵기라면 실중량과 착용감이 달라집니다',
    paragraphs: [
      '중공 구조는 적은 금속량으로 바깥 부피를 키울 수 있어 같은 길이와 비슷한 굵기의 솔리드 체인보다 가벼운 경우가 많습니다. 목에서 느껴지는 하중을 줄이면서 굵은 외관을 원하는 사람에게 장점이 될 수 있습니다. 반대로 손에 들었을 때 예상보다 가벼워도 그것만으로 품질 문제라고 볼 수는 없습니다.',
      '가격을 비교할 때는 폭이나 사진 속 크기만 맞추면 조건이 달라집니다. 완제품 실중량, 금 순도, 길이, 체인 패턴과 공임을 같은 표에 놓아야 합니다. 굵기는 비슷해도 잠금장식과 연결 고리만 솔리드이거나 일부 링크만 중공인 혼합 구조도 있으므로 어느 부위가 비어 있는지 물어보세요.',
    ],
    bullets: [
      '완제품의 실제 중량과 허용 오차',
      '체인 폭·두께와 전체 길이',
      '본체, 연결 고리, 잠금장식의 구조',
      '금 시세 외에 포함된 제작 공임',
    ],
  },
  {
    title: '눌림과 충격에는 벽 두께와 링크 모양이 중요합니다',
    paragraphs: [
      '중공 부품은 외부에서 한 지점에 힘이 집중되면 표면이 안쪽으로 들어가거나 링크가 납작해질 수 있습니다. 가방 끈에 끼이거나 의자에 눌리고, 펜던트 고리가 반복해서 같은 자리를 누르는 상황을 피해야 합니다. 얇고 넓은 면을 가진 디자인은 둥근 단면보다 눌린 자국이 눈에 잘 보일 수도 있습니다.',
      '솔리드라고 손상이 생기지 않는 것은 아닙니다. 가는 링크는 늘어나거나 끊어질 수 있고, 무거운 펜던트는 연결 부위 마모를 키울 수 있습니다. 구조 이름 하나보다 링크 단면, 접합부, 펜던트 무게와 착용 습관을 함께 봐야 실제 내구성을 판단하기 쉽습니다.',
    ],
    bullets: [
      '넓고 평평한 면에 국부 압력이 가해지는지',
      '펜던트 고리가 한 링크를 계속 누르는지',
      '연결 고리와 땜 부위가 가늘지 않은지',
      '취침·운동·샤워 중에도 계속 착용하는지',
    ],
  },
  {
    title: '구매 전에는 외형보다 중량과 수리 조건을 확인하세요',
    paragraphs: [
      '온라인 사진은 굵어 보여도 실제 폭과 두께, 무게를 전달하기 어렵습니다. 같은 길이의 후보를 고른 뒤 실측 규격과 완제품 중량을 요청하고, 중공 제품이라면 본체 전체가 중공인지 일부 부품만 해당하는지 확인하세요. 상품명에 솔리드가 쓰였다면 순금이라는 의미인지 비중공 구조라는 의미인지도 분명히 해야 합니다.',
      '중공 제품은 눌림, 균열과 체인 끊어짐의 위치에 따라 작업 방법이 달라질 수 있습니다. 구매 전에 형태 복원, 링크 교체, 땜과 잠금장식 교체가 가능한지, 수리 중 색이나 모양 차이가 생길 수 있는지 확인하면 사후 판단이 쉬워집니다.',
    ],
    bullets: [
      'K 순도 각인과 판매 명세가 일치하는지',
      '길이·폭·두께·완제품 중량이 적혀 있는지',
      '중공 구간과 솔리드 부품이 구분돼 있는지',
      '눌림·끊어짐 수리와 보증 범위가 안내됐는지',
    ],
    image: {
      src: '/Image/guide/hollow-gold-dent-comparison.webp',
      alt: '같은 굵기의 금색 관 두 개 중 왼쪽 중공 표면만 눌리고 오른쪽 솔리드는 매끈한 비교와 캘리퍼 한 개',
      caption: '바깥 굵기가 같아도 내부 구조가 다르면 국부 압력에 반응하는 방식이 달라질 수 있어 실중량과 구조를 함께 확인해야 합니다.',
    },
  },
  {
    title: '중공 제품은 벗어서 단독 보관하는 습관이 중요합니다',
    paragraphs: [
      '중공 목걸이나 팔찌는 잠잘 때와 운동할 때 벗어 두는 것이 좋습니다. 몸과 바닥 사이에 눌리거나 기구와 옷에 걸리면 한 링크에 힘이 몰릴 수 있기 때문입니다. 빼 놓을 때는 단단한 장신구와 한 칸에 쌓지 말고 체인을 자연스럽게 편 상태로 분리 보관하세요.',
      '찌그러진 곳을 발견하면 펜치로 집거나 손으로 반복해서 펴지 마세요. 얇은 벽이 접힌 부분은 되굽히는 과정에서 갈라질 수 있습니다. 손상 부위가 보이도록 전체 사진과 가까운 사진을 찍고, 걸리는 느낌이나 소리가 있는지 기록한 뒤 실물 점검을 받는 편이 낫습니다.',
    ],
    bullets: [
      '취침·운동·무거운 짐 작업 전 분리',
      '다른 장신구와 겹치지 않게 보관',
      '찌그러짐을 집에서 눌러 펴지 않기',
      '손상 위치의 전체·근접 사진 남기기',
    ],
  },
  {
    title: '착용 목적에 맞춰 볼륨과 내구성의 우선순위를 정하세요',
    paragraphs: [
      '행사나 짧은 외출에 큰 볼륨을 가볍게 연출하려는 목적이라면 중공 구조가 합리적일 수 있습니다. 매일 착용하고 펜던트를 자주 바꾸거나 활동량이 많다면 무게가 늘더라도 솔리드 구조와 튼튼한 연결부를 우선하는 선택이 관리 부담을 줄일 수 있습니다.',
      '최종 견적에는 금 순도, 완제품 중량, 길이와 폭, 중공 여부, 잠금장식 종류, 펜던트 사용 가능 범위와 수리 정책을 적으세요. 동일한 예산을 비교할 때도 겉보기 크기만 보지 말고 실제 금속량과 제작 난이도, 착용 빈도까지 함께 평가해야 선택 이유가 분명해집니다.',
    ],
    bullets: [
      '가벼운 착용감과 큰 외형 중 무엇이 중요한지',
      '매일 착용하는지 특별한 날에만 쓰는지',
      '펜던트 무게와 연결 고리 크기가 맞는지',
      '예상 수리·관리까지 포함한 총비용이 어떤지',
    ],
  },
]

const cautions = [
  '중공은 내부 구조, 14K·18K는 순도를 뜻하므로 두 정보를 서로 대신해 사용하지 마세요.',
  '겉모양과 손으로 느낀 무게만으로 중공 여부를 확정하기 어렵다면 판매 명세와 제작처 확인이 필요합니다.',
  '눌리거나 접힌 중공 부품을 가정용 공구로 펴면 균열이 커질 수 있으므로 현재 상태를 보존해 점검받으세요.',
]

const relatedLinks = [
  { to: '/guide/jewelry-hallmark-numbers-meaning', label: '귀금속 각인 숫자 뜻', description: '585·750과 K 순도 표기 확인' },
  { to: '/guide/gold-price-how-to-check', label: '금 시세 보는 법', description: '중량·순도·공임을 나눠 비교' },
  { to: '/guide/necklace-bracelet-chain-repair', label: '목걸이·팔찌 체인 수리', description: '끊어짐과 연결 부위 점검 기준' },
]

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
        { name: '중공 금목걸이와 솔리드 차이', path: pagePath },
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
        dateModified: publishedAt,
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: '미국 연방거래위원회 · 금 제품의 표시', url: 'https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry', note: '구조와 금 함량 표시의 차이를 이해하기 위한 소비자 자료입니다.' },
    ]"
    category="선택"
    keyword="중공 금목걸이 솔리드 차이"
    inquiry-type="custom"
    inquiry-topic="금목걸이 구조와 중량 비교"
    title="중공 금목걸이·솔리드 차이, 무게와 찌그러짐 확인법"
    lead="중공 금목걸이 솔리드 차이는 순도가 아니라 내부가 비어 있는지 채워져 있는지에 있습니다. 같은 굵기에서 달라지는 실중량, 착용감, 눌림 위험과 구매 명세 확인 순서를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="같은 굵기의 금색 체인 시료 두 개를 절단해 왼쪽 중공 단면과 오른쪽 솔리드 단면을 비교한 모습"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
