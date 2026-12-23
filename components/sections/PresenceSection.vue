<script setup lang="ts">
import { Compass, Globe2, MapPin } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent, type TradeLocation } from '~/data/siteContent'

const activeId = ref<TradeLocation['id']>('india')

const activeLocation = computed(
  () =>
    siteContent.presence.locations.find((loc) => loc.id === activeId.value) ??
    siteContent.presence.locations[0]
)
</script>

<template>
  <BaseSection id="presence" tone="surface" class="border-b border-outline-variant/60">
    <SectionHeading
      :eyebrow="siteContent.presence.eyebrow"
      :title="siteContent.presence.title"
      :subtitle="siteContent.presence.subtitle"
      align="split"
    />

    <div class="grid items-stretch gap-8 lg:grid-cols-12">
      <!-- Interactive Dynamic Trade Corridor Map -->
      <div
        class="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-outline-variant bg-harvest-cream/70 p-4 shadow-warm-sm sm:p-6 lg:col-span-7"
      >
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-forest-green">
            <Globe2 class="h-4 w-4" />
            Interactive Trade Corridor Map
          </span>
          <div class="flex items-center gap-4 text-[11px] font-semibold">
            <span class="inline-flex items-center gap-1.5 text-forest-green">
              <span class="h-2.5 w-2.5 rounded-full bg-forest-green" />
              Available Now
            </span>
            <span class="inline-flex items-center gap-1.5 text-turban-crimson">
              <span class="h-2.5 w-2.5 rounded-full bg-turban-crimson" />
              Expanding
            </span>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-xl border border-outline-variant/70 bg-surface p-2">
          <svg
            viewBox="0 0 680 380"
            class="h-auto w-full select-none"
            role="img"
            aria-label="Interactive map showing Shreebhumija operations in India, Tanzania, East Africa, and expanding to West Africa"
          >
            <defs>
              <pattern id="map-grid" width="34" height="34" patternUnits="userSpaceOnUse">
                <path
                  d="M 34 0 L 0 0 0 34"
                  fill="none"
                  stroke="#C1C9BF"
                  stroke-width="0.6"
                  stroke-opacity="0.45"
                />
              </pattern>
            </defs>

            <rect width="680" height="380" fill="#FAF9F5" />
            <rect width="680" height="380" fill="url(#map-grid)" />

            <!-- Stylized Africa Continent Silhouette -->
            <path
              d="M 145 92 L 245 84 L 302 96 L 336 125 L 368 158 L 392 178 L 366 226 L 348 272 L 315 328 L 274 350 L 246 336 L 234 274 L 214 232 L 166 224 L 116 196 L 106 154 L 122 118 Z"
              fill="#EAE0D0"
              stroke="#C1C9BF"
              stroke-width="1.5"
              stroke-linejoin="round"
            />

            <!-- East Africa Highlight Region -->
            <path
              d="M 326 164 L 368 164 L 390 182 L 366 226 L 352 270 L 324 268 L 318 220 Z"
              :fill="activeId === 'east-africa' || activeId === 'tanzania' ? '#BFEE95' : '#DDE5DB'"
              fill-opacity="0.7"
              stroke="#426920"
              stroke-width="1"
              class="transition-colors duration-200"
            />

            <!-- West Africa Highlight Region -->
            <path
              d="M 116 154 L 185 148 L 212 184 L 198 220 L 146 216 L 114 192 Z"
              :fill="activeId === 'west-africa' ? '#FFDAD6' : '#E7E9E4'"
              fill-opacity="0.75"
              stroke="#9B2226"
              stroke-width="1"
              stroke-dasharray="4 3"
              class="transition-colors duration-200"
            />

            <!-- Stylized Indian Subcontinent Silhouette -->
            <path
              d="M 505 74 L 575 68 L 622 96 L 614 136 L 578 178 L 558 224 L 538 192 L 512 146 L 494 114 Z"
              :fill="activeId === 'india' ? '#BFEE95' : '#EAE0D0'"
              stroke="#426920"
              stroke-width="1.5"
              stroke-linejoin="round"
              class="transition-colors duration-200"
            />

            <!-- Active Trade Corridor: India <-> East Africa / Tanzania -->
            <path
              d="M 565 138 Q 465 92 356 205"
              fill="none"
              stroke="#1A4D2E"
              stroke-width="2.2"
              stroke-dasharray="6 5"
            />
            <path
              d="M 565 138 Q 468 232 342 256"
              fill="none"
              stroke="#426920"
              stroke-width="1.8"
              stroke-dasharray="5 5"
            />

            <!-- Expanding Trade Corridor: East Africa -> West Africa -->
            <path
              d="M 356 205 Q 258 148 158 188"
              fill="none"
              stroke="#9B2226"
              stroke-width="2"
              stroke-dasharray="4 4"
            />

            <!-- Interactive Location Pins -->
            <g
              v-for="loc in siteContent.presence.locations"
              :key="loc.id"
              class="cursor-pointer"
              @click="activeId = loc.id"
              @mouseenter="activeId = loc.id"
            >
              <!-- Outer pulse ring -->
              <circle
                :cx="loc.x"
                :cy="loc.y"
                :r="activeId === loc.id ? 18 : 12"
                :fill="loc.status === 'Expanding' ? '#9B2226' : '#1A4D2E'"
                :fill-opacity="activeId === loc.id ? 0.22 : 0.1"
                class="transition-all duration-200"
              />
              <!-- Core dot -->
              <circle
                :cx="loc.x"
                :cy="loc.y"
                :r="activeId === loc.id ? 8 : 6"
                :fill="loc.status === 'Expanding' ? '#9B2226' : '#1A4D2E'"
                stroke="#FFFFFF"
                stroke-width="2.5"
                class="transition-all duration-200"
              />
              <!-- Label Pill -->
              <g :transform="`translate(${loc.x}, ${loc.y - 16})`">
                <rect
                  x="-44"
                  y="-18"
                  width="88"
                  height="20"
                  rx="10"
                  :fill="activeId === loc.id ? '#1A4D2E' : '#FFFFFF'"
                  :stroke="loc.status === 'Expanding' ? '#9B2226' : '#C1C9BF'"
                  stroke-width="1"
                />
                <text
                  x="0"
                  y="-5"
                  text-anchor="middle"
                  font-family="Merriweather Sans, sans-serif"
                  font-size="10"
                  font-weight="700"
                  :fill="activeId === loc.id ? '#FFFFFF' : '#191C19'"
                >
                  {{ loc.name }}
                </text>
              </g>
            </g>
          </svg>
        </div>

        <p class="mt-3 text-xs text-ink-muted">
          Click or hover any region pin on the map (or select a card) to view corridor details.
        </p>
      </div>

      <!-- Right Region Cards & Active Spotlight -->
      <div class="flex flex-col justify-between gap-4 lg:col-span-5">
        <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
          <button
            v-for="loc in siteContent.presence.locations"
            :key="loc.id"
            type="button"
            :class="[
              'w-full rounded-xl border p-4 text-left transition-all duration-150',
              activeId === loc.id
                ? 'border-forest-green bg-harvest-cream shadow-warm-sm'
                : 'border-outline-variant/80 bg-surface-card hover:border-forest-green/40 hover:bg-harvest-cream/40',
            ]"
            @click="activeId = loc.id"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <Compass
                  v-if="loc.status === 'Expanding'"
                  class="h-4 w-4 text-turban-crimson"
                />
                <MapPin v-else class="h-4 w-4 text-forest-green" />
                <span class="font-serif text-base font-semibold text-ink">
                  {{ loc.name }}
                </span>
              </div>

              <span
                :class="[
                  'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                  loc.status === 'Expanding'
                    ? 'bg-turban-crimson/10 text-turban-crimson'
                    : 'bg-field-tint/40 text-field-green',
                ]"
              >
                {{ loc.status === 'Expanding' ? 'Expanding Soon' : 'Available' }}
              </span>
            </div>

            <p class="mt-1 font-mono text-[11px] font-medium text-ink-muted">
              {{ loc.role }}
            </p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {{ loc.description }}
            </p>
          </button>
        </div>

        <div class="rounded-xl border border-forest-green/20 bg-forest-green p-4 text-white">
          <p class="font-mono text-[11px] uppercase tracking-wider text-field-tint">
            Selected Corridor: {{ activeLocation.name }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-white/90">
            {{ activeLocation.description }}
          </p>
        </div>
      </div>
    </div>
  </BaseSection>
</template>
