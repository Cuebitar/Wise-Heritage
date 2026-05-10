<template>
  <div class="section-pad">
    <AdminAccountHeader
      eyebrow="Product editor"
      :title="product ? form.name || 'Edit product' : 'Edit product'"
      description="Refine the public-facing details for a single catalog record and preview how the updates will read before you save."
    />

    <!-- Loading state -->
    <section v-if="loading" class="shell py-20 text-center text-sm text-dental-secondary">
      Loading product...
    </section>

    <!-- Product found -->
    <section v-else-if="product" class="shell mt-10">
      <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="section-kicker">Edit product</p>
          <h1 class="headline mt-3">{{ form.name }}</h1>
        </div>
        <NuxtLink to="/admin-product" class="btn-secondary">Back to dashboard</NuxtLink>
      </div>

      <div class="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">

        <!-- Edit form -->
        <div class="surface-panel p-6">
          <h2 class="font-heading text-4xl">Core details</h2>
          <form class="mt-6 space-y-4" @submit.prevent="save">
            <input v-model="form.name" class="input-field" placeholder="Product name" required />
            <input v-model="form.brand" class="input-field" placeholder="Brand" required />
            <select v-model="form.category" class="input-field" required>
              <option value="" disabled>Select category</option>
              <option v-for="cat in editableCategories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <input v-model="form.subcategory" class="input-field" placeholder="Subcategory (e.g. Guided Biofilm Therapy)" />
            <textarea v-model="form.shortDescription" rows="6" class="input-field resize-none" placeholder="Short description" required></textarea>

            <p v-if="saveError" class="text-sm text-red-600">{{ saveError }}</p>

            <div class="flex gap-3">
              <button type="submit" class="btn-primary" :disabled="saving">{{ saving ? 'Saving...' : 'Save changes' }}</button>
              <NuxtLink :to="`/products/${product.id ?? ''}`" class="btn-secondary">View public page</NuxtLink>
            </div>

            <p v-if="saved" class="text-sm text-dental-secondary">Changes saved successfully.</p>
          </form>
        </div>

        <!-- Live preview -->
        <div class="surface-panel p-6">
          <h2 class="font-heading text-4xl">Preview</h2>
          <div class="mt-6 rounded-[1.8rem] border border-[rgba(19,54,74,0.08)] bg-white/60 p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ form.category }}</p>
            <h3 class="mt-4 text-4xl">{{ form.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ form.shortDescription }}</p>
            <div class="mt-6 flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-4">
              <div>
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-secondary">{{ form.brand }}</p>
                <p class="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">{{ form.subcategory }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Not found -->
    <section v-else class="shell mt-10">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Product not found.</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">This product may have been deleted or the URL is incorrect.</p>
        <NuxtLink to="/admin-product" class="btn-primary mt-8">Return to admin</NuxtLink>
      </div>
    </section>

  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { useRoute, useSeoMeta } from '#imports'
import { categories } from '~/data/products'

definePageMeta({ middleware: ['auth', 'password-update'] })

const { $db } = useNuxtApp()
const route = useRoute()

// ─── State ────────────────────────────────────────────────────────────────────
const product = ref(null)
const loading = ref(true)
const saving = ref(false)
const saved = ref(false)
const saveError = ref('')

const form = reactive({ name: '', brand: '', category: '', subcategory: '', shortDescription: '' })
const editableCategories = categories.filter((c) => c !== 'All')

// ─── Load product from Firestore ──────────────────────────────────────────────
onMounted(async () => {
  const snapshot = await getDoc(doc($db, 'products', route.params.id))
  if (snapshot.exists()) {
    product.value = { firestoreId: snapshot.id, ...snapshot.data() }
    Object.assign(form, {
      name: product.value.name,
      brand: product.value.technicalSpecs?.Brand ?? '',
      category: product.value.category,
      subcategory: product.value.subcategory ?? '',
      shortDescription: product.value.shortDescription ?? product.value.description ?? '',
    })
  }
  loading.value = false
})

// ─── Save changes to Firestore ────────────────────────────────────────────────
const save = async () => {
  saving.value = true
  saveError.value = ''
  saved.value = false
  try {
    await updateDoc(doc($db, 'products', route.params.id), {
      name: form.name,
      category: form.category,
      subcategory: form.subcategory,
      shortDescription: form.shortDescription,
      'technicalSpecs.Brand': form.brand,
      updatedAt: new Date().toISOString(),
    })
    saved.value = true
    setTimeout(() => { saved.value = false }, 4000)
  } catch {
    saveError.value = 'Save failed. Please check your connection and try again.'
  } finally {
    saving.value = false
  }
}

useSeoMeta({
  title: 'Edit product',
  description: 'Edit catalog product details in the Wise Heritage admin interface.',
  robots: 'noindex, nofollow',
})
</script>
