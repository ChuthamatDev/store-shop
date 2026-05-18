<template>
  <header class="fixed top-0 w-full z-50 shadow-md bg-surface border-b-0">
    <div
      class="flex justify-between items-center px-margin-desktop py-base max-w-container-max-width mx-auto"
    >
      <!-- Brand Logo -->
      <router-link
        to="/"
        class="font-extrabold text-headline-md text-primary tracking-tight"
      >
        SwiftStore
      </router-link>

      <!-- Search Bar -->
      <div class="hidden md:flex flex-1 max-w-xl mx-8">
        <div class="relative w-full">
          <input
            v-model="searchQuery"
            class="w-full bg-surface-container-low border border-outline-variant rounded-full px-6 py-2 focus:outline-none focus:border-primary transition-all text-body-md font-body-md"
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

      <!-- Actions -->
      <div class="flex items-center gap-4">
        <router-link
          to="/cart"
          class="relative p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors active:scale-95 duration-150"
        >
          <span class="material-symbols-outlined">shopping_cart</span>
          <span
            v-if="cartCount > 0"
            class="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-surface"
            >{{ cartCount }}</span
          >
        </router-link>
        <button
          class="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors active:scale-95 duration-150"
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
    return { searchQuery: "" };
  },
  computed: {
    cartCount() {
      return this.$store.getters.cartItemCount;
    },
  },
  methods: {
    onSearch() {
      if (this.searchQuery.trim()) this.$emit("search", this.searchQuery);
    },
  },
};
</script>

<style>
z-50 {
  z-index: 50;
}
.text-primary {
  --tw-text-opacity: 1;
  color: rgb(186 9 7 / var(--tw-text-opacity, 1));
}
.font-extrabold {
  font-weight: 800;
}
.text-headline-md {
  font-size: 24px;
  line-height: 32px;
  font-weight: 800;
}
.py-base {
  padding-top: 8px;
  padding-bottom: 8px;
}

.text-body-md {
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;
}

.bg-surface-container-low {
  --tw-bg-opacity: 1;
  background-color: rgb(244 243 243 / var(--tw-bg-opacity, 1));
}

.border-outline-variant {
  --tw-border-opacity: 1;
  border: 1px solid #e6bdb7;
}
</style>
