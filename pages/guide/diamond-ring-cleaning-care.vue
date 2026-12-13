<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/diamond-ring-cleaning-care'
const pageTitle = '다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서 | 귀족'
const pageDescription = '다이아 반지 세척 방법을 세팅 점검, 미지근한 비눗물, 부드러운 솔질, 안전한 헹굼과 건조 순서로 설명하고 피할 세척제와 초음파 주의점을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/diamond-ring-cleaning-care-hero.webp`
const publishedAt = '2026-08-04'

const faqItems = [
  {
    question: '다이아 반지는 주방 세제로 세척해도 되나요?',
    answer: '성분이 순한 중성 주방 세제를 미지근한 물에 몇 방울만 풀어 사용할 수 있습니다. 향료나 보습 성분이 많이 남는 제품은 막을 만들 수 있으므로 피하고, 세팅이 흔들리거나 다른 민감한 보석이 함께 있으면 먼저 전문가에게 확인하세요.',
  },
  {
    question: '치약으로 다이아 반지를 닦으면 더 반짝이나요?',
    answer: '권하지 않습니다. GIA는 치약과 가정용 연마 세척제를 다이아 주얼리에 사용하지 말라고 안내합니다. 연마 입자가 금속 표면을 긁고 세팅 부위를 손상시킬 수 있어 순한 비눗물과 부드러운 솔이 적합합니다.',
  },
  {
    question: '가정용 초음파 세척기에 넣어도 되나요?',
    answer: '처리되지 않은 다이아라도 세팅이 느슨하면 진동으로 보석이 빠질 수 있고, 균열 충전 처리석은 초음파로 충전물이 손상될 수 있습니다. 처리 여부와 세팅 상태를 모르면 사용하지 말고 전문점에 맡기는 편이 안전합니다.',
  },
  {
    question: '세척해도 다이아가 뿌옇게 보이는 이유는 무엇인가요?',
    answer: '파빌리언 뒷면에 유분이 남았거나 세제가 충분히 헹궈지지 않았을 수 있습니다. 다시 부드럽게 세척해도 흐림이 지속되면 표면 손상, 처리 상태, 세팅 아래 오염 여부를 전문가에게 점검받으세요.',
  },
  {
    question: '다이아가 헐거운지 집에서 어떻게 확인하나요?',
    answer: '확대경으로 프롱이 들리거나 보석과 난집 사이에 틈이 있는지 살펴보세요. 흔들리는 느낌이나 소리가 나면 더 만지거나 세척하지 말고 작은 상자에 따로 보관해 점검을 요청해야 합니다.',
  },
]

const quickAnswers = [
  '다이아 반지 세척 전에는 보석보다 먼저 프롱과 난집의 들뜸, 흔들림, 다른 보석의 민감도를 확인하세요.',
  '세팅이 안정적이면 미지근한 물에 순한 중성세제를 소량 풀고 매우 부드러운 솔로 다이아 뒷면까지 가볍게 닦습니다.',
  '치약·베이킹소다·표백제와 무분별한 초음파 사용은 피하고, 헹굴 때는 열린 배수구 대신 물을 담은 별도 용기를 사용하세요.',
]

