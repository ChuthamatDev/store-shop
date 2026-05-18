<template>
  <section class="mb-section-gap">
    <div
      class="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-sm"
    >
      <img
        :src="banner.imageUrl"
        :alt="banner.imageAlt"
        class="w-full h-full object-cover"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-on-background/80 to-transparent flex flex-col justify-center px-12"
      >
        <span
          class="bg-primary text--white px-4 py-1 rounded-full text-label-md font-label-md self-start mb-4"
        >
          {{ banner.badge }}
        </span>
        <h1 class="text-white font-headline-xl text-headline-xl mb-4 max-w-md">
          {{ banner.title }}
        </h1>
        <p class="text-surface-variant font-body-lg text-body-lg mb-8 max-w-sm">
          {{ banner.subtitle }}
        </p>
        <button
          class="bg-primary hover:bg-primary-container text-white px-8 py-3 rounded-lg font-label-md text-label-md self-start shadow-lg hover:translate-y-[-2px] transition-all"
          @click="$emit('cta-click')"
        >
          {{ banner.ctaText }}
        </button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroBanner",
  props: {
    banner: {
      type: Object,
      required: true,
      default: () => ({
        imageUrl: "",
        imageAlt: "",
        badge: "OFFER",
        title: "",
        subtitle: "",
        ctaText: "Shop Now",
      }),
    },
  },
};
</script>

<style>
.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.py-1 {
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  color: white;
  border: 1px solid #ba0907;
  background-color: #ba0907;
}

.to-transparent {
  --tw-gradient-to: transparent var(--tw-gradient-to-position);
}
.from-on-background\/80 {
  --tw-gradient-from: rgb(26 28 28 / 0.8) var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(26 28 28 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.text-headline-xl {
  font-size: 40px;
  line-height: 48px;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: white;
}

.max-w-sm {
  max-width: 24rem;
  color: white;
}

.text-surface-variant {
  --tw-text-opacity: 1;
  color: white;
}

button.text-white {
  --tw-text-opacity: 1;
  color: white;
  background-color: #ba0907;
}
</style>
