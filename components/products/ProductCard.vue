<script setup lang="ts">
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseCard from '~/components/ui/BaseCard.vue'
import type { OrganicProduct } from '~/data/siteContent'

defineProps<{
  product: OrganicProduct
}>()

const emit = defineEmits<{
  enquire: [productName: string]
}>()
</script>

<template>
  <BaseCard padding="none" class="group flex flex-col overflow-hidden">
    <div class="relative aspect-[16/10] overflow-hidden bg-harvest-cream">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
      <div class="absolute left-3.5 top-3.5 flex items-center gap-2">
        <span
          class="rounded-full border border-field-green/25 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-field-green shadow-sm backdrop-blur-sm"
        >
          {{ product.category }}
        </span>
        <span
          v-if="product.featured"
          class="rounded-full bg-turban-crimson px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm"
        >
          High Demand
        </span>
      </div>
    </div>

    <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
      <div>
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-serif text-xl font-semibold text-ink">
            {{ product.name }}
          </h3>
        </div>

        <p class="mt-2 text-sm leading-relaxed text-ink-muted">
          {{ product.description }}
        </p>

        <p class="mt-3 font-mono text-[11px] font-medium text-field-green">
          {{ product.grade }}
        </p>
      </div>

      <div
        class="mt-5 flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-4"
      >
        <div class="font-mono text-xs font-semibold text-ink">
          {{ product.packaging }} <span class="text-ink-muted">•</span> {{ product.moq }}
        </div>

        <BaseButton
          size="sm"
          @click="emit('enquire', `${product.name} (${product.packaging})`)"
        >
          Enquire
        </BaseButton>
      </div>
    </div>
  </BaseCard>
</template>
