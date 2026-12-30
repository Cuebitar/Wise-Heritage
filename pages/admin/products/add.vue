<template>
  <div class="section-pad pb-16">

    <!-- ─── Header ─────────────────────────────────────────────────────── -->
    <AdminAccountHeader
      eyebrow="Product catalog"
      title="Add new product"
      description="Fill in each section below, then save as a draft or publish immediately. Required fields are marked with *."
    />

    <!-- ─── Draft restore banner ────────────────────────────────────────── -->
    <Transition name="fade">
      <div v-if="showDraftBanner" class="shell mt-6">
        <div class="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-sm font-semibold text-amber-800">
            You have an unsaved draft from {{ draftAge }}.
          </p>
          <div class="flex gap-2">
            <button type="button" class="btn-secondary !px-4 !py-2 !text-sm" @click="showDraftBanner = false">Resume</button>
            <button type="button" class="rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-amber-800 transition hover:bg-amber-100" @click="handleDiscardDraft">Discard</button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- ─── Required fields note ────────────────────────────────────────── -->
    <div class="shell mt-4">
      <p class="text-xs text-dental-secondary"><span class="text-red-500">*</span> Required fields</p>
    </div>

    <div ref="stickyHeaderRef" class="sticky top-0 z-20">
      <!-- ─── Sticky section navigator ────────────────────────────────────── -->
      <nav class="mt-4 border-b border-[rgba(19,54,74,0.08)] bg-dental-gray-light/90 py-3 backdrop-blur-md">
        <div class="shell">
          <div class="flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              v-for="sec in sections"
              :key="sec.id"
              type="button"
              class="flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] transition duration-200"
              :class="activeSection === sec.id
                ? 'bg-dental-blue-dark text-white'
                : 'text-dental-secondary/60 hover:bg-[rgba(19,54,74,0.06)] hover:text-dental-secondary'"
              @click="scrollTo(sec.id)"
            >
              {{ sec.num }}. {{ sec.label }}
            </button>
          </div>
        </div>
      </nav>
  
      <!-- ─── Action bar ──────────────────────────────────────────────────── -->
      <div class="border-b border-[rgba(19,54,74,0.07)] bg-white/90 shadow-[0_1px_12px_rgba(19,54,74,0.07)] backdrop-blur-xl">
        <div class="shell flex min-h-[52px] items-center gap-3 py-2">

          <!-- Left: status pill + unsaved indicator -->
          <div class="flex flex-shrink-0 items-center gap-2.5">
            <button
              type="button"
              role="switch"
              :aria-checked="basic.isPublished"
              class="flex h-7 items-center gap-2 rounded-full border px-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 select-none"
              :class="basic.isPublished
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'"
              @click="basic.isPublished = !basic.isPublished; markDirty()"
            >
              <span
                class="h-1.5 w-1.5 flex-shrink-0 rounded-full transition-colors"
                :class="basic.isPublished ? 'bg-emerald-500' : 'bg-amber-400'"
              ></span>
              {{ basic.isPublished ? 'Published' : 'Draft' }}
            </button>
            <Transition name="fade">
              <span v-if="isDirty" class="hidden items-center gap-1.5 text-[11px] text-dental-secondary/60 sm:flex">
                <span class="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
                Unsaved
              </span>
            </Transition>
          </div>

          <!-- Center: product name -->
          <p class="hidden flex-1 truncate text-center text-sm font-semibold text-dental-secondary/60 md:block">
            {{ basic.name || 'New product' }}
          </p>

          <!-- Right: actions -->
          <div class="ml-auto flex flex-shrink-0 items-center gap-1">
            <button
              type="button"
              class="h-8 rounded-xl px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-dental-secondary/60 transition hover:bg-[rgba(19,54,74,0.05)] hover:text-dental-secondary"
              @click="handleCancel"
            >
              Cancel
            </button>
            <button
              type="button"
              class="h-8 rounded-xl border border-[rgba(19,54,74,0.16)] bg-white px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-dental-secondary transition hover:border-[rgba(19,54,74,0.30)] hover:bg-[rgba(19,54,74,0.03)] disabled:opacity-40"
              :disabled="isSubmitting"
              @click="handleSubmit(false)"
            >
              {{ isSubmitting && !basic.isPublished ? 'Saving…' : 'Save draft' }}
            </button>
            <button
              type="button"
              class="flex h-8 items-center gap-1.5 rounded-xl px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:-translate-y-px disabled:opacity-40"
              style="background: linear-gradient(135deg, var(--teal) 0%, #1a6b7a 100%); box-shadow: 0 2px 10px rgba(46,140,139,0.35);"
              :disabled="isSubmitting"
              @click="handleSubmit(true)"
            >
              {{ isSubmitting ? 'Publishing…' : 'Publish' }}
            </button>
          </div>

        </div>
      </div>

    </div>

    <!-- ─── Form sections ────────────────────────────────────────────────── -->
    <div class="shell mt-6 space-y-6" style="max-width: 900px;">

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §1  Basic Information                                               -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s1" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">1 — Basic Information</h2>
        </div>

        <div class="mt-6 space-y-5">

          <!-- Product Name -->
          <div :data-has-error="errors['basic.name'] ? '' : undefined">
            <label for="name" class="field-label">Product Name <span class="text-red-500">*</span></label>
            <input
              id="name"
              v-model="basic.name"
              type="text"
              maxlength="120"
              placeholder="e.g. AIRFLOW® Prophylaxis Master"
              class="input-field"
              :class="errors['basic.name'] ? 'err-border' : ''"
              :aria-describedby="errors['basic.name'] ? 'err-name' : undefined"
              @blur="onNameBlur"
              @input="markDirty"
            />
            <div class="field-footer">
              <FieldError id="err-name" :msg="errors['basic.name']" />
              <span class="char-count">{{ basic.name.length }} / 120</span>
            </div>
          </div>

          <!-- Slug -->
          <div class="hidden" :data-has-error="errors['basic.slug'] ? '' : undefined">
            <label for="slug" class="field-label">
              Slug
              <span class="ml-2 text-xs font-normal text-dental-secondary">(auto-generated from name)</span>
            </label>
            <div class="relative">
              <input
                id="slug"
                v-model="basic.slug"
                type="text"
                readonly
                placeholder="will appear once you type a name"
                class="input-field font-mono text-sm !bg-[rgba(19,54,74,0.04)] text-dental-secondary cursor-default"
                :class="errors['basic.slug'] ? 'err-border' : ''"
                :aria-describedby="errors['basic.slug'] ? 'err-slug' : undefined"
              />
              <span v-if="slugChecking" class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-dental-secondary">Checking…</span>
            </div>
            <div class="field-footer">
              <FieldError id="err-slug" :msg="errors['basic.slug']" />
              <span v-if="!errors['basic.slug']" class="text-xs text-dental-secondary">Lowercase letters, numbers, and hyphens only</span>
            </div>
          </div>

          <!-- Brand -->
          <div :data-has-error="errors['basic.brand'] ? '' : undefined">
            <label for="brand" class="field-label">Brand <span class="text-red-500">*</span></label>
            <input
              id="brand"
              v-model="basic.brand"
              type="text"
              list="brand-list"
              placeholder="e.g. EMS Dental"
              class="input-field"
              :class="errors['basic.brand'] ? 'err-border' : ''"
              :aria-describedby="errors['basic.brand'] ? 'err-brand' : undefined"
              @blur="saveDraft"
              @input="markDirty"
            />
            <datalist id="brand-list">
              <option v-for="b in availableBrands" :key="b" :value="b" />
            </datalist>
            <FieldError id="err-brand" :msg="errors['basic.brand']" class="mt-1" />
          </div>

          <!-- Category + Subcategory -->
          <div class="grid gap-4 sm:grid-cols-2">
            <div :data-has-error="errors['basic.category'] ? '' : undefined">
              <label for="category" class="field-label">Category <span class="text-red-500">*</span></label>
              <select
                id="category"
                :value="basic.category"
                class="input-field"
                :class="errors['basic.category'] ? 'err-border' : ''"
                :aria-describedby="errors['basic.category'] ? 'err-cat' : undefined"
                @change="onCategorySelectChange"
              >
                <option value="" disabled>Select category</option>
                <option v-for="cat in CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
              </select>
              <FieldError id="err-cat" :msg="errors['basic.category']" class="mt-1" />
            </div>

            <div :data-has-error="errors['basic.subcategory'] ? '' : undefined">
              <label for="subcategory" class="field-label">Subcategory <span class="text-red-500">*</span></label>
              <select
                id="subcategory"
                v-model="basic.subcategory"
                class="input-field"
                :class="errors['basic.subcategory'] ? 'err-border' : ''"
                :disabled="!basic.category"
                :aria-describedby="errors['basic.subcategory'] ? 'err-subcat' : undefined"
                @change="markDirty"
              >
                <option value="" disabled>{{ basic.category ? 'Select subcategory' : 'Select category first' }}</option>
                <option v-for="sub in subcategoryOptions" :key="sub" :value="sub">{{ sub }}</option>
              </select>
              <FieldError id="err-subcat" :msg="errors['basic.subcategory']" class="mt-1" />
            </div>
          </div>

          <!-- Short Description -->
          <div :data-has-error="errors['basic.shortDescription'] ? '' : undefined">
            <label for="shortDesc" class="field-label">Short Description <span class="text-red-500">*</span></label>
            <textarea
              id="shortDesc"
              v-model="basic.shortDescription"
              rows="4"
              maxlength="300"
              placeholder="A concise summary shown on product listing and detail pages."
              class="input-field resize-none"
              :class="errors['basic.shortDescription'] ? 'err-border' : ''"
              :aria-describedby="errors['basic.shortDescription'] ? 'err-desc' : undefined"
              @blur="saveDraft"
              @input="markDirty"
            ></textarea>
            <div class="field-footer">
              <FieldError id="err-desc" :msg="errors['basic.shortDescription']" />
              <span class="char-count">{{ basic.shortDescription.length }} / 300</span>
            </div>
          </div>

          <!-- Official EMS Dental page -->
          <div :data-has-error="errors['basic.emsDentalUrl'] ? '' : undefined">
            <label for="emsDentalUrl" class="field-label">
              EMS Dental Product Page
              <span class="ml-2 text-xs font-normal text-dental-secondary">(optional)</span>
            </label>
            <div class="flex gap-2">
              <input
                id="emsDentalUrl"
                v-model="basic.emsDentalUrl"
                type="url"
                inputmode="url"
                placeholder="https://www.ems-dental.com/en/..."
                class="input-field"
                :class="errors['basic.emsDentalUrl'] ? 'err-border' : ''"
                :aria-describedby="errors['basic.emsDentalUrl'] ? 'err-ems-url' : 'hint-ems-url'"
                @blur="saveDraft"
                @input="markDirty"
              />
              <a
                v-if="isValidEmsDentalUrl(basic.emsDentalUrl.trim())"
                :href="basic.emsDentalUrl.trim()"
                target="_blank"
                rel="noopener"
                class="btn-secondary shrink-0 !px-4"
              >Open ↗</a>
            </div>
            <div class="field-footer">
              <FieldError id="err-ems-url" :msg="errors['basic.emsDentalUrl']" />
              <span v-if="!errors['basic.emsDentalUrl']" id="hint-ems-url" class="text-xs text-dental-secondary">Shown on the product page as a link to the official EMS Dental page.</span>
            </div>
          </div>

        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §2  Standout Features                                               -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s2" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">2 — Standout Features</h2>
        </div>

        <div v-if="features.length === 0" class="mt-5 empty-state">
          No features added yet — click <strong>+</strong> to add one.
          <p class="mt-1 text-xs text-amber-600">Recommended: at least 1 feature.</p>
        </div>

        <draggable
          v-model="features"
          tag="ol"
          class="mt-4 space-y-2"
          item-key="id"
          handle=".drag-handle"
          :animation="150"
          :force-fallback="true"
            ghost-class="drag-ghost"
          @change="markDirty"
        >
          <template #item="{ element: feat, index: i }">
            <li class="group flex items-center gap-2">
              <span class="drag-handle" title="Drag to reorder">⠿</span>
              <span class="list-num">{{ i + 1 }}</span>
              <div class="min-w-0 flex-1" :data-has-error="errors['features.' + i] ? '' : undefined">
                <input
                  :id="'feat-' + feat.id"
                  v-model="feat.value"
                  type="text"
                  maxlength="150"
                  placeholder="Describe a key feature…"
                  class="input-field"
                  :class="errors['features.' + i] ? 'err-border' : ''"
                  :aria-label="'Feature ' + (i + 1)"
                  :aria-describedby="errors['features.' + i] ? 'err-feat-' + i : undefined"
                  @input="markDirty"
                  @blur="saveDraft"
                />
                <FieldError :id="'err-feat-' + i" :msg="errors['features.' + i]" class="mt-0.5" />
              </div>
              <div class="flex flex-shrink-0 gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                <button type="button" aria-label="Move up" class="reorder-btn" :disabled="i === 0" @click="moveItem(features, i, -1)">↑</button>
                <button type="button" aria-label="Move down" class="reorder-btn" :disabled="i === features.length - 1" @click="moveItem(features, i, 1)">↓</button>
                <button type="button" aria-label="Remove feature" class="trash-btn" @click="removeFeature(feat.id)">
                  <TrashIcon class="h-4 w-4" />
                </button>
              </div>
            </li>
          </template>
        </draggable>

        <button type="button" class="add-row-btn mt-4" @click="addFeature">
          <PlusIcon class="h-4 w-4" /> Add feature
        </button>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §3  Practitioner Benefits                                           -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s3" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">3 — Practitioner Benefits</h2>
        </div>
        <p class="mt-1 text-xs text-dental-secondary">Why should a practitioner choose this product?</p>

        <div v-if="benefits.length === 0" class="mt-5 empty-state">
          No benefits added yet — click <strong>+</strong> to add one.
          <p class="mt-1 text-xs text-amber-600">Recommended: at least 1 benefit.</p>
        </div>

        <draggable
          v-model="benefits"
          tag="ol"
          class="mt-4 space-y-2"
          item-key="id"
          handle=".drag-handle"
          :animation="150"
          :force-fallback="true"
            ghost-class="drag-ghost"
          @change="markDirty"
        >
          <template #item="{ element: ben, index: i }">
            <li class="group flex items-center gap-2">
              <span class="drag-handle">⠿</span>
              <span class="list-num">{{ i + 1 }}</span>
              <div class="min-w-0 flex-1" :data-has-error="errors['benefits.' + i] ? '' : undefined">
                <input
                  :id="'ben-' + ben.id"
                  v-model="ben.value"
                  type="text"
                  maxlength="200"
                  placeholder="Describe a practitioner benefit…"
                  class="input-field"
                  :class="errors['benefits.' + i] ? 'err-border' : ''"
                  :aria-label="'Benefit ' + (i + 1)"
                  @input="markDirty"
                  @blur="saveDraft"
                />
                <FieldError :id="'err-ben-' + i" :msg="errors['benefits.' + i]" class="mt-0.5" />
              </div>
              <div class="flex flex-shrink-0 gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                <button type="button" aria-label="Move up" class="reorder-btn" :disabled="i === 0" @click="moveItem(benefits, i, -1)">↑</button>
                <button type="button" aria-label="Move down" class="reorder-btn" :disabled="i === benefits.length - 1" @click="moveItem(benefits, i, 1)">↓</button>
                <button type="button" aria-label="Remove benefit" class="trash-btn" @click="removeBenefit(ben.id)">
                  <TrashIcon class="h-4 w-4" />
                </button>
              </div>
            </li>
          </template>
        </draggable>

        <button type="button" class="add-row-btn mt-4" @click="addBenefit">
          <PlusIcon class="h-4 w-4" /> Add benefit
        </button>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §4  Technical Specifications                                        -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s4" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">4 — Technical Specifications</h2>
        </div>

        <div v-if="specs.length === 0" class="mt-5 empty-state">
          No specifications added — select a category to load a template, or add rows manually.
        </div>

        <div v-if="errors['specs']" class="mt-4">
          <FieldError :msg="errors['specs']" />
        </div>

        <table v-if="specs.length" class="mt-5 w-full text-sm">
          <thead>
            <tr class="border-b border-[rgba(19,54,74,0.08)]">
              <th class="w-8 pb-2"></th>
              <th class="pb-2 text-left font-bold uppercase tracking-[0.14em] text-dental-secondary text-xs">Spec Label</th>
              <th class="pb-2 text-left font-bold uppercase tracking-[0.14em] text-dental-secondary text-xs pl-3">Value</th>
              <th class="w-8 pb-2"></th>
            </tr>
          </thead>
          <draggable
            v-model="specs"
            tag="tbody"
            class="divide-y divide-[rgba(19,54,74,0.06)]"
            item-key="id"
            handle=".drag-handle"
            :animation="150"
            :force-fallback="true"
            ghost-class="drag-ghost"
            @change="markDirty"
          >
            <template #item="{ element: spec, index: i }">
              <tr class="group">
                <td class="py-2 pr-2">
                  <span class="drag-handle">⠿</span>
                </td>
                <td class="py-1.5 pr-2">
                  <div :data-has-error="errors['specs.' + i + '.label'] ? '' : undefined">
                    <input
                      v-model="spec.label"
                      type="text"
                      maxlength="60"
                      placeholder="e.g. Frequency"
                      class="input-field !py-2 !text-sm"
                      :class="errors['specs.' + i + '.label'] ? 'err-border' : ''"
                      :aria-label="'Spec ' + (i + 1) + ' label'"
                      @input="markDirty"
                    />
                    <FieldError :msg="errors['specs.' + i + '.label']" class="mt-0.5" />
                  </div>
                </td>
                <td class="py-1.5 pl-3">
                  <div :data-has-error="errors['specs.' + i + '.value'] ? '' : undefined">
                    <input
                      v-model="spec.value"
                      type="text"
                      maxlength="120"
                      placeholder="—"
                      class="input-field !py-2 !text-sm"
                      :class="[
                        errors['specs.' + i + '.value'] ? 'err-border' : '',
                        spec.value === '—' ? 'text-dental-secondary/60' : '',
                      ]"
                      :aria-label="'Spec ' + (i + 1) + ' value'"
                      @input="markDirty"
                      @focus="clearSpecPlaceholder(spec)"
                    />
                    <FieldError :msg="errors['specs.' + i + '.value']" class="mt-0.5" />
                  </div>
                </td>
                <td class="py-2 pl-2">
                  <button type="button" aria-label="Remove row" class="trash-btn opacity-0 group-hover:opacity-100" @click="removeSpec(spec.id)">
                    <TrashIcon class="h-4 w-4" />
                  </button>
                </td>
              </tr>
            </template>
          </draggable>
        </table>

        <button type="button" class="add-row-btn mt-4" @click="addSpec">
          <PlusIcon class="h-4 w-4" /> Add specification row
        </button>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §5  Images & Videos                                                 -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s5" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">5 — Images & Videos</h2>
        </div>

        <!-- Media tabs -->
        <div class="mt-4 flex gap-2 border-b border-[rgba(19,54,74,0.08)] pb-4">
          <button
            type="button"
            class="rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] transition"
            :class="mediaTab === 'images' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
            @click="mediaTab = 'images'"
          >
            Images ({{ images.length }})
          </button>
          <button
            type="button"
            class="rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] transition"
            :class="mediaTab === 'videos' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
            @click="mediaTab = 'videos'"
          >
            Videos ({{ videos.length }})
          </button>
        </div>

        <!-- ── Images tab ─────────────────────────────────────────────────── -->
        <div v-show="mediaTab === 'images'" class="mt-5">

          <FieldError v-if="errors['images']" :msg="errors['images']" class="mb-3" />

          <!-- Drop zone -->
          <button
            v-if="images.length < 10"
            type="button"
            class="block w-full rounded-2xl border-2 border-dashed transition-colors duration-200 cursor-pointer"
            :class="imgDragOver ? 'border-dental-blue bg-dental-blue/5' : 'border-[rgba(19,54,74,0.18)] hover:border-[rgba(19,54,74,0.32)]'"
            @dragover.prevent="imgDragOver = true"
            @dragleave="imgDragOver = false"
            @drop.prevent="handleImageDrop"
            @click="imageInputRef?.click()"
          >
            <span class="flex flex-col items-center gap-2 py-8 text-dental-secondary">
              <PhotoIcon class="h-8 w-8 opacity-50" />
              <span class="block text-sm font-semibold">Drop images here or click to browse</span>
              <span class="block text-xs opacity-70">JPG, PNG, WebP · max 5 MB each · up to 10 images</span>
            </span>
          </button>
          <input
            ref="imageInputRef"
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            class="sr-only"
            aria-label="Upload product images"
            @change="handleImageSelect"
          />

          <!-- Upload errors (wrong type / over size) -->
          <ul v-if="imageErrors.length" class="mt-3 space-y-1">
            <li v-for="(err, i) in imageErrors" :key="i" class="flex items-start gap-1.5 text-xs text-red-600">
              <ExclamationCircleIcon class="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />{{ err }}
            </li>
          </ul>

          <!-- Thumbnail grid -->
          <div v-if="images.length" class="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            <div
              v-for="(img, i) in images"
              :key="img.id"
              class="group relative rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white overflow-hidden"
            >
              <!-- Upload progress overlay -->
              <div v-if="img.status === 'uploading'" class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/90 p-3">
                <div class="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                  <div class="h-full rounded-full bg-dental-blue transition-all duration-300" :style="{ width: img.progress + '%' }"></div>
                </div>
                <p class="text-xs text-dental-secondary">{{ img.progress }}%</p>
              </div>
              <!-- Primary badge -->
              <span v-if="img.isPrimary" class="absolute right-2 top-2 z-10 rounded-full bg-dental-blue px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">Primary</span>
              <!-- Thumbnail -->
              <img :src="img.previewUrl || img.url" :alt="img.alt || 'Product image'" class="h-28 w-full object-cover" />
              <!-- Controls -->
              <div class="space-y-2 p-2">
                <div :data-has-error="errors['images.' + i + '.alt'] ? '' : undefined">
                  <input
                    v-model="img.alt"
                    type="text"
                    maxlength="150"
                    placeholder="Alt text *"
                    class="input-field !rounded-xl !py-1.5 !text-xs"
                    :class="errors['images.' + i + '.alt'] ? 'err-border' : ''"
                    :aria-label="'Alt text for image ' + (i + 1)"
                    @input="markDirty"
                  />
                  <FieldError :id="'err-img-alt-' + i" :msg="errors['images.' + i + '.alt']" class="mt-0.5" />
                </div>
                <div class="flex gap-1">
                  <button type="button" aria-label="Move left" class="reorder-btn" :disabled="i === 0" @click="moveItem(images, i, -1)">←</button>
                  <button type="button" aria-label="Move right" class="reorder-btn" :disabled="i === images.length - 1" @click="moveItem(images, i, 1)">→</button>
                  <button
                    type="button"
                    class="flex-1 rounded-xl py-1 text-xs font-bold uppercase tracking-[0.12em] transition"
                    :class="img.isPrimary ? 'bg-dental-blue text-white' : 'border border-[rgba(19,54,74,0.14)] text-dental-secondary hover:border-dental-blue hover:text-dental-blue'"
                    @click="setPrimaryImage(img.id)"
                  >
                    {{ img.isPrimary ? '★' : 'Primary' }}
                  </button>
                  <button type="button" aria-label="Remove image" class="trash-btn" @click="removeImage(img.id)">
                    <TrashIcon class="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="images.length === 0" class="mt-3 text-center text-xs text-dental-secondary">
            No images added yet.
          </div>
        </div>

        <!-- ── Videos tab ─────────────────────────────────────────────────── -->
        <div v-show="mediaTab === 'videos'" class="mt-5">

          <div v-if="videos.length === 0" class="empty-state">
            No videos added yet — click <strong>+</strong> to add one (max 2).
          </div>

          <draggable
            v-model="videos"
            tag="ol"
            class="space-y-4"
            item-key="id"
            handle=".drag-handle"
            :animation="150"
            :force-fallback="true"
            ghost-class="drag-ghost"
            @change="markDirty"
          >
          <template #item="{ element: vid, index: i }">
            <li class="group rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white/60 p-4">
              <div class="flex items-center justify-between">
                <span class="drag-handle mr-2">⠿</span>
                <span class="text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary">Video {{ i + 1 }}</span>
                <button type="button" aria-label="Remove video" class="trash-btn ml-auto" @click="removeVideo(vid.id)">
                  <TrashIcon class="h-4 w-4" />
                </button>
              </div>

              <!-- Label -->
              <div class="mt-3" :data-has-error="errors['videos.' + i + '.label'] ? '' : undefined">
                <label :for="'vid-label-' + vid.id" class="field-label">Label <span class="text-red-500">*</span></label>
                <input
                  :id="'vid-label-' + vid.id"
                  v-model="vid.label"
                  type="text"
                  maxlength="80"
                  placeholder="e.g. Product Overview"
                  class="input-field"
                  :class="errors['videos.' + i + '.label'] ? 'err-border' : ''"
                  @input="markDirty"
                />
                <div class="field-footer">
                  <FieldError :msg="errors['videos.' + i + '.label']" />
                  <span class="char-count">{{ vid.label.length }} / 80</span>
                </div>
              </div>

              <!-- Mode toggle -->
              <div class="mt-3 flex gap-2">
                <button
                  type="button"
                  class="rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition"
                  :class="vid.mode === 'embed' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] text-dental-secondary'"
                  @click="vid.mode = 'embed'"
                >
                  Embed URL
                </button>
                <button
                  type="button"
                  class="rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition"
                  :class="vid.mode === 'file' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] text-dental-secondary'"
                  @click="vid.mode = 'file'"
                >
                  File Upload
                </button>
              </div>

              <!-- Embed URL input -->
              <div v-if="vid.mode === 'embed'" class="mt-3" :data-has-error="errors['videos.' + i + '.url'] ? '' : undefined">
                <input
                  :id="'vid-url-' + vid.id"
                  v-model="vid.embedUrl"
                  :aria-label="'Embed URL for video ' + (i + 1)"
                  type="url"
                  placeholder="https://youtube.com/watch?v=… or https://vimeo.com/…"
                  class="input-field"
                  :class="errors['videos.' + i + '.url'] ? 'err-border' : ''"
                  @blur="markDirty"
                />
                <FieldError :msg="errors['videos.' + i + '.url']" class="mt-1" />
                <!-- YouTube thumbnail preview -->
                <img
                  v-if="vid.embedUrl && getVideoThumbnail(vid.embedUrl)"
                  :src="getVideoThumbnail(vid.embedUrl)"
                  alt="Video thumbnail preview"
                  class="mt-2 h-24 w-40 rounded-xl object-cover"
                />
              </div>

              <!-- File upload -->
              <div v-else class="mt-3">
                <button
                  v-if="!vid.file && !vid.url"
                  type="button"
                  class="block w-full cursor-pointer rounded-2xl border-2 border-dashed border-[rgba(19,54,74,0.18)] p-4 text-center hover:border-[rgba(19,54,74,0.32)]"
                  @click="openVideoFilePicker(vid)"
                >
                  <FilmIcon class="mx-auto h-6 w-6 text-dental-secondary/50" />
                  <span class="block mt-1 text-xs text-dental-secondary">MP4, MOV, WebM · max 200 MB</span>
                </button>
                <div v-else class="flex items-center gap-3 rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white/50 px-3 py-2">
                  <FilmIcon class="h-5 w-5 text-dental-secondary/60 flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <p class="truncate text-xs font-semibold">{{ vid.file?.name || vid.url }}</p>
                    <div v-if="vid.status === 'uploading'" class="mt-1 h-1 overflow-hidden rounded-full bg-gray-100">
                      <div class="h-full rounded-full bg-dental-blue transition-all" :style="{ width: vid.progress + '%' }"></div>
                    </div>
                  </div>
                  <button type="button" class="trash-btn" @click="vid.file = null; vid.url = ''; markDirty()">
                    <TrashIcon class="h-4 w-4" />
                  </button>
                </div>
                <FieldError :msg="errors['videos.' + i + '.file']" class="mt-1" />
              </div>
            </li>
          </template>
          </draggable>

          <button v-if="videos.length < 2" type="button" class="add-row-btn mt-4" @click="addVideo">
            <PlusIcon class="h-4 w-4" /> Add video
          </button>
        </div>

        <!-- Hidden video file input -->
        <input
          ref="videoInputRef"
          type="file"
          accept="video/mp4,video/quicktime,video/webm"
          class="sr-only"
          aria-label="Upload product video"
          @change="handleVideoFileSelect"
        />
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §6  Documents                                                       -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s6" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">6 — Documents</h2>
        </div>

        <!-- Drop zone -->
        <button
          v-if="documents.length < 10"
          type="button"
          class="block w-full mt-5 rounded-2xl border-2 border-dashed transition-colors duration-200 cursor-pointer"
          :class="docDragOver ? 'border-dental-blue bg-dental-blue/5' : 'border-[rgba(19,54,74,0.18)] hover:border-[rgba(19,54,74,0.32)]'"
          @dragover.prevent="docDragOver = true"
          @dragleave="docDragOver = false"
          @drop.prevent="handleDocDrop"
          @click="docInputRef?.click()"
        >
          <span class="flex flex-col items-center gap-2 py-6 text-dental-secondary">
            <DocumentIcon class="h-7 w-7 opacity-50" />
            <span class="block text-sm font-semibold">Drop PDFs here or click to browse</span>
            <span class="block text-xs opacity-70">PDF only · max 25 MB each · up to 10 documents</span>
          </span>
        </button>
        <input
          ref="docInputRef"
          type="file"
          multiple
          accept="application/pdf"
          class="sr-only"
          aria-label="Upload product documents"
          @change="handleDocSelect"
        />

        <!-- Document errors -->
        <ul v-if="docErrors.length" class="mt-3 space-y-1">
          <li v-for="(err, i) in docErrors" :key="i" class="flex items-start gap-1.5 text-xs text-red-600">
            <ExclamationCircleIcon class="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />{{ err }}
          </li>
        </ul>

        <div v-if="documents.length === 0" class="mt-4 empty-state">
          No documents added yet.
        </div>

        <ul class="mt-4 space-y-3">
          <li
            v-for="(doc, i) in documents"
            :key="doc.id"
            class="group rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white/60 p-4"
          >
            <!-- File info row -->
            <div class="flex items-center gap-3">
              <DocumentIcon class="h-5 w-5 flex-shrink-0 text-dental-secondary/60" />
              <div class="flex-1 min-w-0">
                <p class="truncate text-sm font-semibold text-dental-blue-dark">{{ doc.fileName }}</p>
                <p class="text-xs text-dental-secondary">{{ formatSize(doc.fileSize) }}</p>
              </div>
              <!-- Progress bar -->
              <div v-if="doc.status === 'uploading'" class="w-24">
                <div class="h-1 overflow-hidden rounded-full bg-gray-100">
                  <div class="h-full rounded-full bg-dental-blue transition-all" :style="{ width: doc.progress + '%' }"></div>
                </div>
                <p class="mt-0.5 text-right text-xs text-dental-secondary">{{ doc.progress }}%</p>
              </div>
              <button type="button" aria-label="Remove document" class="trash-btn opacity-0 group-hover:opacity-100" @click="removeDocument(doc.id)">
                <TrashIcon class="h-4 w-4" />
              </button>
            </div>

            <!-- Label + Type -->
            <div class="mt-3 grid gap-3 sm:grid-cols-2">
              <div :data-has-error="errors['docs.' + i + '.label'] ? '' : undefined">
                <label :for="'doc-label-' + doc.id" class="field-label">Label <span class="text-red-500">*</span></label>
                <input
                  :id="'doc-label-' + doc.id"
                  v-model="doc.label"
                  type="text"
                  maxlength="100"
                  placeholder="e.g. Product Brochure"
                  class="input-field"
                  :class="errors['docs.' + i + '.label'] ? 'err-border' : ''"
                  @input="markDirty"
                />
                <FieldError :msg="errors['docs.' + i + '.label']" class="mt-1" />
              </div>
              <div :data-has-error="errors['docs.' + i + '.type'] ? '' : undefined">
                <label :for="'doc-type-' + doc.id" class="field-label">Type <span class="text-red-500">*</span></label>
                <select
                  :id="'doc-type-' + doc.id"
                  v-model="doc.docType"
                  class="input-field"
                  :class="errors['docs.' + i + '.type'] ? 'err-border' : ''"
                  @change="markDirty"
                >
                  <option value="" disabled>Select type</option>
                  <option value="Brochure">Brochure</option>
                  <option value="Manual">Manual</option>
                  <option value="Spec Sheet">Spec Sheet</option>
                  <option value="Other">Other</option>
                </select>
                <FieldError :msg="errors['docs.' + i + '.type']" class="mt-1" />
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §7  FAQs                                                            -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s7" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">7 — FAQs</h2>
        </div>

        <div v-if="faqs.length === 0" class="mt-5 empty-state">
          No FAQs added — select a category to load a template, or add questions manually.
          <p class="mt-1 text-xs text-amber-600">Recommended: at least 1 FAQ.</p>
        </div>

        <draggable
          v-model="faqs"
          tag="ol"
          class="mt-4 space-y-4"
          item-key="id"
          handle=".drag-handle"
          :animation="150"
          :force-fallback="true"
            ghost-class="drag-ghost"
          @change="markDirty"
        >
          <template #item="{ element: faq, index: i }">
          <li class="group rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white/60 p-4">
            <div class="flex items-center justify-between mb-3">
              <span class="drag-handle">⠿</span>
              <span class="text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary">FAQ {{ i + 1 }}</span>
              <div class="ml-auto flex gap-1">
                <button type="button" aria-label="Move up" class="reorder-btn" :disabled="i === 0" @click="moveItem(faqs, i, -1)">↑</button>
                <button type="button" aria-label="Move down" class="reorder-btn" :disabled="i === faqs.length - 1" @click="moveItem(faqs, i, 1)">↓</button>
                <button type="button" aria-label="Remove FAQ" class="trash-btn" @click="removeFaq(faq.id)">
                  <TrashIcon class="h-4 w-4" />
                </button>
              </div>
            </div>

            <div class="space-y-3">
              <div :data-has-error="errors['faqs.' + i + '.question'] ? '' : undefined">
                <label :for="'faq-q-' + faq.id" class="field-label">Question <span class="text-red-500">*</span></label>
                <input
                  :id="'faq-q-' + faq.id"
                  v-model="faq.question"
                  type="text"
                  maxlength="200"
                  placeholder="e.g. What is the working frequency?"
                  class="input-field"
                  :class="errors['faqs.' + i + '.question'] ? 'err-border' : ''"
                  @input="markDirty"
                />
                <div class="field-footer">
                  <FieldError :msg="errors['faqs.' + i + '.question']" />
                  <span class="char-count">{{ faq.question.length }} / 200</span>
                </div>
              </div>

              <div :data-has-error="errors['faqs.' + i + '.answer'] ? '' : undefined">
                <label :for="'faq-a-' + faq.id" class="field-label">Answer <span class="text-red-500">*</span></label>
                <textarea
                  :id="'faq-a-' + faq.id"
                  v-model="faq.answer"
                  rows="3"
                  maxlength="1000"
                  placeholder="Provide a clear, concise answer…"
                  class="input-field resize-none"
                  :class="errors['faqs.' + i + '.answer'] ? 'err-border' : ''"
                  @input="markDirty"
                ></textarea>
                <div class="field-footer">
                  <FieldError :msg="errors['faqs.' + i + '.answer']" />
                  <span class="char-count">{{ faq.answer.length }} / 1000</span>
                </div>
              </div>
            </div>
          </li>
          </template>
        </draggable>

        <button type="button" class="add-row-btn mt-4" @click="addFaq">
          <PlusIcon class="h-4 w-4" /> Add FAQ
        </button>
      </div>

      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <!-- §8  Related Blogs (optional)                                        -->
      <!-- ═══════════════════════════════════════════════════════════════════ -->
      <div id="s8" class="surface-panel p-6">
        <div class="section-header">
          <span class="section-accent"></span>
          <h2 class="section-title">8 — Related Blogs <span class="ml-2 text-sm font-normal text-dental-secondary">(optional)</span></h2>
        </div>

        <div class="mt-5">
          <!-- Selected blog chips -->
          <div v-if="relatedBlogs.length" class="mb-3 flex flex-wrap gap-2">
            <span
              v-for="blog in relatedBlogs"
              :key="blog.id"
              class="flex items-center gap-1.5 rounded-full border border-dental-blue/30 bg-dental-blue/8 px-3 py-1 text-xs font-semibold text-dental-blue-dark"
            >
              {{ blog.title }}
              <button type="button" class="ml-1 hover:text-red-600" :aria-label="'Remove ' + blog.title" @click="removeBlog(blog.id)">
                <XMarkIcon class="h-3.5 w-3.5" />
              </button>
            </span>
          </div>

          <!-- Search input -->
          <div class="relative">
            <input
              id="blog-search"
              v-model="blogSearch"
              aria-label="Search related blogs"
              type="text"
              placeholder="Search blog titles (min 2 characters)…"
              class="input-field"
            />
            <!-- Results dropdown -->
            <div v-if="blogResults.length" class="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-2xl border border-[rgba(19,54,74,0.12)] bg-white shadow-card">
              <button
                v-for="blog in blogResults"
                :key="blog.id"
                type="button"
                class="flex w-full items-center gap-2 px-4 py-3 text-left text-sm hover:bg-dental-blue/5"
                @click="addBlog(blog)"
              >
                {{ blog.title }}
              </button>
            </div>
          </div>
          <div v-if="relatedBlogs.length === 0 && blogSearch.length < 2" class="mt-3 empty-state">
            No related blogs linked yet — search to add one.
          </div>
        </div>
      </div>

    </div><!-- /form sections -->

    <!-- ─── Category template modal ──────────────────────────────────────── -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showTemplateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" tabindex="-1" aria-label="Close dialog" class="absolute inset-0 cursor-default bg-dental-blue-dark/50 backdrop-blur-sm" @click="cancelCategoryChange"></button>
          <div class="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-card-hover">
            <h3 class="font-heading text-2xl text-dental-blue-dark">Change Template?</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">
              Switching to <strong class="text-dental-blue-dark">{{ pendingCategory }}</strong> will replace your current
              specifications <strong>and</strong> FAQs with the {{ pendingCategory }} templates.
              Any changes you've made will be lost.
            </p>
            <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" class="btn-secondary" @click="cancelCategoryChange">Keep Current</button>
              <button
                type="button"
                class="rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5"
                style="background: linear-gradient(135deg,#e05252,#c13b3b)"
                @click="confirmCategoryChange"
              >
                Switch &amp; Apply Template
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ─── Cancel / discard confirm modal ───────────────────────────────── -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showCancelModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" tabindex="-1" aria-label="Close dialog" class="absolute inset-0 cursor-default bg-dental-blue-dark/50 backdrop-blur-sm" @click="showCancelModal = false"></button>
          <div class="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-card-hover">
            <h3 class="font-heading text-2xl text-dental-blue-dark">Unsaved changes</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">
              You have unsaved changes. Save as a draft to keep your work, or leave now and your changes will be lost.
            </p>
            <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button type="button" class="btn-secondary" @click="showCancelModal = false">Cancel</button>
              <button type="button" class="btn-primary" @click="confirmLeave">Confirm</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <AppToast :show="toast.show" :type="toast.type" :message="toast.message" />

  </div>
