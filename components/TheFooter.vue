<script setup lang="ts">
import { siteConfig } from '~/config/site'

const route = useRoute()
const pagePhoneEnabled = usePagePhoneEnabled()
const { trackPhoneClick } = useGtag()
const handleFooterPhoneClick = () => trackPhoneClick(
  route.path === '/' ? 'home' : route.path.split('/').filter(Boolean).join('_'),
  { placement: 'footer', intent: 'call', destination: `tel:${siteConfig.phone}` },
)

const footerLinks = [
  { to: '/', label: '홈' },
  { to: '/gallery', label: '갤러리' },
  { to: '/baby-gold', label: '돌반지' },
  { to: '/couple-ring', label: '커플링' },
  { to: '/wedding', label: '결혼예물' },
  { to: '/buy-gold', label: '금 매입' },
  { to: '/wholesale', label: '도매 안내' },
  { to: '/custom', label: '주문제작' },
  { to: '/repair', label: '수리/AS' },
  { to: '/guide', label: '주얼리 가이드' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: '문의하기' }
]
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <NuxtLink to="/" class="footer-brand" prefetch-on="interaction">귀족</NuxtLink>
        <div class="footer-nav">
          <NuxtLink
            v-for="link in footerLinks"
            prefetch-on="interaction"
            :key="link.to"
            :to="link.to"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
      </div>
      <div class="footer-info">
        <span>종로3가 금은방 귀족 | {{ siteConfig.address.full }}<template v-if="pagePhoneEnabled"> | 전화 <a :href="`tel:${siteConfig.phone}`" class="footer-tel store-phone-number" @click="handleFooterPhoneClick">{{ siteConfig.phone }}</a></template></span>
        <span>대표: {{ siteConfig.representative }} | 사업자등록번호: {{ siteConfig.businessNumber }}</span>
      </div>
      <div class="footer-bottom">
        <span class="copyright">© 2026 귀족. All rights reserved.</span>
          <NuxtLink to="/privacy" class="privacy-link" prefetch-on="interaction">개인정보처리방침</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #15110f;
  padding: 48px clamp(20px, 5vw, 60px);
  border-top: 1px solid rgba(245, 240, 230, 0.05);
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(245, 240, 230, 0.05);
}

.footer-brand {
  font-size: 20px;
  font-weight: 700;
  color: #f5f0e6;
  text-decoration: none;
  letter-spacing: 0.1em;
}

.footer-nav {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-nav a {
  font-size: clamp(13px, 2vw, 15px);
  color: rgba(245, 240, 230, 0.5);
  text-decoration: none;
  transition: color 0.3s;
}

.footer-nav a:hover {
  color: #f5f0e6;
}

.footer-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.footer-info span {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
}

.footer-tel {
  color: inherit;
  text-decoration: none;
}

.footer-tel:hover {
  color: #f5f0e6;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.copyright {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
}

.privacy-link {
  font-size: 12px;
  color: rgba(245, 240, 230, 0.65);
  text-decoration: none;
}

.privacy-link:hover {
  color: #f5f0e6;
}
</style>
