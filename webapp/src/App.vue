<script setup lang="ts">
import { onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import CommandPalette from './components/CommandPalette.vue'
import { usePolarity } from '@/composables/usePolarity'
import { useLocale } from '@/composables/useLocale'

const { polarity, applyPolarity } = usePolarity()
const { locale, applyLocale } = useLocale()

onMounted(() => {
  applyPolarity(polarity.value)
  applyLocale(locale.value)
})
</script>

<template>
  <div class="app-root ink-grain">
    <NavBar />
    <main class="main-content">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <FooterBar />
    <CommandPalette />
  </div>
</template>
