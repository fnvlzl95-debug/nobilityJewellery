<script setup lang="ts">
import { siteConfig } from '~/config/site'
import { buildBreadcrumbJsonLd } from '~/utils/seo'

const pagePath = '/guide/platinum-vs-white-gold-difference'
const pageTitle = '백금·화이트골드 차이: 가격·무게·변색·예물 선택 | 귀족'
const pageDescription = '백금(플래티넘)과 화이트골드는 색·무게·관리·가격이 달라요. 소재 차이부터 재도금, 예물 반지를 고를 때 보면 좋은 기준까지 정리했습니다.'
const ogImage = `${siteConfig.url}/Image/guide/platinum-white-gold.webp`
const publishedAt = '2026-06-03'
const updatedAt = '2026-09-05'
const faqItems = [
  {
    question: '백금이 화이트골드보다 무조건 좋나요?',
    answer: '더 좋고 나쁨이 아니라 성격이 달라요. 변색·묵직함은 백금, 가벼움·합리적 가격·디자인 폭은 화이트골드가 강점입니다.',
  },
  {
    question: '화이트골드는 왜 누렇게 변하나요?',
    answer: '표면 로듐 도금이 닳으면 아래 금색이 비쳐서예요. 재도금하면 다시 흰빛으로 돌아옵니다.',
  },
  {
    question: '예물은 어떤 걸 많이 하나요?',
    answer: '예산·취향에 따라 갈려요. 가볍고 합리적인 화이트골드를 많이 찾으시고, 변색 없이 오래 쓰고 싶으면 백금을 고르십니다.',
  },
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
        { name: '백금 화이트골드 차이', path: pagePath },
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
        dateModified: updatedAt,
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
    category="선택"
    keyword="백금 화이트골드 차이"
    inquiry-type="custom"
    inquiry-topic="예물 반지 소재 상담"
    title="백금·화이트골드 차이: 가격·무게·변색·예물 선택"
    lead="둘 다 은백색이라 헷갈리지만, 백금(플래티넘)과 화이트골드는 소재 자체가 달라요. 색·무게·관리·가격이 달라서, 예물 반지를 고를 때 어떤 점을 보면 좋은지 정리했습니다."
    :published-at="publishedAt"
    :updated-at="updatedAt"
    hero-image="/Image/guide/platinum-white-gold.webp"
    hero-alt="백금과 화이트골드 반지 비교"
    :quick-answers="[
      '백금은 그 자체로 은백색, 화이트골드는 금에 로듐 도금을 한 거예요.',
      '화이트골드는 시간이 지나면 도금이 닳아 재도금이 필요할 수 있어요.',
      '예산·관리 편의·착용감에 따라 선택이 갈립니다.'
    ]"
    :sections="[
      {
        title: '무엇이 다를까 — 소재부터',
        paragraphs: ['백금(플래티넘)은 원래 은백색인 금속이고, 화이트골드는 노란 금에 다른 금속을 섞어 흰빛을 내고 표면에 로듐 도금을 입힌 거예요. 그래서 새것일 땐 비슷해 보여도 시간이 지나면 차이가 납니다.'],
        bullets: ['백금 — 본래 은백색이라 변색이 거의 없어요', '화이트골드 — 금 + 로듐 도금으로, 도금이 닳을 수 있어요', '겉보기 — 새것은 비슷, 오래되면 화이트골드가 누렇게 비칠 수 있어요']
      },
      {
        title: '무게·관리·착용감',
        paragraphs: ['백금은 밀도가 높아 같은 크기여도 묵직하고, 변색이 적어 관리가 편한 편이에요. 화이트골드는 가볍고 가격이 합리적이지만, 로듐 도금이 닳으면 재도금으로 흰빛을 되살려야 할 수 있습니다.'],
        bullets: ['무게 — 백금이 더 묵직, 화이트골드는 가벼워요', '관리 — 백금은 변색이 적고, 화이트골드는 주기적 재도금', '흠집 — 둘 다 생기지만 백금은 닳아도 금속 자체가 그대로예요']
      },
      {
        title: '예물로 고를 때 — 선택 기준',
        paragraphs: ['변색 걱정 없이 오래 끼고 싶고 묵직한 느낌을 좋아하면 백금, 가볍고 합리적인 예산에 디자인 선택폭을 원하면 화이트골드가 잘 맞아요. 화이트골드는 재도금 주기를 미리 알아두면 관리가 수월합니다.'],
        bullets: ['백금 — 변색 적고 묵직, 관리 간편(대신 가격이 높아요)', '화이트골드 — 가볍고 합리적, 디자인이 다양(재도금 필요)', '알레르기·예산 — 함께 고려하면 후회가 적어요']
      }
    ]"
    :cautions="[
      '화이트골드는 사용하면서 로듐 도금이 닳아 누렇게 비칠 수 있고, 이때 재도금이 필요해요.',
      '같은 디자인이라도 소재에 따라 가격·무게가 달라집니다.'
    ]"
    :faq-items="faqItems"
    :sources="[
      {
        label: 'GIA 반지 금속 선택 가이드',
        url: 'https://4cs.gia.edu/en-us/blog/best-ring-material-everyday-wear/',
        note: '플래티넘·화이트골드의 무게, 도금과 관리 특성'
      },
      {
        label: 'GIA 플래티넘 소재 안내',
        url: 'https://4cs.gia.edu/en-us/blog/platinum-a-metal-fit-for-kings/',
        note: '플래티넘의 자연스러운 흰색과 소재 특성'
      }
    ]"
    :related-links="[
      { to: '/wedding', label: '종로 결혼예물 상담·가격·맞춤제작', description: '예산과 일정에 맞춰 예물 반지 소재를 상담하세요' },
      { to: '/guide/white-gold-discoloration-care', label: '화이트골드 변색 관리', description: '재도금 기준 보기' },
      { to: '/contact', label: '문의하기', description: '소재·예물 상담' }
    ]"
  >
    <template #hero-summary>
      <section class="metal-summary" aria-labelledby="metal-summary-title">
        <h2 id="metal-summary-title">색은 비슷하지만 소재와 관리법은 다릅니다</h2>
        <p>화이트골드는 금 합금에 로듐 도금을 하는 경우가 많고, 백금(플래티넘)은 금과 다른 자연 은백색 금속입니다.</p>

        <p id="metal-scroll-help" class="metal-scroll-help">표를 좌우로 밀거나 표에 초점을 맞춰 방향키로 읽어보세요.</p>
        <div class="metal-table-wrap" role="region" aria-label="화이트골드와 백금 핵심 비교표" aria-describedby="metal-scroll-help" tabindex="0">
          <table>
            <caption>화이트골드와 백금 핵심 비교</caption>
            <thead>
              <tr>
                <th scope="col">비교 기준</th>
                <th scope="col">화이트골드</th>
                <th scope="col">백금(플래티넘)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">소재</th>
                <td>금에 다른 금속을 섞은 합금</td>
                <td>금과 다른 백금족 금속</td>
              </tr>
              <tr>
                <th scope="row">무게감</th>
                <td>같은 크기라면 비교적 가벼움</td>
                <td>밀도가 높아 더 묵직함</td>
              </tr>
              <tr>
                <th scope="row">표면색</th>
                <td>로듐 도금이 닳으면 따뜻한 바탕색이 보일 수 있음</td>
                <td>소재 자체가 은백색</td>
              </tr>
              <tr>
                <th scope="row">관리</th>
                <td>상태에 따라 재도금</td>
                <td>광택·표면 마감으로 관리</td>
              </tr>
              <tr>
                <th scope="row">가격</th>
                <td>순도·중량·디자인·도금에 따라 견적</td>
                <td>중량·순도·가공 난이도에 따라 견적</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </GuideArticleView>
