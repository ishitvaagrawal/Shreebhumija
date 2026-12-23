<script setup lang="ts">
import { ArrowRight, CheckCircle2, Leaf, Sprout } from 'lucide-vue-next'
import BaseButton from '~/components/ui/BaseButton.vue'
import { useTilt3D } from '~/composables/useTilt3D'
import { siteContent } from '~/data/siteContent'

const { tiltStyle, handleMouseMove, handleMouseLeave } = useTilt3D(2.8)
</script>

<template>
  <section id="about" class="bg-surface pb-16 pt-12 md:pb-24 md:pt-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left Editorial Column -->
        <div class="lg:col-span-6">
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              v-for="badge in siteContent.hero.badges"
              :key="badge.label"
              :class="[
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold',
                badge.tone === 'field' &&
                  'border-field-green/25 bg-field-tint/35 text-field-green',
                badge.tone === 'neutral' &&
                  'border-outline-variant bg-harvest-cream text-ink',
                badge.tone === 'crimson' &&
                  'border-turban-crimson/20 bg-turban-crimson/10 text-turban-crimson',
              ]"
            >
              <Leaf v-if="badge.tone === 'field'" class="h-3.5 w-3.5" />
              <Sprout v-else-if="badge.tone === 'neutral'" class="h-3.5 w-3.5 text-forest-green" />
              <span
                v-else
                class="h-1.5 w-1.5 rounded-full bg-turban-crimson"
                aria-hidden="true"
              />
              {{ badge.label }}
            </span>
          </div>

          <h1
            class="mt-6 font-serif text-3xl font-bold leading-[1.14] tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {{ siteContent.hero.headline }}
          </h1>

          <p class="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:mt-5 sm:text-lg">
            {{ siteContent.hero.subheadline }}
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <BaseButton href="#products" size="lg" class="w-full sm:w-auto">
              {{ siteContent.hero.primaryCta }}
              <ArrowRight class="h-4 w-4" />
            </BaseButton>
            <BaseButton href="#contact" variant="outline" size="lg" class="w-full sm:w-auto">
              {{ siteContent.hero.secondaryCta }}
            </BaseButton>
          </div>
        </div>

        <!-- Right Framed Brand Visual with 2.5D Layered Depth -->
        <div class="lg:col-span-6">
          <div
            :style="tiltStyle"
            class="tilt-3d-surface relative overflow-hidden rounded-2xl border border-outline-variant bg-white p-4 shadow-warm-md sm:p-6"
            @mousemove="handleMouseMove"
            @mouseleave="handleMouseLeave"
          >
            <div
              class="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-harvest-tan/70 bg-white p-4"
            >
              <img
                :src="siteContent.company.logoUrl"
                :alt="siteContent.company.name"
                class="h-full w-full object-contain transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            <div
              class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3.5 text-xs"
            >
              <span class="inline-flex items-center gap-1.5 font-medium text-ink-muted">
                <CheckCircle2 class="h-4 w-4 text-field-green" />
                {{ siteContent.hero.captionLeft }}
              </span>
              <span
                class="font-mono text-[11px] font-semibold uppercase tracking-wider text-turban-crimson"
              >
                {{ siteContent.hero.captionRight }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
