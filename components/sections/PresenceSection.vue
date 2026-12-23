<script setup lang="ts">
import { ArrowRight, Compass, Globe2, MapPin } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent, type TradeLocation } from '~/data/siteContent'

const emit = defineEmits<{
  enquireRegion: [regionName: string]
}>()

const MAP_WIDTH = 680
const MAP_HEIGHT = 380
const MIN_ZOOM_WIDTH = 260

interface TradeRoute {
  id: string
  d: string
  stroke: string
  dashArray: string
  activeIds: TradeLocation['id'][]
  baseWidth: number
  baseOpacity: number
}

const tradeRoutes: TradeRoute[] = [
  {
    id: 'india-east-africa',
    d: 'M 565 138 Q 465 92 372 196',
    stroke: '#1A4D2E',
    dashArray: '7 5',
    activeIds: ['india', 'east-africa', 'uganda'],
    baseWidth: 1.6,
    baseOpacity: 0.35,
  },
  {
    id: 'india-tanzania',
    d: 'M 565 138 Q 468 232 344 262',
    stroke: '#426920',
    dashArray: '7 5',
    activeIds: ['india', 'tanzania'],
    baseWidth: 1.6,
    baseOpacity: 0.35,
  },
  {
    id: 'uganda-west-africa',
    d: 'M 318 214 Q 240 165 158 188',
    stroke: '#9B2226',
    dashArray: '5 4',
    activeIds: ['west-africa', 'uganda'],
    baseWidth: 1.8,
    baseOpacity: 0.45,
  },
]

const activeId = ref<TradeLocation['id']>('india')
const vbX = ref(0)
const vbY = ref(0)
const vbW = ref(MAP_WIDTH)
const vbH = ref(MAP_HEIGHT)
const isDragging = ref(false)
const dragStart = ref({ clientX: 0, clientY: 0, vbX: 0, vbY: 0 })

const activeLocation = computed(
  () =>
    siteContent.presence.locations.find((loc) => loc.id === activeId.value) ??
    siteContent.presence.locations[0]
)

const isZoomed = computed(() => vbW.value < MAP_WIDTH - 1)

const svgViewBox = computed(
  () =>
    `${Math.round(vbX.value)} ${Math.round(vbY.value)} ${Math.round(vbW.value)} ${Math.round(vbH.value)}`
)

function clampViewBox(x: number, y: number, w: number) {
  const clampedW = Math.max(MIN_ZOOM_WIDTH, Math.min(MAP_WIDTH, w))
  const clampedH = clampedW * (MAP_HEIGHT / MAP_WIDTH)
  return {
    x: Math.max(0, Math.min(MAP_WIDTH - clampedW, x)),
    y: Math.max(0, Math.min(MAP_HEIGHT - clampedH, y)),
    w: clampedW,
    h: clampedH,
  }
}

function setViewBox(next: { x: number; y: number; w: number; h: number }) {
  vbX.value = next.x
  vbY.value = next.y
  vbW.value = next.w
  vbH.value = next.h
}

function startPan(clientX: number, clientY: number) {
  if (!isZoomed.value) return
  isDragging.value = true
  dragStart.value = { clientX, clientY, vbX: vbX.value, vbY: vbY.value }
}

function panBy(clientX: number, clientY: number, svg: SVGSVGElement | null) {
  if (!isDragging.value || !svg) return
  const rect = svg.getBoundingClientRect()
  const dx = ((clientX - dragStart.value.clientX) / rect.width) * vbW.value
  const dy = ((clientY - dragStart.value.clientY) / rect.height) * vbH.value
  setViewBox(clampViewBox(dragStart.value.vbX - dx, dragStart.value.vbY - dy, vbW.value))
}

function handleWheel(event: WheelEvent) {
  const svg = event.currentTarget as SVGSVGElement | null
  if (!svg) return
  const rect = svg.getBoundingClientRect()
  const relX = (event.clientX - rect.left) / rect.width
  const relY = (event.clientY - rect.top) / rect.height

  const factor = event.deltaY > 0 ? 1.14 : 0.88
  const nextW = vbW.value * factor
  const nextH = nextW * (MAP_HEIGHT / MAP_WIDTH)
  const focusX = vbX.value + relX * vbW.value
  const focusY = vbY.value + relY * vbH.value

  setViewBox(clampViewBox(focusX - relX * nextW, focusY - relY * nextH, nextW))
}

function handleMouseMove(event: MouseEvent) {
  panBy(event.clientX, event.clientY, event.currentTarget as SVGSVGElement | null)
}

function handleTouchStart(event: TouchEvent) {
  if (event.touches.length === 1) {
    startPan(event.touches[0].clientX, event.touches[0].clientY)
  }
}

function handleTouchMove(event: TouchEvent) {
  if (event.touches.length === 1) {
    panBy(
      event.touches[0].clientX,
      event.touches[0].clientY,
      event.currentTarget as SVGSVGElement | null
    )
  }
}

function stopDragging() {
  isDragging.value = false
}

function resetViewBox() {
  setViewBox({ x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT })
}

function selectRegion(id: TradeLocation['id']) {
  activeId.value = id
}

