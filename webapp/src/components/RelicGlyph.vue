<script setup lang="ts">
import { ref } from 'vue'
import { animate, svg } from 'animejs'

export type RelicKind = 'qiankun' | 'spear' | 'wheels' | 'sash' | 'lotus' | 'cauldron' | 'seal'

interface Props {
  kind: RelicKind
  size?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 40
})

const svgRef = ref<SVGSVGElement | null>(null)
let isAnimating = false

function replayDraw() {
  if (!svgRef.value || isAnimating) return
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }
  const shapes = svgRef.value.querySelectorAll('path, circle, rect')
  if (shapes.length === 0) return
  isAnimating = true
  try {
    animate(svg.createDrawable(shapes), {
      draw: ['0 0', '0 1'],
      duration: 720,
      ease: 'out(3)',
      onComplete: () => {
        isAnimating = false
      }
    })
  } catch {
    isAnimating = false
  }
}

defineExpose({ replayDraw })
</script>

<template>
  <svg
    ref="svgRef"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    :width="props.size"
    :height="props.size"
    class="relic-glyph"
    aria-hidden="true"
    @mouseenter="replayDraw"
  >
    <template v-if="props.kind === 'qiankun'">
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="11.5" stroke-dasharray="3 3" opacity="0.7" />
      <path d="M24 5v4M24 39v4M5 24h4M39 24h4" />
    </template>
    <template v-else-if="props.kind === 'spear'">
      <path d="M10 38L34 14" />
      <path d="M38 10l-9 3 6 6 3-9z" />
      <path d="M25 19c-2-3 1-6 4-5" />
      <path d="M29 23c3 2 6-1 5-4" />
      <path d="M14 34l-3 5 5-3" />
    </template>
    <template v-else-if="props.kind === 'wheels'">
      <circle cx="17" cy="26" r="9" />
      <circle cx="31" cy="22" r="9" />
      <path d="M17 17v18M8 26h18" opacity="0.65" />
      <path d="M31 13v18M22 22h18" opacity="0.65" />
      <path d="M6 34c3-2 5-1 7-3M37 11c2-2 4-2 6-3" />
    </template>
    <template v-else-if="props.kind === 'sash'">
      <path d="M7 33c6-12 13-14 18-6s12 6 16-12" />
      <path d="M9 38c6-10 12-11 17-4s10 5 14-9" opacity="0.65" />
    </template>
    <template v-else-if="props.kind === 'lotus'">
      <path d="M24 10c4 6 5 12 0 19-5-7-4-13 0-19z" />
      <path d="M24 29c-7-3-12-8-14-14 6 1 11 4 14 14z" />
      <path d="M24 29c7-3 12-8 14-14-6 1-11 4-14 14z" />
      <path d="M12 33c4 2 8 3 12 3s8-1 12-3" />
    </template>
    <template v-else-if="props.kind === 'cauldron'">
      <path d="M13 15h22l-2 15a9 9 0 0 1-18 0l-2-15z" />
      <path d="M13 15v-4h4v4M35 15v-4h-4v4" />
      <path d="M18 35l-2 5M30 35l2 5M24 37v4" />
      <path d="M22 19l3 5-2 4" opacity="0.85" />
    </template>
    <template v-else>
      <rect x="10" y="10" width="28" height="28" rx="3" />
      <rect x="14" y="14" width="20" height="20" rx="1.5" opacity="0.6" />
      <path d="M24 17v14M18 24h12" />
    </template>
  </svg>
</template>

<style scoped>
.relic-glyph {
  flex-shrink: 0;
  color: var(--bronze);
  transition: color var(--transition-fast);
}
</style>
