<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { siteConfig } from '~/config/site'

const route = useRoute()
const { trackPhoneClick } = useGtag()

const currentPage = computed(() => {
  const path = route.path.split('/').filter(Boolean)[0] || 'home'
  return path
})

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 80
}

let desktopMenu: MediaQueryList | undefined
const closeOnDesktop = (event: MediaQueryListEvent) => {
  if (event.matches) isMenuOpen.value = false
}

onMounted(() => {
  desktopMenu = window.matchMedia('(min-width: 769px)')
  desktopMenu.addEventListener('change', closeOnDesktop)
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  desktopMenu?.removeEventListener('change', closeOnDesktop)
  window.removeEventListener('scroll', handleScroll)
})

const toggleButtonRef = ref<HTMLButtonElement | null>(null)
const menuDialog = ref<HTMLElement | null>(null)
useModalFocus(isMenuOpen, menuDialog, () => { isMenuOpen.value = false })

const mobileLinks = [
  { to: '/', label: '홈', key: 'home' },
  { to: '/custom', label: '주문제작', key: 'custom' },
  { to: '/repair', label: '수리·AS', key: 'repair' },
  { to: '/couple-ring', label: '커플링', key: 'couple-ring', mobileOnly: true },
  { to: '/wholesale', label: '도매 상담', key: 'wholesale', mobileOnly: true },
  { to: '/gallery', label: '갤러리', key: 'gallery' },
  { to: '/guide', label: '가이드', key: 'guide' },
  { to: '/buy-gold', label: '금 매입', key: 'buy-gold' },
  { to: '/faq', label: 'FAQ', key: 'faq' },
  { to: '/contact', label: '문의하기', key: 'contact' }
]
const navLinks = mobileLinks.filter(link => !link.mobileOnly)

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleMobileMenuPhoneClick = () => {
  trackPhoneClick(currentPage.value, {
    placement: 'mobile_menu',
    intent: 'general',
    topic: '모바일 메뉴 전화',
  })
}
</script>

<template>
  <nav class="nav-luxury" aria-label="주요 메뉴" :class="{ scrolled: isScrolled || currentPage !== 'home' }">
    <NuxtLink to="/" class="nav-logo" prefetch-on="interaction">
      <span class="logo-text">귀족</span>
    </NuxtLink>
    <div class="nav-links">
      <NuxtLink
        v-for="link in navLinks"
        prefetch-on="interaction"
        :key="link.key"
        :to="link.to"
        class="nav-link"
        :class="{ active: currentPage === link.key }"
      >
        {{ link.label }}
      </NuxtLink>
    </div>
    <!-- Mobile Toggle -->
    <button
      ref="toggleButtonRef"
      class="nav-toggle"
      aria-label="메뉴"
      :aria-expanded="isMenuOpen"
      aria-controls="mobile-menu-overlay"
      :class="{ active: isMenuOpen }"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  </nav>

  <!-- Mobile Menu -->
  <Teleport to="body">
    <Transition name="menu-fade">
      <div v-if="isMenuOpen" id="mobile-menu-overlay" ref="menuDialog" class="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="메뉴" tabindex="-1" data-lenis-prevent>
        <!-- Close Button -->
        <button class="mobile-menu-close" @click="closeMenu" aria-label="닫기">
          <span></span>
          <span></span>
        </button>

        <!-- Menu Content -->
        <div class="mobile-menu">
          <!-- Brand -->
          <div class="mobile-menu-brand">
            <span class="mobile-menu-brand-text">귀족</span>
            <span class="mobile-menu-brand-line"></span>
          </div>

          <!-- Navigation Links -->
          <nav class="mobile-menu-nav" aria-label="모바일 메뉴">
            <NuxtLink
              v-for="(link, index) in mobileLinks"
              prefetch-on="interaction"
              :key="link.key"
              :to="link.to"
              class="mobile-menu-link"
              @click="closeMenu"
            >
              <span class="mobile-menu-link-num" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="mobile-menu-link-text">{{ link.label }}</span>
            </NuxtLink>
          </nav>

          <!-- CTA -->
          <div class="mobile-menu-footer">
            <a :href="`tel:${siteConfig.phone}`" class="mobile-menu-phone" @click="handleMobileMenuPhoneClick">
              {{ siteConfig.phone }}
            </a>
          </div>
        </div>

        <!-- Decorative Elements -->
        <div class="mobile-menu-decor">
          <div class="mobile-menu-decor-line"></div>
          <div class="mobile-menu-decor-glow"></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.nav-luxury {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px clamp(20px, 5vw, 60px);
  transition: background-color 0.16s ease;
}

.nav-luxury.scrolled {
  background: #1a1613;
}

/* At high zoom, leave room to read above the fixed consultation bar. */
@media (max-width: 899px) and (max-height: 320px) {
  .nav-luxury { position: absolute; }
}

.nav-logo {
  text-decoration: none;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: #f5f0e6;
  letter-spacing: 0.1em;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.3vw, 32px);
}

.nav-link {
  /* 전역 a,button 44px 터치영역 해제 — 데스크톱 네비는 글자 크기에 맞춰 호버 */
  min-width: auto;
  min-height: auto;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: rgba(245, 240, 230, 0.9);
  text-decoration: none;
  transition: color 0.3s;
}

