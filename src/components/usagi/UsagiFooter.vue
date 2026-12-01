<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SvgIcon from '@/components/common/SvgIcon/index.vue'

const route = useRoute()
const onLogin = computed(() => route.path === '/login')

const links = [
  { title: '导航', href: 'https://nav.usaginest.com', icon: 'lucide:compass', site: true },
  { title: '博客', href: 'https://blog.usaginest.com', icon: 'lucide:pen' },
  { title: '网盘', href: 'https://files.usaginest.com', icon: 'lucide:folder-open' },
  { title: '论坛', href: 'https://bbs.usaginest.com', icon: 'lucide:messages' },
  { title: '管理', href: '#/login', icon: 'lucide:gear', admin: true },
]

function isActive(link: { site?: boolean, admin?: boolean }) {
  return onLogin.value ? Boolean(link.admin) : Boolean(link.site)
}
</script>

<template>
  <footer class="usagi-footer">
    <nav class="usagi-footer-main" aria-label="乌萨奇站点">
      <a
        v-for="link in links" :key="link.title" class="nav-link" :class="{ 'is-active': isActive(link) }"
        :href="link.href" :aria-current="isActive(link) ? 'page' : undefined"
        :target="link.site || link.admin ? undefined : '_blank'"
        :rel="link.site || link.admin ? undefined : 'noopener noreferrer'"
      >
        <SvgIcon :icon="link.icon" aria-hidden="true" />
        {{ link.title }}
      </a>
    </nav>
    <div class="usagi-footer-tagline">
      © 2024–2026 Usagi Nest · 保留所有权利
    </div>
  </footer>
</template>
