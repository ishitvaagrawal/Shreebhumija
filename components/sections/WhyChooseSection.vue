<script setup lang="ts">
import { Handshake, PackageCheck, ShieldCheck, Sprout } from 'lucide-vue-next'
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent } from '~/data/siteContent'

const iconMap = {
  sprout: Sprout,
  'shield-check': ShieldCheck,
  handshake: Handshake,
  'package-check': PackageCheck,
}
</script>

<template>
  <BaseSection id="why-us" tone="surface">
    <SectionHeading
      :eyebrow="siteContent.whyUs.eyebrow"
      :title="siteContent.whyUs.title"
      :subtitle="siteContent.whyUs.subtitle"
      align="split"
    />

    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <BaseCard
        v-for="pillar in siteContent.whyUs.pillars"
        :key="pillar.title"
        padding="md"
      >
        <div
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/70 bg-harvest-cream text-forest-green"
        >
          <component :is="iconMap[pillar.icon]" class="h-5 w-5" />
        </div>
        <h3 class="mt-4 font-sans text-base font-bold text-ink">
          {{ pillar.title }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-muted">
          {{ pillar.description }}
        </p>
      </BaseCard>
    </div>
  </BaseSection>
</template>
