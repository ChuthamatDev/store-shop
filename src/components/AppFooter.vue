<template>
  <footer class="bg-surface-container-highest border-t border-outline-variant">
    <div
      class="flex flex-col md:flex-row justify-between items-center px-margin-desktop py-section-gap max-w-container-max-width mx-auto"
    >
      <!-- Brand -->
      <div class="mb-8 md:mb-0">
        <div
          class="font-headline-sm text-headline-sm font-bold text-on-surface mb-2"
        >
          SwiftStore
        </div>
        <p class="text-body-sm text-on-surface-variant">
          Quality goods at velocity.
        </p>
      </div>

      <!-- Links -->
      <div class="flex flex-wrap justify-center gap-8">
        <router-link
          to="/about"
          class="text-on-surface-variant hover:text-primary transition-colors text-body-sm"
          >About Us</router-link
        >
        <router-link
          to="/contact"
          class="text-on-surface-variant hover:text-primary transition-colors text-body-sm"
          >Contact</router-link
        >
        <router-link
          to="/shipping"
          class="text-on-surface-variant hover:text-primary transition-colors text-body-sm"
          >Shipping Policy</router-link
        >
        <router-link
          to="/terms"
          class="text-on-surface-variant hover:text-primary transition-colors text-body-sm"
          >Terms of Service</router-link
        >
      </div>

      <!-- Copyright -->
      <div class="mt-8 md:mt-0 text-on-surface-variant text-body-sm">
        © {{ currentYear }} SwiftStore Inc. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
  },
};
</script>