const sections = [
  {
    title: '다이아 반지 세척은 프롱 점검부터 시작하세요',
    paragraphs: [
      '다이아몬드는 긁힘에 강한 보석이지만 반지 전체가 같은 내구성을 가진 것은 아닙니다. 보석을 잡는 프롱과 난집은 마모되거나 충격으로 벌어질 수 있고, 단단한 다이아몬드도 특정 방향의 강한 충격에는 깨질 수 있습니다.',
      '물을 준비하기 전에 밝은 곳에서 보석이 기울었는지, 프롱 끝이 들렸는지, 금속과 보석 사이에 눈에 띄는 틈이 있는지 확인하세요. GIA도 세팅이 안전하지 않으면 세척 중 다이아몬드가 빠질 수 있다고 안내하므로 이상이 있으면 집에서 닦지 말고 점검부터 받는 것이 우선입니다.',
    ],
    bullets: [
      '프롱 높이와 방향이 서로 크게 다르지 않은지',
      '보석과 난집 사이에 틈이나 흔들림이 있는지',
      '링과 난집 연결부에 금이나 균열이 보이는지',
      '골동품·텐션 세팅처럼 강한 솔질에 민감한 구조인지',
      '다이아 외에 진주나 유색 보석이 함께 세팅됐는지',
    ],
  },
  {
    title: '미지근한 물과 순한 중성세제를 소량 준비하세요',
    paragraphs: [
      '세팅에 문제가 없는 기본 다이아 반지는 미지근한 물과 순한 중성 주방 세제로 유분을 불린 뒤 닦을 수 있습니다. 뜨거운 물이나 세제를 많이 쓰는 대신 작은 유리 용기에 물을 받고 거품이 과하지 않을 정도로 몇 방울만 섞으세요.',
      '솔은 새것에 가까운 극세모 칫솔을 세척 전용으로 정하고, 마무리에는 보풀이 적은 부드러운 천을 사용합니다. 손에서 미끄러져도 배수구로 떨어지지 않도록 세면대 안이 아니라 안정된 테이블에서 작업하는 것이 좋습니다.',
    ],
    bullets: [
      '손을 넣어도 뜨겁지 않은 미지근한 물',
      '표백·연마 성분이 없는 순한 중성세제 소량',
      '모 끝이 거칠지 않은 깨끗한 극세모 솔',
      '헹굼물을 받을 별도 유리 용기',
      '보풀이 적은 흰색 부드러운 천',
    ],
  },
  {
    title: '다이아 뒷면과 세팅 틈을 약한 힘으로 닦으세요',
    paragraphs: [
      '반지를 비눗물에 잠시 담가 유분을 느슨하게 한 뒤 링을 잡고 솔로 가볍게 닦습니다. 다이아몬드는 손가락이 자주 닿는 윗면보다 빛이 드나드는 파빌리언 뒷면과 프롱 안쪽에 피지와 화장품이 쌓이기 쉬워 아래쪽을 여러 방향에서 살피는 것이 중요합니다.',
      '세게 누르기보다 짧고 부드러운 움직임을 반복하고, 솔이 프롱 끝에 걸리면 잡아당기지 마세요. 오래된 세팅이나 텐션 세팅은 강한 마찰을 피해야 하며 작은 보조석이 여러 개라면 각 돌의 흔들림을 확인하면서 진행해야 합니다.',
    ],
    bullets: [
      '링 몸체를 안정적으로 잡고 보석에 충격을 주지 않기',
      '다이아 윗면보다 파빌리언 뒷면의 유분 확인',
      '프롱과 난집 틈은 솔 끝으로 가볍게 쓸기',
      '파베·헤일로 보조석을 한 알씩 눈으로 점검',
      '솔이 금속에 걸리면 즉시 멈추고 세팅 확인',
    ],
    image: {
      src: '/Image/guide/diamond-ring-care-tools.webp',
      alt: '다이아 반지 한 개와 세팅을 확인하는 확대경, 부드러운 칫솔과 흰색 보풀 없는 천',
      caption: '세척 전후에는 확대경으로 프롱과 난집을 살피고, 세팅이 안정적인 경우에만 부드러운 솔과 천을 사용하세요.',
    },
  },
  {
    title: '배수구를 피해서 헹구고 완전히 말리세요',
    paragraphs: [
      '세척액이 남으면 표면에 막이 생겨 다시 흐려 보일 수 있습니다. 수도 아래에서 바로 헹구기보다 깨끗한 미지근한 물을 담은 별도 용기에서 여러 번 흔들어 세제를 제거하세요. GIA도 느슨한 보석이나 반지 전체를 잃을 위험 때문에 싱크대보다 물컵에서 헹구는 방법을 권합니다.',
      '헹군 반지는 부드러운 흰 천 위에 올려 물기를 눌러 흡수하고 자연 건조합니다. 휴지로 거칠게 비비거나 뜨거운 드라이어 바람을 사용하지 말고, 완전히 마른 뒤 밝은 곳에서 물자국과 세팅 상태를 다시 확인하세요.',
    ],
    bullets: [
      '열린 배수구와 흐르는 수도 바로 아래를 피하기',
      '깨끗한 물이 담긴 용기에서 세척액을 제거하기',
      '흰 천 위에서 떨어진 보석이 있는지 함께 확인하기',
      '문지르지 말고 천으로 가볍게 눌러 물기 흡수',
      '완전 건조 뒤 흐림, 틈, 흔들림을 다시 점검',
    ],
  },
  {
    title: '치약·표백제·연마제와 임의 초음파는 피하세요',
    paragraphs: [
      '다이아가 단단하다는 이유로 치약, 베이킹소다, 금속 광택제나 가정용 연마 세척제를 쓰면 안 됩니다. 이런 재료는 반지 금속에 미세한 흠집을 만들 수 있고, 염소계 표백제는 금 합금을 손상시킬 수 있습니다.',
      '초음파 세척기는 진동으로 오염을 떼지만 느슨한 보석을 흔들어 빠지게 할 수 있습니다. 표면까지 이어진 균열을 유리질 물질로 채운 다이아몬드는 초음파·증기·일부 화학 세척으로 충전물이 손상될 수 있으므로 처리 여부를 모르면 전문 세척을 요청하세요.',
    ],
    bullets: [
      '치약과 가정용 연마 클렌저',
      '베이킹소다 가루와 거친 수세미',
      '염소계 표백제와 강한 가정용 세정제',
      '처리 여부를 모르는 보석의 초음파·증기 세척',
      '세팅이 헐거운 반지의 반복 담금과 솔질',
    ],
  },
  {
    title: '착용 습관과 개별 보관으로 세척 횟수를 줄이세요',
    paragraphs: [
      '다이아몬드 표면은 손가락의 유분만 묻어도 빛 반사가 둔해질 수 있습니다. 반지를 뺄 때 보석을 집지 말고 링 몸체를 잡으며, 핸드크림·헤어 제품을 바르거나 청소·운동·수영을 할 때는 먼저 빼 두면 오염과 충격을 줄일 수 있습니다.',
      '보관할 때는 다이아가 다른 주얼리와 맞닿지 않도록 안감 있는 칸이나 파우치에 단독으로 두세요. 집에서 닦아도 광택이 돌아오지 않거나 프롱 마모, 보석 흔들림, 깊은 흠집이 보이면 추가 세척보다 전문 점검과 세팅 수리를 우선해야 합니다.',
    ],
    bullets: [
      '반지를 뺄 때 다이아가 아니라 링 몸체 잡기',
      '로션·화장품 사용 전과 집안일·운동 전에 빼기',
      '염소 처리 수영장과 강한 세정제 접촉 피하기',
      '다른 보석·금속과 닿지 않는 개별 칸에 보관',
      '세척 후에도 흐리거나 흔들리면 전문 점검 요청',
    ],
  },
]

