<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-anklet-size-guide'
const pageTitle = '금발찌 길이 재는 법, 발목둘레와 여유 길이 주문 기준 | 귀족'
const pageDescription = '금발찌 길이 재는 법을 착용 위치의 발목둘레 측정, 원하는 늘어짐, 체인·장식·잠금과 연장 체인 차이, 기존 발찌 실측과 주문서 항목으로 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-anklet-size-guide-hero.webp`
const publishedAt = '2026-08-05'

const faqItems = [
  {
    question: '금발찌 길이는 발목둘레와 같게 주문하나요?',
    answer: '발목둘레와 완성 발찌 길이는 다릅니다. 같은 길이로 만들면 움직일 공간이 부족할 수 있어 원하는 착용 위치와 늘어짐, 체인 폭, 장식 부피, 잠금장치와 연장 체인을 반영해야 합니다.',
  },
  {
    question: '발목둘레는 어느 위치에서 재야 하나요?',
    answer: '발찌가 실제로 머물기를 원하는 위치를 정한 뒤 발목뼈 바로 위나 선택한 지점에서 재세요. 발을 바닥에 편하게 두고 줄자가 피부를 누르지 않도록 수평으로 감아 같은 위치를 두 번 측정합니다.',
  },
  {
    question: '발찌 여유 길이는 몇 cm가 적당한가요?',
    answer: '모든 발찌에 공통인 숫자는 없습니다. 가는 체인과 굵은 체인, 밀착형과 느슨한 착용, 참 장식과 신발 높이에 따라 필요한 여유가 달라집니다. 줄이나 샘플 체인으로 완성 후보 길이를 만들어 걸을 때 위치를 확인하는 방법이 가장 분명합니다.',
  },
  {
    question: '잘 맞는 기존 발찌로 길이를 잴 수 있나요?',
    answer: '가능합니다. 꼬이지 않게 평평하게 놓고 잠금장치가 실제로 걸리는 지점부터 평소 사용하는 반대편 고리까지 재세요. 새 발찌의 체인 폭과 장식 크기가 다르면 같은 길이도 착용감이 달라질 수 있습니다.',
  },
  {
    question: '선물용 발찌는 발목둘레 없이 주문해도 되나요?',
    answer: '고정 길이는 실패 가능성이 큽니다. 받는 사람이 편하게 착용하는 기존 발찌 길이를 확인하거나, 조절 범위가 넓은 연장 체인을 선택하고 최소·최대 착용 길이와 교환·길이 수정 기준을 함께 확인하세요.',
  },
]

const quickAnswers = [
  '금발찌 길이 재는 법은 먼저 발찌가 머물 위치를 정하고, 발을 바닥에 둔 자연스러운 상태에서 발목둘레를 두 번 재는 것입니다.',
  '신체 치수와 완성 길이를 혼동하지 말고 원하는 늘어짐을 줄이나 샘플 체인으로 재현해 걷기·앉기·신발 착용 상태를 확인하세요.',
  '주문서에는 발목둘레, 최소·최대 착용 길이, 체인 굵기, 장식 위치, 잠금장치와 연장 체인 범위를 각각 적어야 합니다.',
]

