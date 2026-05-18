<template>
  <!-- Bento-style Category Grid -->
  <div class="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
    <!-- Flash Sale Card (ขนาดใหญ่ — col-span-2) -->
    <div
      class="col-span-2 bg-secondary-container rounded-xl p-6 flex flex-col justify-between items-start"
    >
      <div>
        <h3 class="font-semibold text-xl text-on-secondary-container">
          Flash Sale
        </h3>
        <!--
          flashTimer เป็น computed ที่คำนวณเวลานับถอยหลัง
          ตอนนี้ hardcode ไว้ก่อน — พร้อมต่อ API ได้ทีหลัง
        -->
        <p class="text-on-secondary-container/80 text-sm">
          Ending in {{ flashTimer }}
        </p>
      </div>
      <div
        class="w-full h-24 mt-4 bg-white/50 rounded-lg border border-white/20 flex items-center justify-center"
      >
        <span class="text-primary font-bold text-lg">50% OFF TODAY</span>
      </div>
    </div>

    <!-- Top Picks Card -->
    <div
      class="bg-yellow-200 rounded-xl p-6 cursor-pointer hover:opacity-90 transition-opacity"
      @click="$emit('category-click', 'top-picks')"
    >
      <h3 class="font-semibold text-sm text-yellow-900">Top Picks</h3>
      <span
        class="material-symbols-outlined mt-4 text-4xl text-yellow-900"
        style="font-variation-settings: 'FILL' 1"
        >star</span
      >
    </div>

    <!-- New Arrivals Card -->
    <div
      class="bg-red-100 rounded-xl p-6 cursor-pointer hover:opacity-90 transition-opacity"
      @click="$emit('category-click', 'new-arrivals')"
    >
      <h3 class="font-semibold text-sm text-red-900">New Arrivals</h3>
      <span class="material-symbols-outlined mt-4 text-4xl text-red-900"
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
      // ตั้งค่าเวลาเริ่มต้น (วินาที) — สามารถรับจาก API ได้ทีหลัง
      secondsLeft: 9912, // 02:45:12
      timerInterval: null,
    };
  },

  computed: {
    // แปลงวินาทีเป็น HH:MM:SS
    flashTimer() {
      const h = Math.floor(this.secondsLeft / 3600);
      const m = Math.floor((this.secondsLeft % 3600) / 60);
      const s = this.secondsLeft % 60;
      return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
    },
  },

  // lifecycle hook: ทำงานเมื่อ component ถูก mount ลง DOM
  mounted() {
    this.timerInterval = setInterval(() => {
      if (this.secondsLeft > 0) this.secondsLeft--;
    }, 1000);
  },

  // lifecycle hook: ล้าง interval เมื่อ component ถูกทำลาย (prevent memory leak)
  beforeDestroy() {
    clearInterval(this.timerInterval);
  },
};
</script>