</template>

<script setup>
import { computed, defineComponent, h, nextTick, onMounted, onUnmounted, reactive, ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import draggable from 'vuedraggable'
import { useBlogsStore } from '~/stores/blogs'
import {
  DocumentIcon,
  ExclamationCircleIcon,
  FilmIcon,
  PhotoIcon,
  PlusIcon,
  TrashIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import {
  CATEGORIES,
  getVideoThumbnail,
  isValidEmsDentalUrl,
  useProductForm,
} from '~/composables/useProductForm'

definePageMeta({ middleware: ['auth', 'password-update'] })

useSeoMeta({ title: 'Add Product', robots: 'noindex, nofollow' })

const { $db } = useNuxtApp()

// ─── Form composable ─────────────────────────────────────────────────────────

const {
  basic, features, benefits, specs, images, videos, documents, faqs, relatedBlogs,
  errors, isSubmitting, isDirty, slugChecking,
  showTemplateModal, pendingCategory, availableBrands,
  subcategoryOptions,
  onNameBlur, handleCategoryChange, confirmCategoryChange, cancelCategoryChange,
  addFeature, removeFeature, addBenefit, removeBenefit,
  addSpec, removeSpec, addFaq, removeFaq,
  loadBrands, saveDraft, restoreDraft, discardDraft, markDirty, submit,
} = useProductForm()

const blogsStore = useBlogsStore()

// ─── Section nav ──────────────────────────────────────────────────────────────

const sections = [
  { id: 's1', num: 1, label: 'Basic Info' },
  { id: 's2', num: 2, label: 'Features' },
  { id: 's3', num: 3, label: 'Benefits' },
  { id: 's4', num: 4, label: 'Specs' },
  { id: 's5', num: 5, label: 'Media' },
  { id: 's6', num: 6, label: 'Documents' },
  { id: 's7', num: 7, label: 'FAQs' },
  { id: 's8', num: 8, label: 'Blogs' },
]

const activeSection = ref('s1')

const stickyHeaderRef = ref(null)

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const offset = (stickyHeaderRef.value?.offsetHeight ?? 0) + 16
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

const updateActiveSection = () => {
  const offset = (stickyHeaderRef.value?.offsetHeight ?? 0) + 16
  for (const sec of [...sections].reverse()) {
    const el = document.getElementById(sec.id)
    if (el && el.getBoundingClientRect().top <= offset) {
      activeSection.value = sec.id
      return
    }
  }
  activeSection.value = 's1'
}

// ─── Refs ─────────────────────────────────────────────────────────────────────

const imageInputRef = ref(null)
const docInputRef = ref(null)
const videoInputRef = ref(null)
let pendingVideoItem = null

// ─── UI state ─────────────────────────────────────────────────────────────────

const mediaTab = ref('images')
const imgDragOver = ref(false)
const docDragOver = ref(false)
const imageErrors = ref([])
const docErrors = ref([])
const showDraftBanner = ref(false)
const showCancelModal = ref(false)
const allowLeave = ref(false)
const pendingRoute = ref(null)

const confirmLeave = () => {
  allowLeave.value = true
  showCancelModal.value = false
  navigateTo(pendingRoute.value?.fullPath ?? '/admin-product')
}

const handleBeforeUnload = (e) => {
  if (isDirty.value) { e.preventDefault(); e.returnValue = '' }
}

onBeforeRouteLeave((to, _from, next) => {
  if (!allowLeave.value && isDirty.value) {
    pendingRoute.value = to
    showCancelModal.value = true
    next(false)
    return
  }
  next()
})
let draftSavedAt = null

const draftAge = computed(() => {
  if (!draftSavedAt) return 'earlier'
  const mins = Math.round((Date.now() - draftSavedAt) / 60000)
  if (mins < 1) return 'just now'
  if (mins === 1) return '1 minute ago'
  if (mins < 60) return `${mins} minutes ago`
  return 'earlier'
})

const toast = reactive({ show: false, type: 'success', message: '' })
let toastTimer = null

const showToast = (message, type = 'success') => {
  clearTimeout(toastTimer)
  Object.assign(toast, { show: true, type, message })
  toastTimer = setTimeout(() => { toast.show = false }, 4000)
}

// ─── Keyboard reorder fallback (accessible alternative to drag) ───────────────
const moveItem = (arr, i, dir) => {
  const target = i + dir
  if (target < 0 || target >= arr.length) return
  const [item] = arr.splice(i, 1)
  arr.splice(target, 0, item)
  markDirty()
}

// ─── Category change (intercept to show template modal) ───────────────────────

const onCategorySelectChange = (e) => {
  const newCat = e.target.value
  const intercepted = handleCategoryChange(newCat)
  // If intercepted, revert the DOM select back; confirmCategoryChange will apply the new value
  if (intercepted) {
    nextTick(() => { e.target.value = basic.category })
  }
}

// Clears the "—" placeholder when admin focuses a spec value field
const clearSpecPlaceholder = (spec) => {
  if (spec.value === '—') spec.value = ''
}

// ─── Image handlers ───────────────────────────────────────────────────────────

const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`

const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

const processImageFiles = (files) => {
  imageErrors.value = []
  for (const file of files) {
    if (images.value.length >= 10) { imageErrors.value.push('Maximum 10 images allowed'); break }
    if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
      imageErrors.value.push(`"${file.name}" — not accepted (JPG, PNG, or WebP only)`)
      continue
    }
    if (file.size > 5 * 1024 * 1024) {
      imageErrors.value.push(`"${file.name}" — exceeds 5 MB limit (${formatSize(file.size)})`)
      continue
    }
    images.value.push({
      id: `img-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
      url: null,
      alt: '',
      isPrimary: images.value.length === 0,
      progress: 0,
      status: 'pending',
      error: null,
    })
  }
  markDirty()
}

