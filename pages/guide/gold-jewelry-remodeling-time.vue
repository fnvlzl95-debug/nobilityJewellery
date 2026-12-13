<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/gold-jewelry-remodeling-time'
const pageTitle = '금 리폼 기간, 디자인 확정부터 새 반지·목걸이 수령까지 | 귀족'
const pageDescription = '금 리폼 기간을 상담, 기존 금·보석 확인, 디자인 확정, 제작, 세팅, 마감과 검수 단계로 나누고 희망 수령일에 맞춰 확인할 일정을 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/gold-jewelry-remodeling-time-hero.webp`
const publishedAt = '2026-08-02'

const faqItems = [
  {
    question: '금 리폼 기간은 보통 얼마나 걸리나요?',
    answer: '제품 종류, 디자인 방식, 기존 금과 보석의 상태, 추가 소재 수급, 세팅과 마감 범위에 따라 달라 일률적인 기간으로 정하기 어렵습니다. 상담일이 아니라 디자인과 작업 범위가 확정된 날을 제작 시작일로 보고 예상 완료일을 확인하는 것이 정확합니다.',
  },
  {
    question: '금제품을 맡긴 날부터 제작 기간이 시작되나요?',
    answer: '바로 시작되지 않을 수 있습니다. 순도·중량과 보석 상태를 확인하고 새 디자인, 호수, 체인 길이, 마감, 각인, 정산 방식을 모두 확정해야 실제 제작 일정이 잡힙니다.',
  },
  {
    question: '기존 금을 그대로 녹여 만들면 더 빨리 끝나나요?',
    answer: '항상 그렇지는 않습니다. 기존 제품을 직접 재료로 사용할지 금액으로 정산하고 새 금으로 제작할지는 업체의 공정과 제품 상태에 따라 다릅니다. 분리, 분석, 정련 또는 보석 탈착이 필요하면 오히려 확인 단계가 늘 수 있습니다.',
  },
  {
    question: '제작 중 디자인을 바꾸면 수령일도 달라지나요?',
    answer: 'CAD나 모형 승인 전의 수정과 주조 이후의 변경은 영향이 다릅니다. 주조 이후 폭, 두께, 보석 크기처럼 구조를 바꾸면 재제작이 필요할 수 있으므로 변경 가능 시점과 추가 일정을 먼저 확인해야 합니다.',
  },
  {
    question: '금 리폼 제품을 받을 때 무엇을 확인해야 하나요?',
    answer: '반지 호수나 목걸이 길이, 잠금장치, 보석 흔들림, 표면 마감, 각인, 최종 중량과 기존 금 정산 내역을 확인하세요. 수정이 필요할 때 예상되는 추가 기간과 사후 수리 기준도 함께 받는 것이 좋습니다.',
  },
]

const quickAnswers = [
  '금 리폼 기간은 제품을 맡긴 날보다 디자인·소재·보석·마감이 모두 확정된 날을 기준으로 확인해야 합니다.',
  '기존 제품 확인, 디자인 또는 CAD, 주조·세공, 보석 세팅, 마감·검수 중 어떤 단계가 포함되는지에 따라 일정이 달라집니다.',
  '기념일이나 선물 날짜가 있다면 희망일만 말하지 말고 시안 승인일, 제작 완료일, 수령·수정 여유일을 나눠 확인하세요.',
]

