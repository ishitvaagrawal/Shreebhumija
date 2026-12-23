<script setup lang="ts">
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, AlertCircle } from 'lucide-vue-next'
import { computed, reactive, ref, watch } from 'vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent } from '~/data/siteContent'

const props = defineProps<{
  selectedProduct?: string
}>()

const productOptions = computed(() => [
  ...siteContent.productsSection.products.map((p) => `${p.name} (${p.packaging})`),
  'Other Organic Crops / Custom Commodity Enquiry',
])

const form = reactive({
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  productInterest: productOptions.value[0],
  quantity: '',
  deliveryLocation: '',
  message: '',
  website: '', // honeypot anti-spam field
})

watch(
  () => props.selectedProduct,
  (newProduct) => {
    if (newProduct) {
      form.productInterest = newProduct
    }
  }
)

const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
const statusMessage = ref('')

async function handleSubmit() {
  submitStatus.value = 'idle'
  statusMessage.value = ''
  isSubmitting.value = true

  try {
    const response = await $fetch<{ ok: boolean; message: string }>('/api/contact', {
      method: 'POST',
      body: { ...form },
    })

    submitStatus.value = 'success'
    statusMessage.value =
      response.message ||
      'Thank you! Your B2B quote request has been sent to our procurement desk.'

    form.fullName = ''
    form.companyName = ''
    form.email = ''
    form.phone = ''
    form.quantity = ''
    form.deliveryLocation = ''
    form.message = ''
  } catch (err: any) {
    submitStatus.value = 'error'
    statusMessage.value =
      err?.data?.statusMessage ||
      err?.data?.message ||
      'Unable to send your enquiry right now. Please try again or email us directly.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <BaseSection id="contact" tone="surface">
    <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <!-- Left Info & FPO Contact Card -->
      <div class="lg:col-span-5">
        <SectionHeading
          :eyebrow="siteContent.contact.eyebrow"
          :title="siteContent.contact.title"
          :subtitle="siteContent.contact.subtitle"
          class="mb-8"
        />

        <div
          class="rounded-2xl border border-outline-variant/80 bg-harvest-cream p-6 shadow-warm-sm sm:p-7"
        >
          <h3 class="font-serif text-lg font-semibold text-forest-green">
            Shreebhumija Trade Desk Details
          </h3>

          <dl class="mt-5 space-y-4 text-sm">
            <div class="flex items-start gap-3">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
              <div>
                <dt class="font-semibold text-ink">Registered Office & Aggregation Hub</dt>
                <dd class="mt-0.5 text-ink-muted">{{ siteContent.company.address }}</dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <Mail class="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
              <div>
                <dt class="font-semibold text-ink">B2B Trade Email</dt>
                <dd class="mt-0.5">
                  <a
                    :href="`mailto:${siteContent.company.email}`"
                    class="text-forest-green underline-offset-2 hover:underline"
                  >
                    {{ siteContent.company.email }}
                  </a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <Phone class="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
              <div>
                <dt class="font-semibold text-ink">Procurement & WhatsApp Desk</dt>
                <dd class="mt-0.5">
                  <a
                    :href="`tel:${siteContent.company.phone.replace(/\s+/g, '')}`"
                    class="text-ink-muted hover:text-forest-green"
                  >
                    {{ siteContent.company.phone }}
                  </a>
                </dd>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <Clock class="mt-0.5 h-4 w-4 shrink-0 text-forest-green" />
              <div>
                <dt class="font-semibold text-ink">Business Hours</dt>
                <dd class="mt-0.5 text-ink-muted">{{ siteContent.company.hours }}</dd>
              </div>
            </div>
          </dl>
        </div>
      </div>

      <!-- Right B2B Quote Form -->
      <div class="lg:col-span-7">
        <form
          class="rounded-2xl border border-outline-variant bg-surface-card p-6 shadow-warm-sm sm:p-8"
          @submit.prevent="handleSubmit"
        >
          <!-- Honeypot field -->
          <input
            v-model="form.website"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
            class="hidden"
            aria-hidden="true"
          />

          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="fullName" class="block text-xs font-semibold text-ink">
                Full Name <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="fullName"
                v-model.trim="form.fullName"
                type="text"
                required
                placeholder="e.g., Rajesh Kulkarni"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div>
              <label for="companyName" class="block text-xs font-semibold text-ink">
                Company / Business Name <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="companyName"
                v-model.trim="form.companyName"
                type="text"
                required
                placeholder="e.g., Sahyadri Wholefoods Pvt. Ltd."
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div>
              <label for="email" class="block text-xs font-semibold text-ink">
                Business Email <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="email"
                v-model.trim="form.email"
                type="email"
                required
                placeholder="procurement@company.in"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div>
              <label for="phone" class="block text-xs font-semibold text-ink">
                Phone / WhatsApp <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="phone"
                v-model.trim="form.phone"
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="productInterest" class="block text-xs font-semibold text-ink">
                Product of Interest
              </label>
              <select
                id="productInterest"
                v-model="form.productInterest"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              >
                <option v-for="option in productOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div>
              <label for="quantity" class="block text-xs font-semibold text-ink">
                Estimated Quantity <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="quantity"
                v-model.trim="form.quantity"
                type="text"
                required
                placeholder="e.g., 5 Metric Tons / 20 Bales"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div>
              <label for="deliveryLocation" class="block text-xs font-semibold text-ink">
                Delivery Location
              </label>
              <input
                id="deliveryLocation"
                v-model.trim="form.deliveryLocation"
                type="text"
                placeholder="e.g., Pune / JNPT Port / Delhi NCR"
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="message" class="block text-xs font-semibold text-ink">
                Additional Specifications / Packaging Notes
              </label>
              <textarea
                id="message"
                v-model.trim="form.message"
                rows="3"
                placeholder="Share preferred packaging, inspection needs, or delivery schedule..."
                class="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20"
              />
            </div>
          </div>

          <div
            v-if="submitStatus === 'success'"
            class="mt-5 flex items-start gap-2.5 rounded-lg border border-field-green/30 bg-field-tint/25 p-3.5 text-sm text-forest-green"
            role="status"
          >
            <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" />
            <span>{{ statusMessage }}</span>
          </div>

          <div
            v-if="submitStatus === 'error'"
            class="mt-5 flex items-start gap-2.5 rounded-lg border border-turban-crimson/30 bg-turban-crimson/10 p-3.5 text-sm text-turban-crimson"
            role="alert"
          >
            <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
            <span>{{ statusMessage }}</span>
          </div>

          <div class="mt-6">
            <BaseButton type="submit" size="lg" class="w-full" :disabled="isSubmitting">
              <Send class="h-4 w-4" />
              <span>{{ isSubmitting ? 'Sending Quote Request...' : 'Submit B2B Quote Request' }}</span>
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </BaseSection>
</template>