const handleImageDrop = (e) => {
  imgDragOver.value = false
  processImageFiles([...e.dataTransfer.files])
}

const handleImageSelect = (e) => {
  processImageFiles([...e.target.files])
  e.target.value = ''
}

const setPrimaryImage = (id) => {
  images.value.forEach(img => { img.isPrimary = img.id === id })
  markDirty()
}

const removeImage = (id) => {
  const img = images.value.find(i => i.id === id)
  if (!confirm('Remove this image?')) return
  if (img?.previewUrl && img.file) URL.revokeObjectURL(img.previewUrl)
  images.value = images.value.filter(i => i.id !== id)
  // Ensure a primary is always set if images remain
  if (images.value.length && !images.value.some(i => i.isPrimary)) {
    images.value[0].isPrimary = true
  }
  markDirty()
}

// ─── Video handlers ───────────────────────────────────────────────────────────

const addVideo = () => {
  if (videos.value.length >= 2) return
  videos.value.push({
    id: `vid-${Date.now()}`,
    mode: 'embed',
    label: '',
    embedUrl: '',
    file: null,
    url: '',
    progress: 0,
    status: 'pending',
    error: null,
  })
  markDirty()
}

const removeVideo = (id) => {
  if (!confirm('Remove this video?')) return
  videos.value = videos.value.filter(v => v.id !== id)
  markDirty()
}

