<template>
  <section>
    <!-- Section Header -->
    <div class="flex items-center justify-between mb-8">
      <h2 class="font-headline-md text-headline-md text-on-surface">
        Featured Products
      </h2>
      <div class="flex gap-2">
        <button
          class="p-2 border border-outline-variant rounded-full hover:bg-surface-variant transition-colors"
        >
          <span class="material-symbols-outlined">filter_list</span>
        </button>
        <button
          class="p-2 border border-outline-variant rounded-full hover:bg-surface-variant transition-colors"
        >
          <span class="material-symbols-outlined">sort</span>
        </button>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div
      v-if="loading"
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter"
    >
      <div
        v-for="n in 8"
        :key="n"
        class="bg-surface-container rounded-lg aspect-square animate-pulse"
      ></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="text-center py-16 text-error">
      <span class="material-symbols-outlined text-5xl">error</span>
      <p class="mt-2">{{ error }}</p>
    </div>

    <!-- Product Grid -->
    <div
      v-else
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter"
    >
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Load More -->
    <div class="mt-12 flex justify-center">
      <button
        class="border border-primary text-primary px-12 py-3 rounded-lg font-label-md text-label-md hover:bg-primary-fixed transition-colors disabled:opacity-50"
        :disabled="loadingMore"
        @click="$emit('load-more')"
      >
        {{ loadingMore ? "Loading..." : "View All Products" }}
      </button>
    </div>
  </section>
</template>

<script>
import ProductCard from "./ProductCard.vue";

export default {
  name: "ProductGrid",
  components: { ProductCard },
  props: {
    products: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    error: { type: String, default: null },
    loadingMore: { type: Boolean, default: false },
  },
};
</script>
