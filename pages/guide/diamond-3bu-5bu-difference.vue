<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-3bu-5bu-difference'
const pageTitle = '다이아 3부 5부 차이, 예물 반지 고를 때 가격·크기 기준 | 귀족'
const pageDescription = '다이아 3부 5부 차이는 캐럿 중량, 실제 지름, 세팅 높이, 4C 등급, 감정서에 따라 체감이 달라집니다. 예물·프로포즈 반지 상담 전 기준을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-3bu-5bu-comparison.webp`
const publishedAt = '2026-05-19'

const faqItems = [
  {
    question: '다이아 3부 5부 차이는 실제로 많이 느껴지나요?',
    answer: '라운드 다이아 기준으로 3부는 약 0.3캐럿, 5부는 약 0.5캐럿입니다. 지름 차이는 수치보다 착용했을 때 존재감에서 더 크게 느껴질 수 있습니다.',
  },
  {
    question: '예물 반지는 다이아 3부와 5부 중 어떤 쪽이 좋나요?',
    answer: '예산과 착용 목적에 따라 다릅니다. 데일리 착용과 부담 없는 예산을 중시하면 3부, 메인 예물 반지의 존재감을 원하면 5부를 많이 비교합니다.',
  },
  {
    question: '다이아 가격은 캐럿만 보면 되나요?',
    answer: '아닙니다. 캐럿 외에도 컷, 컬러, 클래리티, 감정서, 형광성, 세팅 방식, 금시세와 공임까지 함께 반영됩니다.',
  },
  {
    question: '3부보다 등급 낮은 5부가 더 좋은 선택일 수 있나요?',
    answer: '무조건 그렇지는 않습니다. 크기를 우선하면 5부가 유리하지만, 빛 반짝임과 투명도를 중시하면 같은 예산에서 등급 좋은 3부가 더 만족스러울 수 있습니다.',
  },
]

const quickAnswers = [
  '다이아 3부 5부 차이는 0.3캐럿과 0.5캐럿의 중량 차이지만, 실제 선택은 지름·세팅·등급까지 함께 봐야 합니다.',
  '예물 반지는 크기만 키우기보다 컷, 컬러, 클래리티, 감정서와 반지 디자인 균형을 같이 보는 것이 좋습니다.',
  '상담 전에는 예산, 착용 빈도, 원하는 존재감, 감정서 선호 여부를 정리하면 비교가 훨씬 빨라집니다.',
]

