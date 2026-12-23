<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'split'
  light?: boolean
}

withDefaults(defineProps<Props>(), {
  subtitle: undefined,
  align: 'left',
  light: false,
})
</script>

<template>
  <div
    :class="[
      'mb-10 md:mb-12',
      align === 'center' && 'mx-auto max-w-2xl text-center',
      align === 'split' && 'flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between',
      align === 'left' && 'max-w-2xl',
    ]"
  >
    <div :class="align === 'split' ? 'max-w-xl' : ''">
      <p
        :class="[
          'font-mono text-xs font-semibold uppercase tracking-[0.14em]',
          light ? 'text-field-tint' : 'text-turban-crimson',
        ]"
      >
        {{ eyebrow }}
      </p>
      <h2
        :class="[
          'mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl',
          light ? 'text-white' : 'text-ink',
        ]"
      >
        {{ title }}
      </h2>
    </div>

    <p
      v-if="subtitle"
      :class="[
        'mt-3 text-base leading-relaxed',
        align === 'split' ? 'lg:mt-0 lg:max-w-md' : '',
        light ? 'text-white/80' : 'text-ink-muted',
      ]"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
