<template>
  <section>
    <!-- Section Header -->
    <div class="flex items-center justify-between mb-8">
      <h2 class="font-semibold text-2xl text-gray-900">Featured Products</h2>
      <div class="flex gap-2">
        <button
          class="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
        >
          <span class="material-symbols-outlined">filter_list</span>
        </button>
        <button
          class="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
        >
          <span class="material-symbols-outlined">sort</span>
        </button>
      </div>
    </div>

    <!-- Loading State — แสดงขณะโหลดข้อมูลจาก API -->
    <div
      v-if="loading"
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
    >
      <!--
        Skeleton Cards — placeholder ระหว่างรอข้อมูล
        v-for กับ Array(8) สร้าง loop 8 รอบ
      -->
      <div
        v-for="n in 8"
        :key="n"
        class="bg-gray-100 rounded-lg aspect-square animate-pulse"
      ></div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-16 text-red-500">
      <span class="material-symbols-outlined text-5xl">error</span>
      <p class="mt-2">Failed to load products. Please try again.</p>
    </div>

    <!-- Product Grid -->
    <!--
      v-else: แสดงเมื่อ loading=false และ error=null
      v-for บน ProductCard: วน render card ให้กับสินค้าแต่ละชิ้น
      :key="product.id": Vue ต้องการ key unique เพื่อ track การเปลี่ยนแปลงใน list
    -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Load More Button -->
    <div class="mt-12 flex justify-center">
      <button
        class="border border-red-600 text-red-600 px-12 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors disabled:opacity-50"
        :disabled="loadingMore"
        @click="$emit('load-more')"
      >
        {{ loadingMore ? "Loading..." : "View All Products" }}
      </button>
    </div>
  </section>
</template>

<script>
// import ProductCard มาใช้ใน template ได้ทันที
import ProductCard from "./ProductCard.vue";

export default {
  name: "ProductGrid",

  // ลงทะเบียน components ที่จะใช้ใน template
  components: {
    ProductCard,
  },

  // props ที่รับจาก parent (HomeView)
  props: {
    products: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    error: {
      type: String,
      default: null,
    },
    loadingMore: {
      type: Boolean,
      default: false,
    },
  },

  // events ที่ emit ขึ้นไป parent:
  // 'load-more' — เมื่อกดปุ่ม View All
};
</script>
