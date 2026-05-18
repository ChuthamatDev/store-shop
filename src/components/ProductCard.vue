<template>
  <div
    class="bg-surface border border-surface-variant rounded-lg overflow-hidden flex flex-col group hover:shadow-lg transition-all duration-300 cursor-pointer"
    @click="goToDetail"
  >
    <!-- Image -->
    <div class="relative aspect-square overflow-hidden">
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div v-if="product.badge" class="absolute top-2 left-2">
        <span
          class="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20"
        >
          {{ product.badge }}
        </span>
      </div>
    </div>

    <!-- Info -->
    <div class="p-4 flex flex-col flex-grow">
      <h3 class="font-label-md text-label-md text-on-surface mb-1 line-clamp-1">
        {{ product.name }}
      </h3>

      <!-- Rating -->
      <div class="flex items-center gap-1 mb-2">
        <span
          class="material-symbols-outlined text-tertiary-fixed-dim text-sm"
          style="font-variation-settings: 'FILL' 1; font-size: 16px"
          >star</span
        >
        <span class="text-body-sm font-body-sm text-on-surface-variant">
          {{ product.rating }} ({{ product.reviewCount }})
        </span>
      </div>

      <p
        class="text-body-sm font-body-sm text-on-surface-variant mb-4 line-clamp-2"
      >
        {{ product.description }}
      </p>

      <!-- Price + Add to Cart -->
      <div class="mt-auto flex items-center justify-between">
        <span class="text-primary font-bold text-headline-sm"
          >฿{{ formatPrice(product.price) }}</span
        >
        <button
          class="bg-primary hover:bg-primary-container text-white p-2 rounded-lg transition-colors active:scale-90"
          @click.stop="addToCart"
        >
          <span class="material-symbols-outlined" style="font-size: 20px"
            >add_shopping_cart</span
          >
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: { type: Object, required: true },
  },
  methods: {
    goToDetail() {
      this.$router.push({
        name: "ProductDetail",
        params: { id: this.product.id },
      });
    },
    addToCart() {
      this.$store.dispatch("addToCart", this.product);
    },
    formatPrice(price) {
      return price.toLocaleString();
    },
  },
};
</script>