</template>

<style scoped>
.metal-summary {
  margin: 8px 0 28px;
  padding: 24px 0;
  border-top: 1px solid rgba(201, 162, 39, 0.7);
  border-bottom: 1px solid rgba(201, 162, 39, 0.28);
}

.metal-summary h2 {
  margin: 0 0 10px;
  color: #d4b44a;
  font-size: clamp(20px, 4vw, 28px);
  line-height: 1.4;
}

.metal-summary > p {
  margin: 0 0 20px;
  color: rgba(245, 240, 230, 0.86);
  font-size: 15px;
  line-height: 1.75;
}

.metal-table-wrap {
  overflow-x: auto;
  scroll-margin-block: 100px;
}

.metal-table-wrap:focus-visible {
  outline: 2px solid #d4b44a;
  outline-offset: 4px;
}

.metal-summary > .metal-scroll-help {
  color: #d4b44a;
  font-size: 14px;
  margin-bottom: 12px;
}

@media (min-width: 720px) {
  .metal-scroll-help { display: none; }
}

.metal-summary table {
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
}

.metal-summary caption {
  margin-bottom: 10px;
  color: rgba(245, 240, 230, 0.62);
  font-size: 12px;
  text-align: left;
}

.metal-summary th,
.metal-summary td {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.1);
  text-align: left;
  vertical-align: top;
}

.metal-summary thead th {
  color: rgba(245, 240, 230, 0.68);
  font-size: 12px;
}

.metal-summary tbody th {
  width: 92px;
  color: #d4b44a;
  font-size: 13px;
}

.metal-summary td {
  color: rgba(245, 240, 230, 0.84);
  font-size: 13px;
  line-height: 1.65;
}
</style>