const sections = [
  {
    title: '다이아 3부 5부 차이, 무엇부터 봐야 할까요',
    paragraphs: [
      '다이아 3부 5부 차이는 예물 반지와 프로포즈 반지를 고를 때 가장 많이 비교하는 검색 주제입니다. 3부는 약 0.3캐럿, 5부는 약 0.5캐럿을 뜻하지만, 실제 만족도는 캐럿 숫자 하나만으로 결정되지 않습니다.',
      '같은 5부라도 컷이 좋지 않으면 빛이 덜 살아 보일 수 있고, 같은 3부라도 세팅과 밴드 균형이 좋으면 충분히 또렷한 존재감을 줄 수 있습니다. 그래서 다이아 3부 5부 차이는 크기, 4C 등급, 감정서, 반지 디자인까지 한 번에 비교해야 합니다.',
    ],
    bullets: [
      '3부 다이아: 약 0.3캐럿, 데일리 착용과 예산 균형에 유리',
      '5부 다이아: 약 0.5캐럿, 메인 예물 반지의 존재감에 유리',
      '체감 차이: 캐럿보다 지름, 세팅 높이, 밴드 두께에 따라 달라짐',
      '견적 차이: 캐럿, 4C 등급, 감정서, 세팅 공임이 함께 반영',
    ],
    image: {
      src: '/Image/guide/diamond-3bu-5bu-comparison.webp',
      alt: '다이아 3부 5부 차이를 비교하는 두 개의 솔리테어 반지',
      caption: '다이아 3부 5부 차이는 캐럿 숫자뿐 아니라 실제 지름과 반지 디자인 균형까지 함께 봐야 합니다.',
    },
  },
  {
    title: '3부와 5부, 실제 크기와 착용감 차이',
    paragraphs: [
      '라운드 브릴리언트 컷 기준으로 3부 다이아는 보통 지름이 약 4.3mm 안팎, 5부 다이아는 약 5.1mm 안팎으로 비교됩니다. 다만 컷 비율과 세팅 방식에 따라 실제로 보이는 크기는 달라질 수 있습니다.',
      '예물 반지에서 중요한 것은 “크다”보다 “손에 어울린다”입니다. 손가락이 가늘거나 평소 심플한 주얼리를 좋아한다면 3부가 더 자연스러울 수 있고, 메인 반지 느낌을 확실히 원한다면 5부가 만족도가 높을 수 있습니다.',
    ],
    bullets: [
      '손가락이 가늘면 3부도 충분히 또렷하게 보일 수 있습니다.',
      '밴드가 너무 두꺼우면 3부 다이아가 상대적으로 작아 보일 수 있습니다.',
      '5부는 존재감이 커지는 대신 세팅 높이와 걸림을 함께 확인해야 합니다.',
      '웨딩밴드와 함께 착용할 계획이라면 옆 반지와의 높이도 중요합니다.',
    ],
    image: {
      src: '/Image/guide/diamond-ring-setting-balance.webp',
      alt: '다이아 3부 5부 반지의 세팅 높이와 밴드 균형 비교',
      caption: '다이아 크기는 세팅 높이, 밴드 폭, 웨딩밴드와의 조합에 따라 체감이 달라집니다.',
    },
  },
  {
    title: '다이아 가격 차이를 만드는 4C와 감정서',
    paragraphs: [
      '다이아 가격은 캐럿만으로 정해지지 않습니다. 4C라고 부르는 캐럿, 컷, 컬러, 클래리티가 기본 기준이고, 감정서 종류와 형광성, 내포물 위치도 상담에서 함께 확인합니다. 같은 5부라도 등급 조합에 따라 견적 차이가 크게 날 수 있습니다.',
      '예산이 정해져 있다면 “크기를 키울지, 등급을 높일지”를 먼저 정해야 합니다. 예를 들어 같은 예산에서 등급 좋은 3부를 선택할 수도 있고, 컬러나 클래리티를 조금 조정해 5부 크기를 선택할 수도 있습니다.',
    ],
    bullets: [
      'Carat: 다이아 중량, 3부와 5부 비교의 시작점',
      'Cut: 빛 반짝임과 균형에 직접적인 영향을 주는 기준',
      'Color: 무색에 가까울수록 일반적으로 높은 평가',
      'Clarity: 내포물 정도와 위치를 확인하는 기준',
      '감정서: 상담 시 등급 확인의 기준 자료',
    ],
    image: {
      src: '/Image/guide/diamond-certificate-4c-check.webp',
      alt: '다이아 4C 등급과 감정서 확인을 위한 반지 상담 이미지',
      caption: '다이아 3부 5부 차이를 비교할 때는 캐럿과 함께 4C 등급, 감정서 기준을 확인해야 합니다.',
    },
  },
  {
    title: '예물·프로포즈 반지 선택 기준',
    paragraphs: [
      '예물 반지라면 평생 착용할 가능성이 높기 때문에 유행보다 착용감을 먼저 보는 것이 좋습니다. 평소 반지를 자주 끼지 않는 분은 너무 높은 세팅이 불편할 수 있고, 매일 착용할 계획이라면 걸림이 적은 디자인이 안정적입니다.',
      '프로포즈 반지는 사진에서 보이는 존재감도 중요하지만, 이후 웨딩밴드와 함께 착용할지까지 생각해야 합니다. 종로금은방 상담에서는 다이아 크기와 금 함량, 14K·18K 소재, 밴드 두께, 예산 상한선을 함께 잡으면 선택이 빨라집니다.',
    ],
    bullets: [
      '데일리 착용 중심: 낮은 세팅, 안정적인 밴드, 3부 또는 등급 균형형',
      '메인 예물 중심: 존재감 있는 세팅, 5부 또는 크기 우선형',
      '예산 고정형: 캐럿과 등급 중 우선순위를 먼저 정하기',
      '웨딩밴드 병행 착용: 높이와 옆면 간섭 여부 확인',
    ],
  },
  {
    title: '상담 전 체크리스트',
    paragraphs: [
      '다이아 3부 5부 차이를 제대로 비교하려면 상담 전 기준을 정리해두는 것이 좋습니다. 막연히 “5부가 더 좋은가요?”라고 묻기보다 예산, 착용 빈도, 원하는 분위기, 감정서 선호 여부를 함께 말하면 실제 견적 비교가 훨씬 정확해집니다.',
      '특히 다이아몬드 반지는 금시세와 세공 공임, 반지 디자인까지 함께 반영됩니다. 같은 다이아라도 14K와 18K, 플래티넘 느낌의 화이트골드, 옐로우골드 선택에 따라 완성 가격과 분위기가 달라질 수 있습니다.',
    ],
    bullets: [
      '총 예산 상한선 정하기',
      '3부와 5부 중 크기 우선인지 등급 우선인지 정하기',
      '감정서 필요 여부와 선호 기준 확인하기',
      '14K·18K 소재와 컬러 선택하기',
      '웨딩밴드와 함께 낄지 단독 착용할지 정하기',
      '희망 수령일과 각인 여부 확인하기',
    ],
  },
]