const openVideoFilePicker = (vidItem) => {
  pendingVideoItem = vidItem
  videoInputRef.value?.click()
}

const handleVideoFileSelect = (e) => {
  const file = e.target.files[0]
  if (!file || !pendingVideoItem) return
  if (file.size > 200 * 1024 * 1024) {
    showToast(`"${file.name}" exceeds 200 MB limit`, 'error')
    return
  }
  pendingVideoItem.file = file
  pendingVideoItem = null
  e.target.value = ''
  markDirty()
}

// ─── Document handlers ────────────────────────────────────────────────────────

const processDocFiles = (files) => {
  docErrors.value = []
  for (const file of files) {
    if (documents.value.length >= 10) { docErrors.value.push('Maximum 10 documents allowed'); break }
    if (file.type !== 'application/pdf') {
      docErrors.value.push(`"${file.name}" — PDF files only`)
      continue
    }
    if (file.size > 25 * 1024 * 1024) {
      docErrors.value.push(`"${file.name}" — exceeds 25 MB limit (${formatSize(file.size)})`)
      continue
    }
    documents.value.push({
      id: `doc-${Date.now()}-${Math.random()}`,
      file,
      url: null,
      label: '',
      docType: '',
      fileName: file.name,
      fileSize: file.size,
      progress: 0,
      status: 'pending',
      error: null,
    })
  }
  markDirty()
}

