<script setup lang="ts">
import { useTilt3D } from '~/composables/useTilt3D'

interface Props {
  tilt?: boolean
  padding?: 'none' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  tilt: true,
  padding: 'lg',
})

const { tiltStyle, handleMouseMove, handleMouseLeave } = useTilt3D(3.5)
</script>

<template>
  <div
    :style="props.tilt ? tiltStyle : undefined"
    :class="[
      'rounded-xl border border-outline-variant/80 bg-surface-card shadow-warm-sm hover:border-forest-green/40 hover:shadow-warm-md',
      props.tilt ? 'tilt-3d-surface' : 'transition-shadow duration-200',
      padding === 'md' && 'p-5',
      padding === 'lg' && 'p-6 sm:p-7',
    ]"
    @mousemove="props.tilt ? handleMouseMove($event) : undefined"
    @mouseleave="props.tilt ? handleMouseLeave() : undefined"
  >
    <slot />
  </div>
</template>
