<script setup lang="ts">
import { siteContent } from '~/data/siteContent'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-forest-green text-white">
    <div
      class="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"
    >
      <div>
        <p class="font-serif text-base font-bold tracking-wide text-white">
          {{ siteContent.company.name.toUpperCase() }}
        </p>
        <p class="mt-1 text-xs text-white/75">
          {{ siteContent.company.registrationNote }} • © {{ currentYear }} {{ siteContent.company.name }}. All rights reserved.
        </p>
      </div>

      <nav class="flex flex-wrap items-center gap-6 text-xs font-medium text-white/85" aria-label="Footer navigation">
        <a
          v-for="item in siteContent.navLinks"
          :key="item.href"
          :href="item.href"
          class="transition-colors hover:text-field-tint"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </footer>
</template>
