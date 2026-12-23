<script setup lang="ts">
import { computed, ref } from 'vue'
import { useScrollReveal } from '~/composables/useScrollReveal'

interface Props {
  id?: string
  tone?: 'surface' | 'cream' | 'forest'
  reveal?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  tone: 'surface',
  reveal: true,
})

const sectionEl = ref<HTMLElement | null>(null)
const { isVisible } = useScrollReveal(sectionEl)

const toneClasses = computed(() => {
  switch (props.tone) {
    case 'cream':
      return 'bg-harvest-cream border-y border-outline-variant/60 text-ink'
    case 'forest':
      return 'bg-forest-green text-white'
    default:
      return 'bg-surface text-ink'
  }
})
</script>

<template>
  <section
    :id="id"
    ref="sectionEl"
    :class="[
      'py-16 md:py-24 transition-colors',
      toneClasses,
      reveal ? ['reveal-item', { 'is-visible': isVisible }] : '',
    ]"
  >
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <slot />
    </div>
  </section>
</template>