function handleEnquireRegion() {
  emit('enquireRegion', activeLocation.value.name)
  if (typeof document !== 'undefined') {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
}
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
        <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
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
            :viewBox="svgViewBox"
            :style="{ touchAction: isZoomed ? 'none' : 'pan-y' }"
            :class="[
              'h-auto w-full select-none',
              isZoomed ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in',
            ]"
            role="img"
            aria-label="Interactive map showing Shreebhumija operations in India, Tanzania, Uganda, East Africa, and expanding to West Africa"
            @wheel.prevent="handleWheel"
            @mousedown="startPan($event.clientX, $event.clientY)"
            @mousemove="handleMouseMove"
            @mouseup="stopDragging"
            @mouseleave="stopDragging"
            @touchstart="handleTouchStart"
            @touchmove.prevent="handleTouchMove"
            @touchend="stopDragging"
            @dblclick="resetViewBox"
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
              :fill="
                activeId === 'east-africa' || activeId === 'tanzania' || activeId === 'uganda'
                  ? '#BFEE95'
                  : '#DDE5DB'
              "
              fill-opacity="0.75"
              stroke="#426920"
              stroke-width="1.2"
              class="cursor-pointer transition-colors duration-200"
              @click="selectRegion('east-africa')"
            />

            <!-- West Africa Highlight Region -->
            <path
              d="M 116 154 L 185 148 L 212 184 L 198 220 L 146 216 L 114 192 Z"
              :fill="activeId === 'west-africa' ? '#FFDAD6' : '#E7E9E4'"
              fill-opacity="0.8"
              stroke="#9B2226"
              stroke-width="1.2"
              stroke-dasharray="4 3"
              class="cursor-pointer transition-colors duration-200"
              @click="selectRegion('west-africa')"
            />

            <!-- Stylized Indian Subcontinent Silhouette -->
            <path
              d="M 505 74 L 575 68 L 622 96 L 614 136 L 578 178 L 558 224 L 538 192 L 512 146 L 494 114 Z"
              :fill="activeId === 'india' ? '#BFEE95' : '#EAE0D0'"
              stroke="#426920"
              stroke-width="1.5"
              stroke-linejoin="round"
              class="cursor-pointer transition-colors duration-200"
              @click="selectRegion('india')"
            />

            <!-- Animated Trade Corridors -->
            <path
              v-for="route in tradeRoutes"
              :key="route.id"
              :d="route.d"
              fill="none"
              :stroke="route.stroke"
              :stroke-width="route.activeIds.includes(activeId) ? 3 : route.baseWidth"
              :stroke-opacity="route.activeIds.includes(activeId) ? 0.95 : route.baseOpacity"
              :stroke-dasharray="route.dashArray"
              class="trade-route-flow transition-all duration-200"
            />

            <!-- Interactive Location Pins -->
            <g
              v-for="loc in siteContent.presence.locations"
              :key="loc.id"
              class="cursor-pointer"
              @click.stop="selectRegion(loc.id)"
              @mouseenter="selectRegion(loc.id)"
            >
              <circle
                :cx="loc.x"
                :cy="loc.y"
                :r="activeId === loc.id ? 19 : 11"
                :fill="loc.status === 'Expanding' ? '#9B2226' : '#1A4D2E'"
                :fill-opacity="activeId === loc.id ? 0.25 : 0.1"
                :class="activeId === loc.id ? 'map-pin-pulse' : 'transition-all duration-200'"
              />
              <circle
                :cx="loc.x"
                :cy="loc.y"
                :r="activeId === loc.id ? 8 : 6"
                :fill="loc.status === 'Expanding' ? '#9B2226' : '#1A4D2E'"
                stroke="#FFFFFF"
                stroke-width="2.5"
                class="transition-all duration-200"
              />
              <g :transform="`translate(${loc.x}, ${loc.y - 16})`">
                <rect
                  x="-44"
                  y="-18"
                  width="88"
                  height="20"
                  rx="10"
                  :fill="
                    activeId === loc.id
                      ? loc.status === 'Expanding'
                        ? '#9B2226'
                        : '#1A4D2E'
                      : '#FFFFFF'
                  "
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

        <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span class="font-semibold text-forest-green">{{ siteContent.presence.worldwideNote }}</span>
          <span>Scroll to zoom • Drag to pan • Double-click to reset</span>
        </div>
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
            @click="selectRegion(loc.id)"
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

        <div
          class="flex flex-col gap-3 rounded-xl border border-forest-green/20 bg-forest-green p-4 text-white sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p class="font-mono text-[11px] uppercase tracking-wider text-field-tint">
              Selected Corridor: {{ activeLocation.name }}
            </p>
            <p class="mt-1 text-xs leading-relaxed text-white/90">
              {{ activeLocation.description }}
            </p>
          </div>
          <button
            type="button"
            class="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 py-2.5 text-xs font-semibold text-forest-green transition-colors hover:bg-harvest-cream sm:w-auto sm:py-2"
            @click="handleEnquireRegion"
          >
            Enquire for {{ activeLocation.name }}
            <ArrowRight class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  </BaseSection>
</template>
