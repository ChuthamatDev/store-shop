<template>
  <!-- Hero Banner ส่วนภาพใหญ่ด้านบนหน้า Home -->
  <section class="mb-12">
    <div class="relative h-72 md:h-96 rounded-xl overflow-hidden shadow-sm">
      <!-- รูป Banner — ใช้ :src (v-bind:src) เพื่อผูกค่า dynamic จาก props หรือ data -->
      <img
        :src="banner.imageUrl"
        :alt="banner.imageAlt"
        class="w-full h-full object-cover"
      />

      <!-- Overlay ข้อความ -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center px-12"
      >
        <span
          class="bg-primary text-white px-4 py-1 rounded-full text-sm font-bold self-start mb-4"
        >
          {{ banner.badge }}
        </span>
        <h1 class="text-white font-bold text-4xl mb-4 max-w-md">
          {{ banner.title }}
        </h1>
        <p class="text-gray-300 text-lg mb-8 max-w-sm">{{ banner.subtitle }}</p>
        <button
          class="bg-primary hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold self-start shadow-lg hover:-translate-y-0.5 transition-all"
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

  // props คือข้อมูลที่ component นี้รับมาจาก parent
  // ทำให้ HeroBanner นำไปใช้ซ้ำได้กับข้อมูลต่างกัน
  props: {
    banner: {
      type: Object,
      required: true,
      // default เป็น fallback ถ้า parent ไม่ส่ง prop มา
      default: () => ({
        imageUrl: "",
        imageAlt: "Banner image",
        badge: "OFFER",
        title: "Welcome",
        subtitle: "",
        ctaText: "Shop Now",
      }),
    },
  },

  // emits: ['cta-click']  ← บอก Vue ว่า component นี้จะ emit event อะไรบ้าง (Vue 3 style)
  // ใน Vue 2 ไม่ต้องประกาศ แต่ควรเขียน comment ไว้
};
</script>
