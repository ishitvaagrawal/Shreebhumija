<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { ref } from 'vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent } from '~/data/siteContent'

const openIndex = ref<number | null>(0)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <BaseSection id="faq" tone="cream">
    <SectionHeading
      :eyebrow="siteContent.faq.eyebrow"
      :title="siteContent.faq.title"
      :subtitle="siteContent.faq.subtitle"
    />

    <div class="divide-y divide-outline-variant/80 rounded-2xl border border-outline-variant bg-surface-card shadow-warm-sm">
      <div v-for="(item, index) in siteContent.faq.items" :key="item.question" class="p-5 sm:p-6">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-4 text-left"
          :aria-expanded="openIndex === index"
          @click="toggle(index)"
        >
          <span class="font-serif text-base font-semibold text-ink sm:text-lg">
            {{ item.question }}
          </span>
          <ChevronDown
            :class="[
              'h-5 w-5 shrink-0 text-forest-green transition-transform duration-200',
              openIndex === index ? 'rotate-180' : '',
            ]"
          />
        </button>

        <p
          v-show="openIndex === index"
          class="mt-3 text-sm leading-relaxed text-ink-muted"
        >
          {{ item.answer }}
        </p>
      </div>
    </div>
  </BaseSection>
</template>