const sections = [
  {
    title: '발찌가 머물 위치를 먼저 정한 뒤 발목둘레를 재세요',
    paragraphs: [
      '금발찌 길이 재는 법은 줄자를 감기 전에 착용 위치를 선택하는 것부터 시작합니다. 발목뼈 바로 위에 밀착해 착용할지, 복사뼈 아래로 살짝 내려오게 할지에 따라 재야 하는 둘레가 달라집니다. 평소 신는 운동화나 샌들과 닿지 않는 위치도 함께 보세요.',
      '부드러운 줄자를 선택한 지점에 수평으로 한 바퀴 감고 피부에 닿되 눌린 자국이 생기지 않게 합니다. 의자에 앉아 발바닥을 바닥에 편하게 둔 상태와 서 있는 상태에서 반복해 큰 차이가 없는지 확인하고 측정 위치 사진을 함께 남겨 두세요.',
    ],
    bullets: [
      '오른쪽·왼쪽 중 실제 착용할 발목 선택',
      '복사뼈 위·아래 중 발찌가 머물 지점 표시',
      '줄자를 비틀지 않고 피부와 수평으로 감기',
      '조이지 않은 신체 치수를 0.1cm 단위로 기록',
      '앉은 자세와 선 자세에서 같은 위치 재측정',
    ],
  },
  {
    title: '발목둘레와 완성 발찌 길이는 다른 숫자입니다',
    paragraphs: [
      '발목둘레는 몸의 치수이고 완성 길이는 잠금장치와 고리를 포함한 제품의 치수입니다. 판매처가 전체 체인 끝까지 재는지, 실제로 잠기는 두 지점 사이를 표시하는지 확인하지 않으면 같은 숫자도 다르게 해석될 수 있습니다.',
      '연장 체인이 있는 발찌는 하나의 길이보다 조절 구간으로 봐야 합니다. 가장 안쪽 고리에 걸었을 때와 끝 고리에 걸었을 때의 착용 길이를 모두 적고, 장식 끝의 작은 드롭이나 마감 장식은 둘레에 포함되는지 구분하세요.',
    ],
    bullets: [
      '발목둘레: 선택한 착용 지점의 신체 치수',
      '전체 제품 길이: 잠금과 끝 장식을 포함한 바깥 치수',
      '착용 길이: 잠금이 실제 체결되는 두 지점 사이',
      '조절 구간: 연장 체인의 첫 고리부터 마지막 고리 범위',
      '늘어지는 끝 장식은 착용 둘레와 별도로 기록',
    ],
  },
  {
    title: '숫자를 더하기보다 원하는 늘어짐을 직접 재현하세요',
    paragraphs: [
      '발목 실측에 일정한 숫자를 더하는 방법은 후보를 만들 때만 참고할 수 있습니다. 발목 모양, 체인 굵기와 착용 위치가 다르면 같은 여유도 밀착감과 움직임이 달라집니다. 특정 값을 모든 사람에게 적용하기보다 원하는 완성 길이를 직접 확인하는 편이 안전합니다.',
      '실이나 가는 끈으로 후보 둘레를 만들고 실제 위치에 느슨하게 둘러 걸어 보세요. 너무 조여 피부 자국이 남지 않는지, 발등 쪽으로 내려와 신발에 닿지 않는지, 계단을 오르거나 앉을 때 과하게 흔들리지 않는지 살펴본 뒤 끈을 펴 길이를 재면 됩니다.',
    ],
    bullets: [
      '밀착형: 복사뼈 위에서 회전과 압박 여부 확인',
      '기본형: 걷는 동안 발목뼈 주변에서 자연스럽게 이동',
      '느슨한형: 발등·신발과 닿거나 걸리지 않는 하한 확인',
      '후보 끈을 잠금 위치에서 표시한 뒤 평평하게 실측',
      '맨발과 자주 신는 신발 상태에서 각각 움직임 점검',
    ],
  },
  {
    title: '체인·장식·잠금·연장 체인이 착용감을 바꿉니다',
    paragraphs: [
      '가는 케이블 체인은 발목을 부드럽게 따라가지만 굵고 평평한 링크는 같은 완성 길이에서도 안쪽 공간이 작게 느껴질 수 있습니다. 참이나 메달이 달리면 무게가 한쪽으로 쏠려 장식이 발 안쪽으로 돌거나 걷는 동안 더 크게 흔들릴 수 있습니다.',
      '잠금장치는 혼자 여닫기 쉬운지, 링크가 잠금 고리에 충분히 들어가는지 확인하세요. 연장 체인은 붓기나 신발에 맞춰 조절하는 데 유용하지만 지나치게 긴 끝부분은 걸림이 생길 수 있어 필요한 범위만 정하는 것이 좋습니다.',
    ],
    bullets: [
      '체인 링크의 폭·두께와 발목을 따라 휘는 유연성',
      '참·메달의 크기, 개수, 무게와 원하는 정면 위치',
      '랍스터·스프링링 등 혼자 체결하기 쉬운 잠금',
      '잠금 고리 크기와 체인 끝 부속의 마감',
      '연장 체인의 조절 범위와 남는 꼬리 길이',
    ],
    image: {
      src: '/Image/guide/gold-anklet-order-components.webp',
      alt: '금발찌 주문 시 정하는 체인 조각, 빈 원형 메달, 랍스터 잠금장치와 끝 구슬이 달린 연장 체인 네 부속',
      caption: '완성 길이뿐 아니라 체인 굵기, 장식 무게, 잠금과 연장 범위를 함께 정해야 실제 착용감이 맞습니다.',
    },
  },
  {
    title: '기존 발찌를 잴 때는 실제 체결 지점을 기준으로 하세요',
    paragraphs: [
      '현재 편하게 착용하는 발찌가 있다면 체인을 당기지 말고 꼬임 없이 평평하게 놓습니다. 잠금장치 바깥 끝부터 재는 대신 잠금이 걸리는 안쪽 지점과 평소 사용하는 반대편 고리 사이를 재야 착용 길이에 가까운 수치를 얻을 수 있습니다.',
      '기존 발찌와 새 제품의 체인 굵기, 참 개수와 잠금 구조가 다르면 같은 길이를 그대로 복사하지 마세요. 기존 제품의 착용 위치 사진과 체결 고리, 평평하게 잰 수치를 함께 전달하면 공방에서 차이를 비교하기 쉽습니다.',
    ],
    bullets: [
      '체인을 잡아당기지 않고 자연스럽게 일자로 펴기',
      '잠금이 실제로 걸리는 양쪽 지점 표시',
      '평소 쓰는 연장 고리를 따로 표시해 측정',
      '기존·신규 체인의 굵기와 장식 부피 비교',
      '발목에서 잘 맞는 위치의 착용 사진 남기기',
    ],
  },
  {
    title: '주문서에는 최소·최대 길이와 수령 검수를 남기세요',
    paragraphs: [
      '금발찌 주문 상담에는 발목둘레 하나만 보내지 말고 측정한 발목과 위치, 원하는 착용 길이, 조절 범위, 체인과 장식 사양을 함께 적으세요. 선물용이라 실측이 어렵다면 기존 제품 확인이나 넓은 조절 범위, 길이 수정 가능 여부를 먼저 검토해야 합니다.',
      '완성품을 받을 때는 자로 잰 총길이뿐 아니라 가장 짧고 긴 체결 위치를 실제 발목에서 확인합니다. 걸었을 때 장식이 뒤집히는지, 잠금이 발목뼈와 신발에 눌리지 않는지, 연장 끝이 과하게 늘어지지 않는지 살핀 뒤 수정 기준을 안내받으세요.',
    ],
    bullets: [
      '착용할 발목, 측정 위치와 발목둘레',
      '희망 착용 길이와 최소·최대 조절 범위',
      '14K·18K, 체인 형태·굵기와 예상 중량',
      '장식 위치, 잠금 종류와 연장 끝 마감',
      '수령 후 길이 수정 가능 범위와 추가 일정',
    ],
  },
]

