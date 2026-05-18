<template>
  <div class="mb-section-gap grid grid-cols-2 md:grid-cols-4 gap-gutter">
    <!-- Flash Sale — col-span-2 -->
    <div
      class="col-span-2 bg-secondary-container rounded-xl p-6 flex flex-col justify-between items-start"
    >
      <div>
        <h3
          class="font-headline-sm text-headline-sm text-on-secondary-container"
        >
          Flash Sale
        </h3>
        <p class="text-on-secondary-container/80 text-body-sm font-body-sm">
          Ending in {{ flashTimer }}
        </p>
      </div>
      <div
        class="w-full h-24 mt-4 bg-surface/50 rounded-lg border border-white/20 flex items-center justify-center"
      >
        <span class="text-primary font-bold">50% OFF TODAY</span>
      </div>
    </div>

    <!-- Top Picks -->
    <div
      class="bg-tertiary-fixed rounded-xl p-6 cursor-pointer hover:opacity-90 transition-opacity"
      @click="$emit('category-click', 'top-picks')"
    >
      <h3 class="font-label-md text-label-md text-on-tertiary-fixed">
        Top Picks
      </h3>
      <span
        class="material-symbols-outlined mt-4 text-4xl text-on-tertiary-fixed"
        >star</span
      >
    </div>

    <!-- New Arrivals -->
    <div
      class="bg-primary-fixed rounded-xl p-6 cursor-pointer hover:opacity-90 transition-opacity"
      @click="$emit('category-click', 'new-arrivals')"
    >
      <h3 class="font-label-md text-label-md text-on-primary-fixed">
        New Arrivals
      </h3>
      <span
        class="material-symbols-outlined mt-4 text-4xl text-on-primary-fixed"
        >auto_awesome</span
      >
    </div>
  </div>
</template>

<script>
export default {
  name: "CategorySection",
  data() {
    return {
      secondsLeft: 9912,
      timerInterval: null,
    };
  },
  computed: {
    flashTimer() {
      const h = Math.floor(this.secondsLeft / 3600);
      const m = Math.floor((this.secondsLeft % 3600) / 60);
      const s = this.secondsLeft % 60;
      return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
    },
  },
  mounted() {
    this.timerInterval = setInterval(() => {
      if (this.secondsLeft > 0) this.secondsLeft--;
    }, 1000);
  },
  beforeDestroy() {
    clearInterval(this.timerInterval);
  },
};
</script>
