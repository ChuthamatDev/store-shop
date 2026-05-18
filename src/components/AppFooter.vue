<template>
  <footer class="bg-gray-100 border-t border-gray-200">
    <div
      class="flex flex-col md:flex-row justify-between items-center px-6 py-12 max-w-screen-xl mx-auto"
    >
      <!-- Brand -->
      <div class="mb-8 md:mb-0">
        <div class="font-bold text-xl text-gray-900 mb-2">SwiftStore</div>
        <p class="text-sm text-gray-500">Quality goods at velocity.</p>
      </div>

      <!-- Links -->
      <div class="flex flex-wrap justify-center gap-8">
        <!--
          router-link แทน <a href> ทุกครั้งที่ navigate ภายใน app
          เพื่อให้ไม่ reload page (SPA behavior)
        -->
        <router-link
          to="/about"
          class="text-gray-500 hover:text-red-600 transition-colors text-sm no-underline"
          >About Us</router-link
        >
        <router-link
          to="/contact"
          class="text-gray-500 hover:text-red-600 transition-colors text-sm no-underline"
          >Contact</router-link
        >
        <router-link
          to="/shipping"
          class="text-gray-500 hover:text-red-600 transition-colors text-sm no-underline"
          >Shipping Policy</router-link
        >
        <router-link
          to="/terms"
          class="text-gray-500 hover:text-red-600 transition-colors text-sm no-underline"
          >Terms of Service</router-link
        >
      </div>

      <!-- Copyright -->
      <div class="mt-8 md:mt-0 text-gray-400 text-sm">
        © {{ currentYear }} SwiftStore Inc. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",

  computed: {
    // ดึงปีปัจจุบันแบบ dynamic — ไม่ต้อง hardcode ปีทุกปี
    currentYear() {
      return new Date().getFullYear();
    },
  },
};
</script>
