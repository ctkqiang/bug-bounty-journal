import { onMounted, onUnmounted, nextTick, type Ref } from 'vue'
import { animate } from 'animejs'

export interface AnimeRevealOptions {
  selector?: string
  y?: number
  duration?: number
  staggerMs?: number
  threshold?: number
}

export function useAnimeReveal(
  rootRef: Ref<HTMLElement | undefined>,
  options: AnimeRevealOptions = {}
) {
  const selector = options.selector ?? '[data-reveal]'
  const y = options.y ?? 20
  const duration = options.duration ?? 600
  const staggerMs = options.staggerMs ?? 55
  const threshold = options.threshold ?? 0.04

  let observer: IntersectionObserver | null = null

  const setup = () => {
    const root = rootRef.value
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector))
    if (targets.length === 0) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      targets.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      return
    }

    const revealed = new WeakSet<HTMLElement>()
    const revealElement = (el: HTMLElement, batchIndex: number) => {
      if (revealed.has(el)) return
      revealed.add(el)
      animate(el, {
        opacity: [0, 1],
        translateY: [y, 0],
        duration,
        delay: Math.min(batchIndex * staggerMs, 220),
        ease: 'out(4)'
      })
    }

    observer?.disconnect()
    observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            revealElement(el, batchIdx++)
            observer?.unobserve(el)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    )

    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
        el.style.opacity = '1'
        el.style.transform = 'none'
        revealed.add(el)
      } else {
        el.style.opacity = '0'
        el.style.transform = `translateY(${y}px)`
        observer?.observe(el)
      }
    })
  }

  onMounted(() => {
    nextTick(setup)
  })

  onUnmounted(() => {
    observer?.disconnect()
    observer = null
  })

  return { refreshReveal: setup }
}
