<template>
  <div class="section-pad pb-28">
    <AdminAccountHeader
      eyebrow="Admin dashboard"
      title="Product catalog and customer enquiries."
      description="Manage products, answer inbound leads, and keep the public-facing company details aligned with your latest operations."
    />

    <!-- Tab navigation -->
    <section class="shell mt-8">
      <div class="flex gap-3">
        <button
          type="button"
          class="rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-[0.16em] transition duration-300"
          :class="tab === 'products' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] bg-white/70 text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
          @click="tab = 'products'"
        >
          Products
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-[0.16em] transition duration-300"
          :class="tab === 'enquiries' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] bg-white/70 text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
          @click="switchToEnquiries"
        >
          Enquiries
          <span
            v-if="enquiries.length"
            class="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-dental-blue px-1 text-xs text-white"
          >
            {{ enquiries.length }}
          </span>
        </button>
      </div>
    </section>

    <!-- Products tab -->
    <template v-if="tab === 'products'">
      <section class="shell mt-10">

        <!-- Top bar: search + add button -->
        <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="relative w-full sm:max-w-xs">
            <input
              id="admin-product-search"
              v-model="searchQuery"
              aria-label="Search products"
              class="input-field pl-10"
              placeholder="Search products..."
            />
            <svg
              aria-hidden="true"
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dental-secondary"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <NuxtLink to="/admin/products/add" class="btn-primary shrink-0 self-start sm:self-auto">
            <svg aria-hidden="true" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add product
          </NuxtLink>
        </div>

        <!-- Seed banner — only when empty -->
        <div
          v-if="productsLoaded && !productsStore.adminList.length"
          class="surface-panel mb-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p class="font-semibold text-dental-blue-dark">No products yet</p>
            <p class="mt-1 text-sm leading-6 text-dental-secondary">
              Seed the catalog with the built-in starter set to get up and running quickly.
            </p>
          </div>
          <button
            type="button"
            class="btn-secondary shrink-0 self-start sm:self-auto"
            :disabled="seeding"
            @click="seedProducts"
          >
            {{ seeding ? 'Seeding...' : 'Seed initial catalog' }}
          </button>
        </div>

        <!-- Loading -->
        <div v-if="loadingProducts" class="surface-panel py-12 text-center text-sm text-dental-secondary">
          Loading catalog...
        </div>

        <!-- Grouped, orderable catalog -->
        <template v-else-if="groups.length">
          <div class="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-5 text-dental-secondary">
            <span v-if="!searchQuery">
              Drag <span class="font-bold">⠿</span> category headers to reorder categories, and drag rows to reorder products within a category — the same arrangement is used on the public catalog page.
            </span>
            <span v-else>Clear the search to reorder categories and products.</span>
            <span v-if="orderSaving" class="font-semibold text-dental-blue">Saving…</span>
            <button
              v-if="!searchQuery"
              type="button"
              class="ml-auto shrink-0 rounded-full border border-[rgba(19,54,74,0.14)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary transition hover:border-[rgba(19,54,74,0.28)]"
              @click="toggleCollapseAll"
            >
              {{ allCollapsed ? 'Expand all' : 'Collapse all' }}
            </button>
          </div>

          <div class="lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-8">
            <!-- Sidebar: at-a-glance category order, draggable to reorder, click to jump -->
            <aside v-if="!searchQuery" class="mb-8 hidden lg:block">
              <div class="surface-panel sticky p-4" style="top: calc(var(--nav-offset) + 1.5rem);">
                <p class="mb-2 px-2.5 text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary">Category order</p>
                <draggable
                  v-model="groups"
                  tag="div"
                  class="space-y-1"
                  item-key="category"
                  handle=".cat-drag-handle"
                  :animation="150"
                  :force-fallback="true"
                  ghost-class="drag-ghost"
                  @change="onCategoryReorder"
                >
                  <template #item="{ element: group, index }">
                    <div class="group flex items-center gap-2 rounded-xl px-2.5 py-2 transition hover:bg-[rgba(19,54,74,0.06)]">
                      <span
                        class="cat-drag-handle cursor-grab select-none text-dental-secondary/40 transition group-hover:text-dental-secondary"
                        aria-hidden="true"
                      >⠿</span>
                      <span class="w-5 shrink-0 text-center text-xs font-bold tabular-nums text-dental-secondary/50">{{ index + 1 }}</span>
                      <button
                        type="button"
                        class="min-w-0 flex-1 truncate text-left text-sm font-medium text-dental-blue-dark"
                        @click="scrollToCategory(group.category)"
                      >
                        {{ group.category }}
                      </button>
                      <span class="shrink-0 text-xs text-dental-secondary">{{ group.products.length }}</span>
                    </div>
                  </template>
                </draggable>
              </div>
            </aside>

          <draggable
            v-model="groups"
            tag="div"
            class="space-y-8"
            item-key="category"
            handle=".cat-drag-handle"
            :animation="150"
            :force-fallback="true"
            :disabled="!!searchQuery"
            ghost-class="drag-ghost"
            @change="onCategoryReorder"
          >
            <template #item="{ element: group }">
              <div :id="categorySectionId(group.category)" class="surface-panel overflow-hidden" style="scroll-margin-top: calc(var(--nav-offset) + 1.5rem);">
                <div class="flex items-center gap-3 border-b border-[rgba(19,54,74,0.08)] bg-[rgba(19,54,74,0.03)] px-5 py-4">
                  <span
                    v-if="!searchQuery"
                    class="cat-drag-handle cursor-grab select-none text-lg text-dental-secondary/40 transition hover:text-dental-secondary"
                    aria-hidden="true"
                  >⠿</span>
                  <h2 class="font-heading text-xl font-semibold tracking-[-0.01em]">{{ group.category }}</h2>
                  <span class="ml-auto text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary">
                    {{ group.products.length }} product{{ group.products.length === 1 ? '' : 's' }}
                  </span>
                  <button
                    type="button"
                    class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-dental-secondary transition hover:bg-[rgba(19,54,74,0.06)]"
                    :aria-expanded="!collapsedCategories.has(group.category)"
                    :aria-label="collapsedCategories.has(group.category) ? `Expand ${group.category}` : `Collapse ${group.category}`"
                    @click="toggleCollapse(group.category)"
                  >
                    <svg
                      aria-hidden="true"
                      class="h-4 w-4 transition duration-200"
                      :class="collapsedCategories.has(group.category) ? '-rotate-90' : ''"
                      fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>

                <div v-if="!collapsedCategories.has(group.category)" class="overflow-x-auto">
                  <table class="min-w-full text-left text-sm">
                    <thead class="bg-[rgba(19,54,74,0.03)] text-dental-secondary">
                      <tr>
                        <th class="w-10 px-5 py-2.5"></th>
                        <th class="px-2 py-2.5 font-bold uppercase tracking-[0.16em]">Product</th>
                        <th class="hidden px-5 py-2.5 font-bold uppercase tracking-[0.16em] md:table-cell">Subcategory</th>
                        <th class="hidden px-5 py-2.5 font-bold uppercase tracking-[0.16em] lg:table-cell">Status</th>
                        <th class="px-5 py-2.5 font-bold uppercase tracking-[0.16em]">Actions</th>
                      </tr>
                    </thead>
                    <draggable
                      v-model="group.products"
                      tag="tbody"
                      item-key="firestoreId"
                      handle=".drag-handle"
                      :animation="150"
                      :force-fallback="true"
                      :disabled="!!searchQuery"
                      ghost-class="drag-ghost"
                      @change="onProductReorder(group)"
                    >
                      <template #item="{ element: product }">
                        <tr class="border-t border-[rgba(19,54,74,0.07)] bg-white/40 transition duration-150 hover:bg-white/70">
                          <td class="px-5 py-4">
                            <span
                              v-if="!searchQuery"
                              class="drag-handle cursor-grab select-none text-lg text-dental-secondary/40 transition hover:text-dental-secondary"
                              aria-hidden="true"
                            >⠿</span>
                          </td>
                          <td class="px-2 py-4">
                            <p class="font-semibold text-dental-blue-dark">{{ product.name }}</p>
                            <p class="text-xs text-dental-secondary">{{ product.technicalSpecs?.Brand ?? product.brand }}</p>
                          </td>
                          <td class="hidden px-5 py-4 text-dental-secondary md:table-cell">{{ product.subcategory || '—' }}</td>
                          <td class="hidden px-5 py-4 lg:table-cell">
                            <span
                              class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]"
                              :class="product.isPublished
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'"
                            >
                              <span class="h-1.5 w-1.5 rounded-full" :class="product.isPublished ? 'bg-emerald-500' : 'bg-amber-500'" />
                              {{ product.isPublished ? 'Published' : 'Draft' }}
                            </span>
                          </td>
                          <td class="px-5 py-4">
                            <div class="flex gap-2">
                              <NuxtLink
                                :to="`/admin-product/${product.firestoreId}`"
                                class="btn-secondary !px-4 !py-2 !text-xs"
                              >
                                Edit
                              </NuxtLink>
                              <NuxtLink
                                :to="`/admin/products/${product.firestoreId}/preview`"
                                class="rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary transition duration-300 hover:border-dental-blue hover:text-dental-blue"
                              >
                                Preview
                              </NuxtLink>
                              <button
                                type="button"
                                class="rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary transition duration-300 hover:border-red-300 hover:text-red-600"
                                @click="deleteProduct(product.firestoreId, product.name)"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      </template>
                    </draggable>
                  </table>
                </div>
              </div>
            </template>
          </draggable>
          </div>
        </template>

        <!-- Empty search state -->
        <div v-else-if="searchQuery" class="surface-panel py-12 text-center text-sm text-dental-secondary">
          No products match "<span class="font-semibold">{{ searchQuery }}</span>".
        </div>

      </section>
    </template>

    <!-- Enquiries tab -->
    <template v-if="tab === 'enquiries'">
      <EnquiriesTab :enquiries="enquiries" :loading="loadingEnquiries" />
    </template>

    <!-- Floating add button (products tab only) -->
    <Transition name="fab">
      <NuxtLink
        v-if="tab === 'products'"
        to="/admin/products/add"
        class="fixed bottom-8 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-[0_18px_40px_rgba(46,140,139,0.38)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(46,140,139,0.46)] sm:h-auto sm:w-auto sm:gap-2.5 sm:rounded-full sm:px-5 sm:py-3.5"
        style="background: linear-gradient(135deg, var(--teal) 0%, #206d7b 100%); color: #fff9f1;"
        aria-label="Add product"
      >
        <svg aria-hidden="true" class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        <span class="hidden text-sm font-bold uppercase tracking-[0.18em] sm:block">Add product</span>
      </NuxtLink>
    </Transition>

    <!-- Delete confirmation dialog -->
    <Dialog
      :is-open="dialog.isOpen"
      :title="dialog.title"
      :description="dialog.description"
      action-label="Delete"
      :variant="dialog.variant"
      :is-loading="dialog.isLoading"
      @confirm="confirmDelete"
      @cancel="closeDialog"
    />

    <AppToast :show="toast.show" :type="toast.type" :message="toast.message" />
  </div>