const handleDocDrop = (e) => {
  docDragOver.value = false
  processDocFiles([...e.dataTransfer.files])
}

const handleDocSelect = (e) => {
  processDocFiles([...e.target.files])
  e.target.value = ''
}

const removeDocument = (id) => {
  if (!confirm('Remove this document?')) return
  documents.value = documents.value.filter(d => d.id !== id)
  markDirty()
}

// ─── Blog search ──────────────────────────────────────────────────────────────

const blogSearch = ref('')
const allBlogs = ref([])
const blogResults = computed(() => {
  if (blogSearch.value.length < 2) return []
  const q = blogSearch.value.toLowerCase()
  return allBlogs.value
    .filter(b => b.title.toLowerCase().includes(q) && !relatedBlogs.value.some(rb => rb.id === b.id))
    .slice(0, 5)
})

const addBlog = (blog) => {
  relatedBlogs.value.push(blog)
  blogSearch.value = ''
  markDirty()
}

const removeBlog = (id) => {
  relatedBlogs.value = relatedBlogs.value.filter(b => b.id !== id)
  markDirty()
}

// ─── Submit + cancel ──────────────────────────────────────────────────────────

const handleSubmit = async (publishNow) => {
  try {
    const result = await submit(publishNow)
    if (!result) {
      // Validation failed — scroll to first error
      await nextTick()
      const el = document.querySelector('[data-has-error]')
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      showToast('Please fill the required field below before saving', 'warn')
      return
    }
    showToast(publishNow ? 'Product published!' : 'Draft saved!')
    await navigateTo(`/admin/products/${result.docId}/preview`)
  } catch (err) {
    showToast(`Save failed: ${err.message}`, 'error')
  }
}

