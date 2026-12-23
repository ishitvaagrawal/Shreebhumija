import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Observes an element and toggles `isVisible` once it enters the viewport.
 */
export function useScrollReveal(targetRef: Ref<HTMLElement | null>, threshold = 0.12) {
  const isVisible = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (typeof window === 'undefined') return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      isVisible.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isVisible.value = true
            observer?.disconnect()
            break
          }
        }
      },
      { threshold }
    )

    if (targetRef.value) {
      observer.observe(targetRef.value)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return { isVisible }
}