const cautions = [
  '다이아몬드가 단단해도 프롱과 링 금속은 마모될 수 있으므로 세팅이 헐거우면 물에 담그거나 솔질하지 마세요.',
  '균열 충전 등 처리 여부를 모르는 다이아와 다른 유색 보석이 함께 있는 반지는 초음파·증기 세척을 피하세요.',
  '치약, 베이킹소다, 표백제와 금속 광택제로 반지를 문지르면 금속과 세팅을 손상시킬 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/jewelry-cleaning-care-at-home', label: '금·은 주얼리 세척', description: '소재별 기본 세척과 보관 원칙을 확인하세요' },
  { to: '/guide/diamond-ring-setting-types', label: '다이아 반지 세팅 종류', description: '프롱·베젤·헤일로 구조별 점검 위치를 비교하세요' },
  { to: '/repair', label: '수리·AS 안내', description: '프롱과 보석 흔들림 전문 점검을 상담하세요' },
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
        { name: '다이아 반지 세척 방법', path: pagePath },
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
      { label: 'GIA · 다이아몬드 주얼리 세척', url: 'https://4cs.gia.edu/en-us/blog/how-to-clean-your-diamond-jewelry/', note: '세척 전 세팅 상태와 보석에 적용해도 되는 방법을 확인하세요.' },
    ]"
    category="관리"
    keyword="다이아 반지 세척 방법"
    inquiry-type="repair"
    inquiry-topic="다이아 반지 세척·세팅 점검"
    title="다이아 반지 세척 방법, 광택과 세팅 손상 줄이는 순서"
    lead="다이아 반지를 안전하게 닦으려면 단단한 보석보다 프롱과 난집 상태를 먼저 봐야 합니다. 미지근한 비눗물과 부드러운 솔을 쓰는 순서, 헹굼·건조 방법과 피해야 할 세척제를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="옐로우골드 다이아 반지 한 개와 미지근한 비눗물, 부드러운 칫솔과 흰색 천으로 준비한 세척 도구"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