</template>

<script setup>
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useSeoMeta } from '#imports'
import draggable from 'vuedraggable'
import { sortCategories, sortProducts } from '~/composables/useCatalogOrder.js'
import { products as staticProducts } from '~/data/products'
import { useProductsStore } from '~/stores/products'

definePageMeta({ middleware: ['auth', 'password-update'] })

const { $db } = useNuxtApp()
const productsStore = useProductsStore()

const tab = ref('products')
const enquiries = ref([])
const searchQuery = ref('')
const loadingProducts = ref(true)
const loadingEnquiries = ref(false)
const productsLoaded = ref(false)
const seeding = ref(false)
const orderSaving = ref(false)

// Dialog state
const dialog = ref({
  isOpen: false,
  title: '',
  description: '',
  variant: 'info',
  isLoading: false,
  actionType: null,
  pendingData: null,
})

const toast = reactive({ show: false, type: 'success', message: '' })
let toastTimer = null

const showToast = (message, type = 'success') => {
  clearTimeout(toastTimer)
  Object.assign(toast, { show: true, type, message })
  toastTimer = setTimeout(() => { toast.show = false }, 4000)
}

const filteredProducts = computed(() => {
  let result = productsStore.adminList
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    result = result.filter((p) =>
      [p.name, p.technicalSpecs?.Brand ?? p.brand, p.category].some((v) => String(v ?? '').toLowerCase().includes(q)),
    )
  }
  return result
})

