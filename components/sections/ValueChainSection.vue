<script setup lang="ts">
import { ArrowRight, ClipboardCheck, Truck, Users } from 'lucide-vue-next'
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent } from '~/data/siteContent'

const iconMap = {
  users: Users,
  'clipboard-check': ClipboardCheck,
  truck: Truck,
}
</script>

<template>
  <BaseSection id="value-chain" tone="cream">
    <SectionHeading
      :eyebrow="siteContent.valueChain.eyebrow"
      :title="siteContent.valueChain.title"
      :subtitle="siteContent.valueChain.subtitle"
    />

    <div class="grid gap-6 md:grid-cols-3">
      <BaseCard
        v-for="item in siteContent.valueChain.steps"
        :key="item.step"
        class="flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between gap-3">
            <div
              class="flex h-11 w-11 items-center justify-center rounded-xl bg-harvest-cream text-forest-green"
            >
              <component :is="iconMap[item.icon]" class="h-5 w-5" />
            </div>
            <span class="font-mono text-xs font-semibold tracking-wider text-ink-muted">
              {{ item.step }}
            </span>
          </div>

          <h3 class="mt-5 font-serif text-xl font-semibold text-ink">
            {{ item.title }}
          </h3>

          <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {{ item.description }}
          </p>
        </div>

        <div
          class="mt-6 flex items-center gap-1.5 border-t border-outline-variant/60 pt-4 text-xs font-semibold text-forest-green"
        >
          <span>{{ item.meta }}</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </div>
      </BaseCard>
    </div>
  </BaseSection>
</template>
