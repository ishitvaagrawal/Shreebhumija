<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  href: undefined,
  type: 'button',
  disabled: false,
})

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-sans font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]'

  const variants = {
    primary: 'bg-forest-green text-white shadow-warm-sm hover:bg-primary-dark hover:shadow-warm-md',
    outline:
      'border border-outline-variant bg-surface-card text-forest-green hover:border-forest-green hover:bg-harvest-cream/70',
    ghost: 'text-forest-green hover:bg-harvest-cream',
  }

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-sm sm:text-base',
  }

  return [base, variants[props.variant], sizes[props.size]]
})
</script>

<template>
  <a v-if="href" :href="href" :class="classes">
    <slot />
  </a>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