const cautions = [
  '팔찌의 손목 여유 공식을 발찌에 그대로 적용하지 말고 실제 착용 위치와 신발 간섭을 함께 확인하세요.',
  '종이띠나 실은 늘어나고 비틀릴 수 있으므로 부드러운 줄자로 다시 확인하거나 금속 자 위에 펴서 길이를 검산하세요.',
  '너무 느슨한 발찌와 긴 연장 체인은 신발·계단·가구에 걸릴 수 있으므로 움직임을 확인한 뒤 조절 범위를 정하세요.',
]

const relatedLinks = [
  { to: '/guide/bracelet-size-measuring-guide', label: '팔찌 사이즈 재는 법', description: '손목과 발목 측정 기준의 차이를 비교하세요' },
  { to: '/guide/custom-gold-bracelet-order', label: '금팔찌 주문제작', description: '체인 굵기·중량과 잠금 사양을 확인하세요' },
  { to: '/guide/necklace-chain-types-guide', label: '목걸이 체인 종류', description: '링크 구조와 유연성 차이를 살펴보세요' },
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
        { name: '금발찌 길이 재는 법', path: pagePath },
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
    source-note="귀족의 매장 상담과 작업 절차를 기준으로 정리했습니다. 개별 제품의 조건은 상담할 때 다시 확인하세요."
    :sources="[
      { label: '귀족 · 치수에 맞춘 제작 안내', url: 'https://noblessegold.com/custom', note: '측정 위치와 착용감에 맞춘 길이는 디자인과 장식이 정해진 뒤 확인합니다.' },
    ]"
    category="주문"
    keyword="금발찌 길이 재는 법"
    inquiry-type="custom"
    inquiry-topic="금발찌 길이·발목둘레 주문 상담"
    title="금발찌 길이 재는 법, 발목둘레와 여유 길이 주문 기준"
    lead="금발찌 길이는 발목둘레에 정해진 숫자를 더하는 것만으로 고르기 어렵습니다. 착용 위치를 정해 재는 순서와 원하는 늘어짐, 체인·장식·잠금·연장 체인을 반영한 주문 기준을 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="한쪽 발목뼈 위에 착용한 가는 금발찌와 흰색 줄자로 발목둘레를 확인하는 모습"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