const handleCancel = () => {
  if (isDirty.value) { showCancelModal.value = true; return }
  navigateTo('/admin-product')
}

const handleDiscardDraft = () => {
  discardDraft()
  showDraftBanner.value = false
}

// ─── Auto-save ────────────────────────────────────────────────────────────────

let autoSaveTimer = null

// ─── Lifecycle ────────────────────────────────────────────────────────────────

// Escape closes whichever modal is open, same as clicking its backdrop
const handleModalEscape = (e) => {
  if (e.key !== 'Escape') return
  if (showCancelModal.value) showCancelModal.value = false
  else if (showTemplateModal.value) cancelCategoryChange()
}

onMounted(() => window.addEventListener('keydown', handleModalEscape))

onMounted(async () => {
  const raw = localStorage.getItem('product-add-draft')
  if (raw) {
    try { draftSavedAt = JSON.parse(raw).savedAt } catch (_) {}
  }
  const hasDraft = restoreDraft()
  if (hasDraft) showDraftBanner.value = true

  await loadBrands()

  // Blogs are static content (data/blog.ts), not a Firestore collection
  blogsStore.fetchList()
  allBlogs.value = blogsStore.published
    .map(b => ({ id: b.id, title: b.title }))
    .sort((a, b) => a.title.localeCompare(b.title))

  autoSaveTimer = setInterval(saveDraft, 30000)
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('beforeunload', handleBeforeUnload)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleModalEscape)
  clearInterval(autoSaveTimer)
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('beforeunload', handleBeforeUnload)
  clearTimeout(toastTimer)
  // Revoke any object URLs created for image previews
  images.value.forEach(img => { if (img.previewUrl && img.file) URL.revokeObjectURL(img.previewUrl) })
})