// Products grouped by category, in the same order used on the public catalog page
// (settings/catalogOrder — see composables/useCatalogOrder.js). Kept as a plain ref
// rather than a computed so drag-and-drop can mutate it directly; rebuilt whenever
// the search query or underlying product list changes.
const groups = ref([])

const rebuildGroups = () => {
  const map = new Map()
  for (const product of filteredProducts.value) {
    if (!map.has(product.category)) map.set(product.category, [])
    map.get(product.category).push(product)
  }
  groups.value = sortCategories([...map.keys()], productsStore.categoryOrder)
    .map((category) => ({
      category,
      products: sortProducts(map.get(category), productsStore.productOrder[category] ?? []),
    }))
}

// Anchors each category card so the sidebar's category list can jump to it.
const categorySectionId = (category) => `admin-cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
const scrollToCategory = (category) => {
  document.getElementById(categorySectionId(category))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

watch(searchQuery, rebuildGroups)
watch(() => productsStore.adminList, rebuildGroups)

// Collapsing categories hides their product rows so the category order itself is
// easier to see and rearrange. Keyed by category name rather than stored on the
// group objects, so it survives rebuildGroups() recreating those objects.
const collapsedCategories = ref(new Set())
const allCollapsed = computed(() => groups.value.length > 0 && groups.value.every((g) => collapsedCategories.value.has(g.category)))

const toggleCollapse = (category) => {
  const next = new Set(collapsedCategories.value)
  next.has(category) ? next.delete(category) : next.add(category)
  collapsedCategories.value = next
}

const toggleCollapseAll = () => {
  collapsedCategories.value = allCollapsed.value ? new Set() : new Set(groups.value.map((g) => g.category))
}

const onCategoryReorder = async () => {
  orderSaving.value = true
  try {
    await productsStore.saveCategoryOrder(groups.value.map((g) => g.category))
    showToast('Category order saved.', 'success')
  } catch (err) {
    console.error('[admin-product] failed to save category order:', err)
    showToast('Could not save category order. Please try again.', 'error')
  } finally {
    orderSaving.value = false
  }
}

const onProductReorder = async (group) => {
  orderSaving.value = true
  try {
    await productsStore.saveProductOrder(group.category, group.products.map((p) => p.firestoreId))
    showToast('Product order saved.', 'success')
  } catch (err) {
    console.error('[admin-product] failed to save product order:', err)
    showToast('Could not save product order. Please try again.', 'error')
  } finally {
    orderSaving.value = false
  }
}

const loadProducts = async () => {
  loadingProducts.value = true
  try {
    await Promise.all([productsStore.fetchAllForAdmin(), productsStore.fetchCatalogOrder()])
    productsLoaded.value = true
    rebuildGroups()
  } finally {
    loadingProducts.value = false
  }
}

const deleteProduct = (firestoreId, name) => {
  dialog.value = {
    isOpen: true,
    title: 'Delete product?',
    description: `"${name}" will be permanently deleted. This action cannot be undone.`,
    variant: 'danger',
    isLoading: false,
    actionType: 'delete',
    pendingData: { firestoreId, name },
  }
}

const confirmDelete = async () => {
  const { firestoreId } = dialog.value.pendingData
  dialog.value.isLoading = true
  try {
    await productsStore.deleteProduct(firestoreId)
    closeDialog()
  } finally {
    dialog.value.isLoading = false
  }
}

const closeDialog = () => {
  dialog.value = {
    isOpen: false,
    title: '',
    description: '',
    variant: 'info',
    isLoading: false,
    actionType: null,
    pendingData: null,
  }
}

const seedProducts = async () => {
  seeding.value = true
  try {
    await productsStore.seedProducts(staticProducts)
    rebuildGroups()
  } finally {
    seeding.value = false
  }
}

const loadEnquiries = async () => {
  if (enquiries.value.length) return
  loadingEnquiries.value = true
  try {
    const snapshot = await getDocs(query(collection($db, 'enquiries'), orderBy('submittedAt', 'desc')))
    enquiries.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  } catch (err) {
    console.error('[admin-product] failed to load enquiries:', err)
    showToast('Could not load enquiries. Please try again.', 'error')
  } finally {
    loadingEnquiries.value = false
  }
}

const switchToEnquiries = async () => {
  tab.value = 'enquiries'
  await loadEnquiries()
}


onMounted(loadProducts)

useSeoMeta({
  title: 'Admin Dashboard',
  description: 'Admin product and enquiry dashboard.',
  robots: 'noindex, nofollow',
})
</script>

<style scoped>
.fab-enter-active,
.fab-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fab-enter-from,
.fab-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
}
.drag-ghost {
  opacity: 0.35;
  outline: 2px dashed rgba(19, 54, 74, 0.25);
  outline-offset: 2px;
  border-radius: 1rem;
}
</style>