const sections = [
  {
    title: '금 리폼 기간은 상담일이 아니라 사양 확정일부터 보세요',
    paragraphs: [
      '금 리폼은 오래된 제품을 맡긴 즉시 제작이 시작되는 작업이 아닙니다. 먼저 14K·18K 등 순도와 중량, 납땜 흔적, 보석의 종류와 손상 여부를 확인하고 어떤 부분을 재사용할지 결정해야 합니다. 이 확인이 끝나야 새 제품에 필요한 재료와 공정을 계산할 수 있습니다.',
      '따라서 상담할 때는 접수일, 디자인 확정일, 제작 시작일, 예상 완료일을 구분해 기록하는 편이 좋습니다. 참고 사진만 전달한 상태와 폭·두께·호수·마감까지 승인한 상태는 일정의 출발점이 다릅니다.',
    ],
    bullets: [
      '기존 금제품의 순도와 중량 확인',
      '보석 탈착·재사용 가능 여부 확인',
      '새 제품의 종류, 호수 또는 길이 확정',
      '폭, 두께, 표면 마감과 각인 문구 확정',
      '기존 금 정산 방식과 추가 금 사용 여부 확정',
    ],
  },
  {
    title: '기존 금과 보석 확인에서 일정 차이가 생깁니다',
    paragraphs: [
      '겉모양이 비슷한 금반지라도 내부가 비어 있는 중공 구조인지, 여러 부속을 납땜한 제품인지, 다른 금속이 섞여 있는지에 따라 분리와 확인 과정이 달라집니다. 각인만으로 판단하기 어려운 제품은 실제 성분과 중량을 확인한 뒤 작업 가능 여부를 정합니다.',
      '다이아몬드나 유색 보석을 살리는 리폼이라면 탈착 전후 상태도 기록해야 합니다. 모서리가 깨졌거나 표면 처리가 민감한 보석은 새 난집 설계와 세팅 방법을 다시 정해야 하므로 단순 금 리폼보다 검토 단계가 길어질 수 있습니다.',
    ],
    bullets: [
      '중공·솔리드 구조와 납땜 부위',
      '금 이외 부속과 도금 여부',
      '보석의 가로·세로·높이 실측',
      '깨짐, 마모, 기존 세팅 흔적',
      '직접 재사용과 금액 정산 중 적용 방식',
    ],
  },
  {
    title: '디자인 확정과 CAD·모형 승인도 제작 일정입니다',
    paragraphs: [
      '기존 틀을 활용하는 디자인과 새로 모델링하는 맞춤 디자인은 준비 단계가 다릅니다. 맞춤 리폼은 참고 이미지를 그대로 복제하는 것이 아니라 보석 크기와 착용 호수에 맞춰 폭, 두께, 난집 높이와 구조를 다시 설계해야 합니다.',
      'CAD 화면이나 왁스 모형을 확인하는 방식이라면 승인 전 수정 횟수와 회신 속도도 전체 일정에 영향을 줍니다. GIA의 주얼리 CAD·CAM 교육 자료도 비용, 시간, 크기, 스타일과 제조 방식을 설계 제약 조건으로 다룹니다. 빠른 결정을 위해서는 바꾸고 싶은 요소를 한 번에 정리해 전달하는 것이 좋습니다.',
    ],
    bullets: [
      '기존 디자인 변형인지 완전 맞춤 설계인지',
      'CAD 또는 모형 확인 단계가 있는지',
      '수정 요청을 언제까지 할 수 있는지',
      '최종 승인 뒤 구조 변경이 가능한지',
      '승인 지연 시 수령일이 어떻게 바뀌는지',
    ],
  },
  {
    title: '주조·세공·세팅·마감·검수를 한 묶음으로 계산하세요',
    paragraphs: [
      '디자인이 확정되면 모형 제작, 주조, 표면 정리, 조립, 보석 세팅, 연마와 품질 확인이 이어집니다. GIA가 소개한 주얼리 제조 과정도 CAD, 왁스, 주조, 세팅, 최종 폴리싱과 품질 관리를 서로 다른 단계로 구분합니다.',
      '완성품이 눈에 보이는 시점과 바로 수령 가능한 시점도 다를 수 있습니다. 도금, 무광 마감, 각인, 체인 연결이나 잠금장치 조정이 남아 있다면 최종 검수 후에 수령일이 확정됩니다.',
    ],
    bullets: [
      '모형 또는 제작 데이터 준비',
      '주조 후 기포·형태 확인과 세공',
      '부속 조립과 보석 세팅',
      '유광·무광·도금·각인 마감',
      '호수, 길이, 잠금, 보석 흔들림 최종 검수',
    ],
    image: {
      src: '/Image/guide/gold-remodeling-production-stages.webp',
      alt: '낡은 금반지부터 왁스 모형, 주조 반지와 완성 반지까지 금 리폼 제작 단계',
      caption: '금 리폼 일정은 디자인 승인 뒤에도 모형, 주조, 세공, 마감과 검수 단계를 거쳐야 완성됩니다.',
    },
  },
  {
    title: '수령일이 늦어질 수 있는 조건을 먼저 확인하세요',
    paragraphs: [
      '제작 중 가장 큰 일정 변수는 사양 변경과 추가 재료입니다. 승인 뒤 반지 폭이나 보석 배치를 바꾸거나, 기존 보석과 맞는 보조석을 새로 찾아야 하면 앞 단계로 돌아갈 수 있습니다. 체인이나 특수 잠금장치처럼 별도 부속이 필요한 경우도 수급 일정을 확인해야 합니다.',
      '명절, 결혼 성수기처럼 작업이 몰리는 시기에는 같은 디자인도 접수 순서에 따라 완료일이 달라질 수 있습니다. 급한 날짜가 있다면 단순히 빠른 제작을 요청하기보다 생략되는 확인 단계가 없는지, 수정 여유일까지 확보되는지 확인하세요.',
    ],
    bullets: [
      '최종 승인 후 폭·두께·호수·배치 변경',
      '맞는 크기와 색의 보조석 추가 수급',
      '기존 보석의 손상 발견과 난집 재설계',
      '특수 체인·잠금장치·부속 주문',
      '성수기 작업량과 택배 수령 일정',
    ],
  },
  {
    title: '희망 수령일은 세 날짜로 나눠 약속하세요',
    paragraphs: [
      '선물이나 기념일에 맞추려면 최종 사용일 하나만 전달하지 말고 시안 확정일, 제작 완료 목표일, 실제 수령일을 나눠 정하는 것이 좋습니다. 택배보다 방문 수령이 필요한지, 첫 착용 전에 호수나 길이를 다시 확인할 시간도 필요한지 함께 계산하세요.',
      '접수증이나 제작 확인서에는 맡긴 제품과 보석 수, 중량, 확정 디자인, 마감, 각인, 예상 완료일을 남기세요. 수령할 때는 주문 내용과 완성 상태를 대조하고 수정이 필요하면 추가 작업 기간을 다시 확인해야 합니다.',
    ],
    bullets: [
      '디자인·사양 최종 승인 날짜',
      '공방 제작 완료 목표 날짜',
      '방문 또는 택배 실제 수령 날짜',
      '기념일 전 착용·수정 여유 날짜',
      '일정 변경 연락 방법과 사후 수리 기준',
    ],
  },
]