// ─── Inline FieldError component ─────────────────────────────────────────────
// Registered locally so <FieldError> resolves in the template.
const FieldError = defineComponent({
  props: { msg: String, id: String },
  setup(props) {
    return () => props.msg
      ? h('p', {
          id: props.id,
          class: 'flex items-center gap-1 text-sm text-red-600',
          'data-error': '',
        }, [
          h(ExclamationCircleIcon, { class: 'h-4 w-4 flex-shrink-0' }),
          props.msg,
        ])
      : null
  },
})
</script>

<style scoped>
/* ── Reusable micro-patterns ─────────────────────────────────────────────── */
.section-header {
  @apply flex items-center gap-3;
}
.section-accent {
  @apply block h-5 w-1 flex-shrink-0 rounded-full bg-dental-blue;
}
.section-title {
  @apply text-base font-bold uppercase tracking-[0.14em] text-dental-blue-dark;
}
.field-label {
  @apply mb-1.5 block text-sm font-semibold text-dental-blue-dark;
}
.field-footer {
  @apply mt-1 flex items-start justify-between gap-2 ml-4;
}
.char-count {
  @apply ml-auto flex-shrink-0 text-xs mr-2 text-dental-secondary;
}
.err-border {
  border-color: rgb(248 113 113) !important;
  box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1) !important;
}
.empty-state {
  @apply rounded-2xl border border-dashed border-[rgba(19,54,74,0.14)] bg-white/40 p-6 text-center text-sm text-dental-secondary;
}
.drag-handle {
  @apply cursor-grab select-none text-lg text-dental-secondary/40 transition group-hover:text-dental-secondary;
}
.reorder-btn {
  @apply rounded-lg border border-[rgba(19,54,74,0.12)] px-1.5 py-0.5 text-xs text-dental-secondary transition hover:border-[rgba(19,54,74,0.28)] disabled:opacity-30;
}
.trash-btn {
  @apply flex h-8 w-8 items-center justify-center rounded-xl text-dental-secondary/60 transition hover:bg-red-50 hover:text-red-500;
}
.add-row-btn {
  @apply inline-flex items-center gap-2 rounded-full border border-[rgba(19,54,74,0.14)] px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-dental-blue transition hover:border-dental-blue hover:bg-dental-blue/5;
}

/* ── Drag ghost (vuedraggable) ───────────────────────────────────────────── */
.list-num {
  @apply flex-shrink-0 w-5 text-center text-xs font-bold tabular-nums text-dental-secondary/50 select-none;
}

.drag-ghost {
  opacity: 0.35;
  outline: 2px dashed rgba(19, 54, 74, 0.25);
  outline-offset: 2px;
  border-radius: 1rem;
}

/* ── Transitions ─────────────────────────────────────────────────────────── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-active .relative, .modal-leave-active .relative { transition: transform 0.2s ease, opacity 0.2s ease; }
.modal-enter-from { opacity: 0; }
.modal-leave-to { opacity: 0; }
.modal-enter-from .relative { transform: scale(0.95); }

</style>

<style>
/* Hide the SortableJS JS-clone that follows the cursor — ghost placeholder is enough feedback */
.sortable-fallback { display: none !important; }
</style>
