import { computed, onMounted, ref } from 'vue'

/**
 * Provides subtle, GPU-accelerated CSS 3D perspective tilt on hover
 * while automatically disabling itself on touch devices or reduced-motion preferences.
 */
export function useTilt3D(maxTiltDeg = 4.5) {
  const rotateX = ref(0)
  const rotateY = ref(0)
  const isHovered = ref(false)
  const motionAllowed = ref(true)

  onMounted(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const coarsePointer = window.matchMedia('(pointer: coarse)').matches
      motionAllowed.value = !reduced && !coarsePointer
    }
  })

  function handleMouseMove(event: MouseEvent) {
    if (!motionAllowed.value) return
    const target = event.currentTarget as HTMLElement | null
    if (!target) return

    const rect = target.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    rotateX.value = Number(((0.5 - y) * maxTiltDeg * 2).toFixed(2))
    rotateY.value = Number(((x - 0.5) * maxTiltDeg * 2).toFixed(2))
    isHovered.value = true
  }

  function handleMouseLeave() {
    rotateX.value = 0
    rotateY.value = 0
    isHovered.value = false
  }

  const tiltStyle = computed(() => {
    if (!motionAllowed.value) return {}
    if (!isHovered.value) {
      return {
        transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }
    }
    return {
      transform: `perspective(900px) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) translateY(-4px)`,
    }
  })

  return {
    tiltStyle,
    handleMouseMove,
    handleMouseLeave,
  }
}
