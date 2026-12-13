<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/necklace-clasp-types'
const pageTitle = '목걸이 잠금장치 종류, 스프링링·랍스터·토글 차이 | 귀족'
const pageDescription = '목걸이 잠금장치 종류를 스프링링·랍스터·토글·박스·배럴형별 구조와 조작성, 목걸이 중량, 교체·수리 기준으로 비교했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/necklace-clasp-types-hero.webp`
const publishedAt = '2026-07-20'

const faqItems = [
  {
    question: '가장 안전한 목걸이 잠금장치 종류는 무엇인가요?',
    answer: '안전성은 장치 명칭 하나로 결정되지 않습니다. 목걸이 중량에 맞는 크기와 소재인지, 레버와 스프링이 즉시 복귀하는지, 연결 고리가 벌어지거나 닳지 않았는지를 함께 확인해야 합니다. 무거운 목걸이는 잠금 본체와 양쪽 연결부가 모두 충분히 견고해야 합니다.',
  },
  {
    question: '스프링링과 랍스터 잠금장치는 어떻게 다른가요?',
    answer: '스프링링은 원형 몸체 안의 작은 레버를 당겨 여는 구조라 가볍고 섬세한 체인에 많이 쓰입니다. 랍스터는 집게처럼 열리는 몸체가 있어 손으로 잡기 쉽고 입구가 비교적 분명하지만, 실제 편의성과 강도는 제품 크기와 스프링 상태에 따라 달라집니다.',
  },
  {
    question: '자석 잠금장치를 무거운 목걸이에 사용해도 되나요?',
    answer: '자석의 크기와 결합력, 당겨지는 방향에 따라 유지력이 다르므로 무게만 보고 판단하면 안 됩니다. 펜던트를 포함한 완성품을 실제로 흔들고 당겨 쉽게 분리되지 않는지 확인하고, 고가이거나 무거운 제품은 보조 체인 같은 이중 안전 구조도 검토하세요.',
  },
  {
    question: '기존 잠금장치를 다른 종류로 교체할 수 있나요?',
    answer: '대부분은 연결 고리와 끝단 구조가 맞으면 교체를 검토할 수 있습니다. 다만 새 잠금장치의 고리 폭, 소재와 색, 전체 중량, 납땜 시 열에 민감한 장식 유무를 확인해야 하며 교체 후 목걸이 균형이 달라질 수도 있습니다.',
  },
  {
    question: '잠금장치가 저절로 열리는 이유는 무엇인가요?',
    answer: '내부 스프링의 탄성 저하, 레버 변형, 입구 틈, 연결 고리 마모, 이물질 때문에 완전히 닫히지 않을 수 있습니다. 레버를 놓았을 때 바로 제자리로 돌아오지 않거나 틈이 보이면 착용을 멈추고 점검받는 편이 안전합니다.',
  },
]

const quickAnswers = [
  '목걸이 잠금장치 종류는 모양뿐 아니라 목걸이 총중량, 여닫는 손의 편의성, 연결 고리의 마모까지 함께 비교해야 합니다.',
  '스프링링은 작고 가벼운 체인에, 랍스터는 잡기 쉬운 구조가 필요한 일상용 체인에 자주 사용되지만 크기와 제작 상태가 더 중요합니다.',
  '레버 복귀가 느리거나 입구에 틈이 보이면 계속 착용하지 말고 잠금장치와 양쪽 연결부를 함께 점검하세요.',
]

