<script setup lang="ts">
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-vue-next'
import { computed, reactive, ref, watch } from 'vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseSection from '~/components/ui/BaseSection.vue'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import { siteContent } from '~/data/siteContent'
import { contactSchema } from '~/utils/contactSchema'

const props = defineProps<{
  selectedProduct?: string
  selectedLocation?: string
}>()

const productOptions = computed(() => [
  ...siteContent.productsSection.products.map((p) => p.name),
  'Other Organic Crops / Custom Commodity Enquiry',
])

const inputClasses =
  'mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest-green focus:outline-none focus:ring-2 focus:ring-forest-green/20'

const form = reactive({
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  productInterest: productOptions.value[0],
  location: '',
  message: '',
  website: '', // honeypot anti-spam field
})

const fieldErrors = reactive<Record<string, string>>({})

watch(
  () => props.selectedProduct,
  (newProduct) => {
    if (newProduct) {
      form.productInterest = newProduct
    }
  }
)

watch(
  () => props.selectedLocation,
  (newLocation) => {
    if (newLocation) {
      form.location = newLocation
    }
  }
)

const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
const statusMessage = ref('')

function clearErrors() {
  for (const key of Object.keys(fieldErrors)) {
    delete fieldErrors[key]
  }
}

async function handleSubmit() {
  submitStatus.value = 'idle'
  statusMessage.value = ''
  clearErrors()

  const parsed = contactSchema.safeParse(form)
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || '')
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message
      }
    }
    submitStatus.value = 'error'
    statusMessage.value = 'Please check the highlighted fields before submitting.'
    return
  }

  isSubmitting.value = true

  try {
    const response = await $fetch<{ ok: boolean; message: string }>('/api/contact', {
      method: 'POST',
      body: parsed.data,
    })

    submitStatus.value = 'success'
    statusMessage.value =
      response.message ||
      'Thank you! Your B2B quote request has been sent to our trade desk.'

    form.fullName = ''
    form.companyName = ''
    form.email = ''
    form.phone = ''
    form.location = ''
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
      <!-- Left Info & Trade Contact Card -->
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
          </dl>
        </div>
      </div>

      <!-- Right B2B Quote Form -->
      <div class="lg:col-span-7">
        <form
          novalidate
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
                v-model="form.fullName"
                type="text"
                placeholder="e.g., Rajesh Kulkarni"
                :class="inputClasses"
                @input="delete fieldErrors.fullName"
              />
              <p v-if="fieldErrors.fullName" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.fullName }}
              </p>
            </div>

            <div>
              <label for="companyName" class="block text-xs font-semibold text-ink">
                Company / Business Name <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="companyName"
                v-model="form.companyName"
                type="text"
                placeholder="e.g., Sahyadri Wholefoods Pvt. Ltd."
                :class="inputClasses"
                @input="delete fieldErrors.companyName"
              />
              <p v-if="fieldErrors.companyName" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.companyName }}
              </p>
            </div>

            <div>
              <label for="email" class="block text-xs font-semibold text-ink">
                Email <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="you@example.com"
                :class="inputClasses"
                @input="delete fieldErrors.email"
              />
              <p v-if="fieldErrors.email" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.email }}
              </p>
            </div>

            <div>
              <label for="phone" class="block text-xs font-semibold text-ink">
                Phone / WhatsApp <span class="text-turban-crimson">*</span>
              </label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                placeholder="+91 98XXX XXXXX"
                :class="inputClasses"
                @input="delete fieldErrors.phone"
              />
              <p v-if="fieldErrors.phone" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.phone }}
              </p>
            </div>

            <div>
              <label for="productInterest" class="block text-xs font-semibold text-ink">
                Product of Interest
              </label>
              <select
                id="productInterest"
                v-model="form.productInterest"
                :class="inputClasses"
              >
                <option v-for="option in productOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div>
              <label for="location" class="block text-xs font-semibold text-ink">
                Location <span class="font-normal text-ink-muted">(Optional)</span>
              </label>
              <input
                id="location"
                v-model="form.location"
                type="text"
                placeholder="e.g., Indore, Tanzania, or Global"
                :class="inputClasses"
                @input="delete fieldErrors.location"
              />
              <p v-if="fieldErrors.location" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.location }}
              </p>
            </div>

            <div class="sm:col-span-2">
              <label for="message" class="block text-xs font-semibold text-ink">
                Additional Specifications / Notes
              </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="3"
                placeholder="Share preferred packaging, inspection needs, or enquiry details..."
                :class="inputClasses"
                @input="delete fieldErrors.message"
              />
              <p v-if="fieldErrors.message" class="mt-1 text-xs text-turban-crimson">
                {{ fieldErrors.message }}
              </p>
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