.nav-link:hover,
.nav-link.active {
  color: #f5f0e6;
}

/* Mobile Toggle */
.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  z-index: 1002;
}

.nav-toggle span {
  width: 28px;
  height: 2px;
  background: #f5f0e6;
  transition: all 0.3s;
}

.nav-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.nav-toggle.active span:nth-child(2) {
  opacity: 0;
}

.nav-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .nav-toggle {
    display: flex;
  }
}
</style>

<style>
/* Mobile Menu - Luxury Design */
.mobile-menu-overlay {
  position: fixed;
  inset: 0;
  background: #1a1613;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Transition */
.menu-fade-enter-active {
  transition: opacity 0.4s ease;
}
.menu-fade-leave-active {
  transition: opacity 0.3s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

/* Close Button */
.mobile-menu-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  background: none;
  border: 1px solid rgba(201, 162, 39, 0.3);
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.mobile-menu-close:hover {
  border-color: #c9a227;
  background: rgba(201, 162, 39, 0.1);
}

.mobile-menu-close span {
  position: absolute;
  width: 20px;
  height: 1.5px;
  background: #c9a227;
}

.mobile-menu-close span:first-child {
  transform: rotate(45deg);
}

.mobile-menu-close span:last-child {
  transform: rotate(-45deg);
}

/* Menu Content */
.mobile-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin-top: 80px;
  padding: 4px 40px max(30px, env(safe-area-inset-bottom));
  position: relative;
  z-index: 5;
}

/* Brand */
.mobile-menu-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.mobile-menu-brand-text {
  font-family: var(--font-body);
  font-size: 32px;
  font-weight: 300;
  color: #f5f0e6;
  letter-spacing: 0.2em;
}

.mobile-menu-brand-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, #c9a227, transparent);
}

/* Navigation */
.mobile-menu-nav {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.mobile-menu-link {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: clamp(9px, 1.4vh, 16px) 0;
  min-height: 48px;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(245, 240, 230, 0.06);
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s;
}

.mobile-menu-link:first-child {
  border-top: 1px solid rgba(245, 240, 230, 0.06);
}

.mobile-menu-link:hover,
.mobile-menu-link:focus {
  padding-left: 12px;
}

.mobile-menu-link:hover .mobile-menu-link-num,
.mobile-menu-link:focus .mobile-menu-link-num {
  color: #c9a227;
}

.mobile-menu-link:hover .mobile-menu-link-text,
.mobile-menu-link:focus .mobile-menu-link-text {
  color: #c9a227;
}

.mobile-menu-link-num {
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 300;
  letter-spacing: 0.1em;
  color: rgba(245, 240, 230, 0.6);
  transition: color 0.3s;
}

.mobile-menu-link-text {
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 300;
  color: #f5f0e6;
  letter-spacing: 0.02em;
  transition: color 0.3s;
}

/* Footer */
.mobile-menu-footer {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  margin-top: 24px;
}

.mobile-menu-phone {
  font-family: var(--font-body);
  font-size: 18px;
  font-weight: 300;
  color: rgba(245, 240, 230, 0.8);
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: color 0.3s;
}

.mobile-menu-phone:hover {
  color: #c9a227;
}

/* Decorative Elements */
.mobile-menu-decor {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.mobile-menu-decor-line {
  position: absolute;
  right: 60px;
  top: 0;
  width: 1px;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(201, 162, 39, 0.2) 30%, rgba(201, 162, 39, 0.2) 70%, transparent);
}

.mobile-menu-decor-glow {
  position: absolute;
  bottom: -100px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(201, 162, 39, 0.08) 0%, transparent 60%);
  filter: blur(60px);
}

@media (min-width: 769px) {
  .mobile-menu-overlay {
    display: none !important;
  }
}

@media (max-width: 400px) {
  .mobile-menu {
    margin-top: 72px;
    padding: 4px 24px max(20px, env(safe-area-inset-bottom));
  }

  .mobile-menu-link-text {
    font-size: 20px;
  }

  .mobile-menu-brand-text {
    font-size: 28px;
  }
}
@media (max-height: 700px) {
  .mobile-menu-brand { display: none; }
  .mobile-menu { margin-top: 70px; padding-inline: 24px; }
  .mobile-menu-nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 20px; }
  .mobile-menu-link { gap: 10px; padding: 8px 0; }
  .mobile-menu-link-text { font-size: clamp(16px, 4.9vw, 19px); }
  .mobile-menu-footer { margin-top: 16px; }
}

@media (min-height: 701px) and (max-height: 880px) {
  .mobile-menu-link { padding-block: 8px; }
  .mobile-menu-link-text { font-size: 20px; }
  .mobile-menu-brand { gap: 8px; margin-bottom: 14px; }
  .mobile-menu-footer { margin-top: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .menu-fade-enter-active, .menu-fade-leave-active, .mobile-menu-link { transition: none; }
}
.mobile-menu-nav, .mobile-menu-footer, .mobile-menu-brand { flex-shrink: 0; }
.mobile-menu-nav a:focus-visible, .mobile-menu-close:focus-visible { outline: 2px solid #d4b44a; outline-offset: 2px; }
</style>
