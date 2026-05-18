<template>
  <!--
    ProductCard: component ที่ใช้ซ้ำได้ — รับข้อมูลสินค้า 1 ชิ้นผ่าน props
    แล้ว render เป็น card 1 ใบ
  -->
  <div
    class="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col group hover:shadow-lg transition-all duration-300 cursor-pointer"
    @click="goToDetail"
  >
    <!-- Product Image -->
    <div class="relative aspect-square overflow-hidden">
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <!-- Badge (HOT / SALE / NEW) — แสดงเฉพาะเมื่อ product.badge มีค่า -->
      <div v-if="product.badge" class="absolute top-2 left-2">
        <span
          class="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded border border-red-200"
        >
          {{ product.badge }}
        </span>
      </div>
    </div>

    <!-- Product Info -->
    <div class="p-4 flex flex-col flex-grow">
      <!-- ชื่อสินค้า — line-clamp-1 ตัดข้อความที่ยาวเกิน 1 บรรทัด -->
      <h3 class="font-semibold text-sm text-gray-900 mb-1 line-clamp-1">
        {{ product.name }}
      </h3>

      <!-- Rating -->
      <div class="flex items-center gap-1 mb-2">
        <span
          class="material-symbols-outlined text-yellow-400 text-sm"
          style="font-variation-settings: 'FILL' 1"
          >star</span
        >
        <span class="text-xs text-gray-500"
          >{{ product.rating }} ({{ product.reviewCount }})</span
        >
      </div>

      <!-- Description -->
      <p class="text-xs text-gray-500 mb-4 line-clamp-2">
        {{ product.description }}
      </p>

      <!-- Price + Add to Cart -->
      <!--
        mt-auto: ดัน div นี้ไปติดด้านล่างของ card เสมอ
        ทำให้ทุก card มีปุ่มและราคาอยู่ระดับเดียวกัน
      -->
      <div class="mt-auto flex items-center justify-between">
        <span class="text-red-600 font-bold text-lg"
          >฿{{ formatPrice(product.price) }}</span
        >
        <!--
          @click.stop: stop propagation — ป้องกันไม่ให้ click บนปุ่มนี้
          ไป trigger @click ของ card ด้านบน (ที่จะ navigate ไปหน้า detail)
        -->
        <button
          class="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors active:scale-90"
          @click.stop="addToCart"
        >
          <span class="material-symbols-outlined text-sm"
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
    // product object ที่รับมาจาก parent (ProductGrid หรือ HomeView)
    product: {
      type: Object,
      required: true,
      /*
        ตัวอย่าง shape ของ product object:
        {
          id: 1,
          name: 'Modern Wireless Headphones',
          imageUrl: 'https://...',
          rating: 4.9,
          reviewCount: '1.2k',
          description: 'Noise-cancelling with 40-hour battery...',
          price: 1290,
          badge: 'HOT'  // optional
        }
      */
    },
  },

  methods: {
    // navigate ไปหน้า product detail
    goToDetail() {
      this.$router.push({
        name: "ProductDetail",
        params: { id: this.product.id },
      });
    },

    // เพิ่มสินค้าใส่ตะกร้าผ่าน Vuex action
    addToCart() {
      this.$store.dispatch("addToCart", this.product);
      // แจ้งเตือนเล็กน้อย (สามารถใช้ toast library แทนได้)
      alert(`"${this.product.name}" added to cart!`);
    },

    // จัดรูปแบบตัวเลข: 1290 → "1,290"
    formatPrice(price) {
      return price.toLocaleString();
    },
  },
};
</script>