const cautions = [
  '금 리폼 기간은 제품과 공방의 실제 공정에 따라 달라지므로 상담 전에 특정 일수를 확정값으로 가정하지 마세요.',
  '기존 금을 그대로 녹여 새 제품에 쓰는지, 금액으로 정산한 뒤 새 재료로 제작하는지 반드시 구분해 확인하세요.',
  '오래된 보석은 탈착 과정에서 상태가 드러날 수 있으므로 작업 전 사진과 보석 개수, 손상 여부를 기록하는 것이 좋습니다.',
]

const relatedLinks = [
  { to: '/guide/gold-jewelry-remodeling-cost', label: '금 리폼 비용', description: '기존 금 정산과 제작비 항목을 확인하세요' },
  { to: '/guide/diamond-ring-resetting-cost', label: '다이아 반지 리세팅 비용', description: '기존 보석 재사용 견적 기준을 비교하세요' },
  { to: '/custom', label: '주문제작 안내', description: '디자인 상담과 제작 접수 방법을 확인하세요' },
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
        { name: '금 리폼 기간', path: pagePath },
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
      { label: '귀족 · 리폼과 제작 순서', url: 'https://noblessegold.com/custom', note: '기존 제품의 상태와 바꾸려는 사양을 확인한 뒤 일정을 정합니다.' },
    ]"
    category="기간"
    keyword="금 리폼 기간"
    inquiry-type="custom"
    inquiry-topic="금 리폼 기간 상담"
    title="금 리폼 기간, 디자인 확정부터 새 반지·목걸이 수령까지"
    lead="금 리폼 기간은 오래된 금제품을 맡긴 날만으로 계산하기 어렵습니다. 기존 금과 보석 확인, 디자인 확정, 주조·세공, 세팅, 마감과 검수 중 어떤 단계가 필요한지 구분해야 실제 수령 일정을 정확하게 잡을 수 있습니다."
    :published-at="publishedAt"
    :hero-image="ogImage"
    hero-alt="오래된 금반지와 펜던트, 일정표와 캘리퍼로 확인하는 금 리폼 기간"
    :quick-answers="quickAnswers"
    :sections="sections"
    :cautions="cautions"
    :faq-items="faqItems"
    :related-links="relatedLinks"
  />
</template>