const sections = [
  {
    title: '잠금장치는 본체와 연결부를 함께 봐야 합니다',
    paragraphs: [
      '목걸이 잠금장치는 열고 닫는 본체만을 뜻하는 것처럼 보이지만 실제 고정력은 레버, 내부 스프링, 맞물리는 고리, 체인과 이어지는 연결 링이 함께 만듭니다. 본체가 멀쩡해도 작은 연결 링이 벌어지거나 끝단이 닳으면 목걸이가 빠질 수 있습니다.',
      '매장에서 종류를 비교할 때는 잠금장치를 세 번 이상 여닫아 레버가 즉시 복귀하는지 확인하세요. 반대편 고리가 입구에 여유 있게 들어가는지, 닫힌 뒤 틈이 남지 않는지, 목 뒤에서 손끝만으로 조작할 수 있는지도 실제 착용 조건에서 살펴보는 것이 좋습니다.',
    ],
    bullets: [
      '잠금 본체: 변형, 틈, 마찰 자국 확인',
      '레버와 스프링: 놓는 즉시 끝까지 복귀하는지 확인',
      '맞물림 고리: 잠금 입구에 무리 없이 들어가는 크기인지 확인',
      '연결 링: 벌어짐, 납땜 상태와 마모 확인',
    ],
  },
  {
    title: '스프링링과 랍스터의 구조 차이',
    paragraphs: [
      '스프링링은 원형 관 안에 움직이는 부품과 스프링이 들어 있고 작은 레버를 당기면 원의 일부가 열립니다. 크기가 작아 가는 체인과 자연스럽게 어울리지만 손톱이 짧거나 손가락 움직임이 불편하면 작은 레버를 잡기 어려울 수 있습니다.',
      '랍스터 또는 붕어고리형 잠금장치는 집게 모양 몸체의 레버를 눌러 입구를 엽니다. 잡을 면적과 입구가 비교적 커서 일상적으로 여닫기 편하지만, 큰 몸체가 아주 가는 체인과 시각적으로 맞지 않거나 목 뒤에서 한쪽으로 무게가 쏠릴 수 있어 완성품 균형을 확인해야 합니다.',
    ],
    bullets: [
      '스프링링: 원형 몸체, 작은 레버, 섬세한 체인과 조화',
      '랍스터: 집게형 몸체, 비교적 넓은 조작 면적',
      '공통 점검: 입구 틈과 스프링 복귀 속도',
      '선택 기준: 손 조작성과 체인 굵기의 균형',
    ],
  },
  {
    title: '토글과 박스형 잠금장치의 특징',
    paragraphs: [
      '토글은 막대 부품을 큰 원형 고리 안으로 통과시킨 뒤 가로로 걸어 고정합니다. 장식 자체가 디자인 요소가 되고 한 손으로도 비교적 쉽게 조작할 수 있지만, 체인이 느슨해져 막대가 고리 방향과 나란해지면 빠질 가능성이 있으므로 막대 길이와 고리 크기의 차이가 충분해야 합니다.',
      '박스형은 얇은 혀 부품을 상자 모양 본체 안으로 밀어 넣어 걸쇠가 맞물리는 구조입니다. 넓은 목걸이나 팔찌 끝단을 정돈되게 연결할 수 있고 옆면 보조 잠금이 추가되기도 합니다. 혀 부품이 휘거나 탄성이 약해지면 클릭감이 줄어들 수 있어 억지로 눌러 맞추지 않는 편이 좋습니다.',
    ],
    bullets: [
      '토글: 막대 길이와 링 지름의 차이 확인',
      '토글: 착용 중 체인이 충분히 당겨져 고정되는 디자인인지 확인',
      '박스형: 혀 부품의 직진 상태와 걸림감 확인',
      '박스형: 보조 안전장치와 측면 마모 확인',
    ],
  },
  {
    title: '배럴형과 자석형은 결합 방식을 확인하세요',
    paragraphs: [
      '배럴형 잠금장치는 원통형 양쪽 부품을 돌려 나사처럼 체결하는 방식이 많습니다. 표면이 매끄럽고 체인 선과 자연스럽게 이어지지만 목 뒤에서 여러 번 돌려 잠그기 어렵게 느껴질 수 있으며, 나사산이 비뚤게 맞물리면 끝까지 잠기지 않습니다.',
      '자석형은 양쪽 부품이 가까워지면 자력으로 결합되어 손 조작이 간단합니다. 다만 옆으로 미끄러지는 힘과 정면으로 당기는 힘에 대한 유지력이 다를 수 있고 제품마다 결합력이 크게 다릅니다. 이름만 보고 선택하지 말고 완성된 목걸이 무게로 착용 테스트를 해야 합니다.',
    ],
    bullets: [
      '배럴형: 나사산 마모와 끝까지 체결되는지 확인',
      '배럴형: 목 뒤에서 돌려 잠글 수 있는지 직접 시험',
      '자석형: 당김과 비틀림 방향을 바꿔 유지력 확인',
      '자석형: 고가 제품은 보조 안전 구조 검토',
    ],
  },
  {
    title: '목걸이 무게와 손 조작성에 맞춰 고르세요',
    paragraphs: [
      '잠금장치 크기는 체인 폭만이 아니라 펜던트를 포함한 목걸이 총중량에 맞춰야 합니다. 지나치게 작은 잠금은 연결부에 부담이 집중될 수 있고, 반대로 큰 잠금은 목 뒤에서 앞으로 돌아오거나 가는 체인의 실루엣을 해칠 수 있습니다.',
      '매일 직접 착용한다면 손 조작성도 중요한 기준입니다. 레버를 잡는 면적, 맞물림 고리의 크기, 장갑이나 긴 손톱을 사용했을 때의 편의성을 확인하세요. 디자인이 마음에 들어도 매번 다른 사람의 도움이 필요하면 실제 사용 빈도가 낮아질 수 있습니다.',
    ],
    bullets: [
      '펜던트를 포함한 완성 목걸이 총중량',
      '체인 폭과 잠금장치 크기의 시각적 균형',
      '한 손 또는 목 뒤에서 여닫는 난이도',
      '잠금 후 앞쪽으로 돌아오는 무게 쏠림',
      '연결 고리와 끝단 부품의 실제 치수',
    ],
  },
  {
    title: '교체 전에는 잠금 본체보다 마모 범위를 봅니다',
    paragraphs: [
      '잠금장치가 헐거울 때 본체만 교체하면 끝나는 경우도 있지만, 맞물림 고리와 연결 링이 함께 얇아졌다면 주변 부품까지 정비해야 합니다. 레버가 복귀하지 않는 문제는 내부 스프링이나 오염 때문일 수 있고, 입구가 벌어진 상태는 몸체 변형까지 확인해야 합니다.',
      '교체 상담에는 목걸이 전체 사진과 잠금 양쪽의 확대 사진을 준비하세요. 14K·18K·은 같은 소재, 색상, 체인 중량과 원하는 조작 방식을 알려주면 크기와 비용을 비교하기 쉽습니다. 열에 민감한 진주나 접착 장식이 가까이 있다면 납땜 가능 여부도 먼저 확인해야 합니다.',
    ],
    bullets: [
      '레버를 놓아도 완전히 닫히지 않으면 착용 중단',
      '잠금 본체와 양쪽 연결 링의 마모를 함께 촬영',
      '소재·색상·크기와 목걸이 총중량 기록',
      '진주·접착 장식 등 열에 민감한 부분 확인',
      '교체 후 당김 테스트와 조작감 확인',
    ],
    image: {
      src: '/Image/guide/necklace-clasp-repair-inspection.webp',
      alt: '주얼리 작업자가 확대경과 핀셋으로 목걸이 랍스터 잠금장치와 연결 고리를 점검하는 모습',
      caption: '잠금 본체만 보지 말고 체인과 이어지는 작은 연결 고리의 벌어짐과 마모까지 함께 확인하세요.',
    },
  },
]