const cautions = [
  '다이아 크기와 지름은 컷 비율에 따라 달라질 수 있어 실제 제품 확인이 필요합니다.',
  '감정서와 4C 등급이 같아도 내포물 위치와 세팅 방식에 따라 체감 품질이 다를 수 있습니다.',
  '가격은 금시세, 환율, 다이아 수급, 세공 공임에 따라 달라질 수 있습니다.',
]

const relatedLinks = [
  { to: '/wedding', label: '결혼예물 안내', description: '웨딩밴드와 다이아 반지 상담' },
  { to: '/guide/wedding-jewelry-set-composition', label: '결혼예물 세트 구성', description: '예물 전체 구성을 먼저 보고 싶다면' },
  { to: '/guide/diamond-clarity-grades', label: '다이아몬드 투명도 등급', description: 'FL부터 I3까지 감정 기준' },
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
        { name: '다이아 3부 5부 차이', path: pagePath },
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
    source-note="이 글의 용어와 선택 기준은 아래 자료를 참고하세요. 귀족에서 상담할 때는 실제 제품의 사양과 희망 조건을 함께 확인합니다."
    :sources="[
      { label: 'GIA · 다이아몬드 캐럿 중량', url: 'https://4cs.gia.edu/en-us/blog/gia-diamond-grading-reports-understanding-carat-weight/', note: '캐럿은 보석의 중량을 나타냅니다. 실제로 보이는 크기를 비교할 때는 치수도 함께 확인하세요.' },
    ]"
    category="가격"
    keyword="다이아 3부 5부 차이"
    inquiry-type="custom"
    inquiry-topic="다이아 3부 5부 차이"
    title="다이아 3부 5부 차이, 예물 반지 고를 때 가격·크기 기준"
    lead="다이아 3부 5부 차이는 예물 반지와 프로포즈 반지를 고를 때 가장 먼저 비교하는 기준입니다. 0.3캐럿과 0.5캐럿의 크기 차이뿐 아니라 4C 등급, 감정서, 세팅 높이, 14K·18K 소재와 전체 예산까지 함께 봐야 후회 없는 선택이 가능합니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="다이아 3부 5부 차이 비교"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
