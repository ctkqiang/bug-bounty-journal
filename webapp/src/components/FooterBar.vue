<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import '@/styles/footer.css'

const { t } = useLocale()
const githubUrl = 'https://github.com/ctkqiang'
const mainSiteUrl = 'https://www.ctkqiang.xin/'
const email = 'johnmelodymel@qq.com'

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="nz-footer">
    <div class="ink-rule"></div>
    <div class="nz-container nz-footer__wrap">
      <div class="nz-footer__grid">
        <div class="nz-footer__brand">
          <div class="nz-footer__brand-row">
            <span class="seal-stamp seal-stamp--brand">吒</span>
            <div>
              <div class="nz-footer__brand-name">{{ t.brand.name }}</div>
              <div class="nz-footer__brand-en">{{ t.brand.enFull }}</div>
            </div>
          </div>
          <p class="nz-calligraphy nz-footer__motto">{{ t.brand.footerMotto }}</p>
          <p class="nz-footer__desc">{{ t.footer.desc }}</p>
        </div>

        <div class="nz-footer__col">
          <h4 class="nz-footer__col-title">{{ t.footer.colNav }}</h4>
          <RouterLink to="/" class="nz-footer__link">{{ t.nav.home }}</RouterLink>
          <RouterLink to="/incidents" class="nz-footer__link">{{ t.nav.incidents }}</RouterLink>
          <RouterLink to="/projects" class="nz-footer__link">{{ t.nav.projects }}</RouterLink>
          <RouterLink to="/tutorials" class="nz-footer__link">{{ t.nav.tutorials }}</RouterLink>
          <RouterLink to="/blog" class="nz-footer__link">{{ t.nav.blog }}</RouterLink>
        </div>

        <div class="nz-footer__col">
          <h4 class="nz-footer__col-title">{{ t.footer.colArsenal }}</h4>
          <a :href="`${githubUrl}/AWSGateKeeper`" class="nz-footer__link" target="_blank" rel="noopener noreferrer">AWSGateKeeper</a>
          <a :href="`${githubUrl}/BBtool`" class="nz-footer__link" target="_blank" rel="noopener noreferrer">BBtool</a>
          <a :href="`${githubUrl}/QianKunQuan`" class="nz-footer__link" target="_blank" rel="noopener noreferrer">QianKunQuan</a>
          <a :href="`${githubUrl}/LQZ`" class="nz-footer__link" target="_blank" rel="noopener noreferrer">LQZ Forensics</a>
          <a :href="`${githubUrl}/CNVD-2026-1317`" class="nz-footer__link" target="_blank" rel="noopener noreferrer">CNVD-2026-13173</a>
        </div>

        <div class="nz-footer__col">
          <h4 class="nz-footer__col-title">{{ t.footer.colLaw }}</h4>
          <RouterLink to="/compliance" class="nz-footer__link">{{ t.footer.lawLink }}</RouterLink>
          <RouterLink to="/compliance#disclosure" class="nz-footer__link">{{ t.footer.disclosureLink }}</RouterLink>
          <a :href="mainSiteUrl" class="nz-footer__link" target="_blank" rel="noopener noreferrer">{{ t.footer.mainSite }}</a>
          <a :href="`mailto:${email}`" class="nz-footer__link">{{ email }}</a>
          <span class="nz-footer__meta">{{ t.footer.wechat }}</span>
        </div>
      </div>

      <div class="nz-footer__bottom">
        <div class="nz-footer__copy">
          <span>{{ t.footer.copyright }}</span>
          <span class="nz-footer__sep">·</span>
          <span>CNVD / PDPA 2010 / ISO 27001 / OWASP</span>
        </div>

        <div class="nz-footer__bottom-right">
          <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="nz-footer__icon-btn" aria-label="GitHub">
            <i class="fab fa-github"></i>
          </a>
          <a :href="`mailto:${email}`" class="nz-footer__icon-btn" aria-label="Email">
            <i class="fas fa-envelope"></i>
          </a>
          <button type="button" class="nz-footer__icon-btn" :aria-label="t.footer.backTop" :title="t.footer.backTop" @click="scrollToTop">
            <i class="fas fa-arrow-up"></i>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