const cautions = [
  '유통 현장에서는 비슷한 잠금 부품을 서로 다른 별칭으로 부르기도 합니다. 주문할 때는 앞뒤 사진과 열린 상태, 실측 크기를 확인하세요.',
  '레버 복귀가 느리거나 닫힌 입구에 틈이 보이면 임시로 구부려 사용하지 말고 착용을 중단하세요.',
  '새 잠금장치가 튼튼해도 기존 연결 링과 체인 끝단이 마모됐다면 전체 고정력은 개선되지 않을 수 있습니다.',
]

const relatedLinks = [
  { to: '/guide/necklace-chain-types-guide', label: '목걸이 체인 종류', description: '체인 링크 구조와 착용감 비교' },
  { to: '/guide/necklace-bracelet-chain-repair', label: '목걸이 잠금장식 수리', description: '끊어짐과 연결부 수리 기준' },
  { to: '/custom', label: '목걸이 주문제작', description: '체인과 잠금장치 맞춤 상담' },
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
        { name: '목걸이 잠금장치 종류', path: pagePath },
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
    source-note="소재와 관리에 관한 기준은 아래 자료에서 확인할 수 있습니다. 귀족의 작업 범위와 견적, 소요 기간은 제품 상태와 상담 시점에 따라 달라집니다."
    :sources="[
      { label: 'Jewelers of America · 수리 전 점검', url: 'https://www.jewelers.org/find-a-jeweler/repair-care/repair/', note: '장신구의 마모와 수리 전 확인할 사항을 설명합니다. 잠금장식의 규격과 교체 범위는 실물을 보며 정합니다.' },
    ]"
    category="선택"
    keyword="목걸이 잠금장치 종류"
    inquiry-type="repair"
    inquiry-topic="목걸이 잠금장치 교체와 수리"
    title="목걸이 잠금장치 종류, 스프링링·랍스터·토글 차이"
    lead="목걸이 잠금장치 종류는 여닫는 방식과 손 조작성, 체인 무게를 견디는 구조가 다릅니다. 스프링링·랍스터·토글·박스·배럴형의 특징과 교체 전 점검할 연결부를 정리했습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="스프링링·랍스터·토글·박스·배럴형으로 구조가 다른 다섯 가지 금 목걸이 잠금장치"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
