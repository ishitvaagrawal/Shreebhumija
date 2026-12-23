<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'
import { ref } from 'vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import { siteContent } from '~/data/siteContent'

const mobileMenuOpen = ref(false)
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-outline-variant/70 bg-surface/95 backdrop-blur-md"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
      <a href="#about" class="flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-outline-variant/80 bg-white p-1 shadow-sm sm:h-12 sm:w-12"
        >
          <img
            :src="siteContent.company.logoUrl"
            :alt="siteContent.company.name"
            class="h-full w-full object-contain"
          />
        </div>
        <div class="min-w-0">
          <p class="truncate font-serif text-sm font-bold text-forest-green sm:text-base lg:text-lg">
            {{ siteContent.company.name }}
          </p>
          <p class="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
            {{ siteContent.company.tagline }}
          </p>
        </div>
      </a>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
        <a
          v-for="item in siteContent.navLinks"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium text-ink-muted transition-colors hover:text-forest-green"
        >
          {{ item.label }}
        </a>
        <BaseButton href="#contact" size="md">
          Enquire Now
        </BaseButton>
      </nav>

      <button
        type="button"
        class="inline-flex items-center justify-center rounded-lg border border-outline-variant bg-white p-2 text-forest-green md:hidden"
        :aria-expanded="mobileMenuOpen"
        aria-label="Toggle navigation menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <X v-if="mobileMenuOpen" class="h-5 w-5" />
        <Menu v-else class="h-5 w-5" />
      </button>
    </div>

    <div
      v-if="mobileMenuOpen"
      class="border-t border-outline-variant/70 bg-surface px-4 pb-5 pt-3 md:hidden"
    >
      <nav class="flex flex-col gap-2" aria-label="Mobile navigation">
        <a
          v-for="item in siteContent.navLinks"
          :key="item.href"
          :href="item.href"
          class="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-harvest-cream"
          @click="mobileMenuOpen = false"
        >
          {{ item.label }}
        </a>
        <BaseButton href="#contact" class="mt-2 w-full" @click="mobileMenuOpen = false">
          Enquire Now
        </BaseButton>
      </nav>
    </div>
  </header>
</template>
