<template>
  <!-- fixed top-0: ติดด้านบนตลอด | z-50: อยู่ด้านหน้า element อื่น -->
  <header class="fixed top-0 w-full z-50 shadow-md bg-surface border-b-0">
    <div
      class="flex justify-between items-center px-6 py-2 max-w-screen-xl mx-auto"
    >
      <!-- ✅ Brand Logo — router-link แทน <a href="/"> เพื่อ navigate แบบ SPA (ไม่ reload page) -->
      <router-link
        to="/"
        class="font-extrabold text-2xl text-primary tracking-tight no-underline"
      >
        SwiftStore
      </router-link>

      <!-- Search Bar (ซ่อนบน mobile, แสดงบน md ขึ้นไป) -->
      <div class="hidden md:flex flex-1 max-w-xl mx-8">
        <div class="relative w-full">
          <input
            v-model="searchQuery"
            class="w-full bg-surface-container-low border border-outline-variant rounded-full px-6 py-2 focus:outline-none focus:border-primary transition-all"
            placeholder="Search for products..."
            type="text"
            @keyup.enter="onSearch"
          />
          <button
            class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            @click="onSearch"
          >
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-4">
        <!-- Cart Button — router-link ไปหน้า /cart -->
        <router-link
          to="/cart"
          class="relative p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
        >
          <span class="material-symbols-outlined">shopping_cart</span>
          <!--
            v-if: แสดง badge เฉพาะเมื่อมีสินค้าในตะกร้า
            cartCount มาจาก Vuex store (computed property ด้านล่าง)
          -->
          <span
            v-if="cartCount > 0"
            class="absolute top-0 right-0 bg-primary text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-surface"
          >
            {{ cartCount }}
          </span>
        </router-link>

        <!-- Account Button -->
        <button
          class="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
        >
          <span class="material-symbols-outlined">account_circle</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",

  data() {
    return {
      searchQuery: "", // เก็บค่าที่พิมพ์ใน search box
    };
  },

  computed: {
    // ดึงจำนวนสินค้าในตะกร้าจาก Vuex store
    // this.$store.getters เป็นวิธีเข้าถึง getters ของ Vuex
    cartCount() {
      return this.$store.getters.cartItemCount;
    },
  },

  methods: {
    onSearch() {
      if (this.searchQuery.trim()) {
        // emit event ขึ้นไปให้ parent (HomeView) จัดการต่อ
        // หรือจะใช้ $router.push({ path: '/search', query: { q: this.searchQuery } }) ก็ได้
        this.$emit("search", this.searchQuery);
      }
    },
  },
};
</script>
