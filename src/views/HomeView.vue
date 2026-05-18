<template>
  <div>
    <!-- Header (fixed position จาก component เอง) -->
    <AppHeader @search="onSearch" />

    <!--
      main: mt-24 เพื่อดัน content ลงมาจาก fixed header
      pb-12: padding ด้านล่าง
    -->
    <main class="mt-24 pb-12 px-4 md:px-6 max-w-screen-xl mx-auto">
      <!-- Hero Banner — ส่งข้อมูลผ่าน :banner prop -->
      <HeroBanner :banner="heroBanner" @cta-click="onHeroCtaClick" />

      <!-- Category Bento Grid -->
      <CategorySection @category-click="onCategoryClick" />

      <!-- Product Grid — ส่ง products, loading state, error ลงไป -->
      <ProductGrid
        :products="products"
        :loading="isLoading"
        :error="errorMessage"
        :loading-more="isLoadingMore"
        @load-more="loadMoreProducts"
      />
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- FAB (Floating Action Button) — แสดงเฉพาะ mobile -->
    <button
      class="fixed bottom-6 right-6 bg-red-600 text-white p-4 rounded-full shadow-xl md:hidden active:scale-90 transition-transform"
    >
      <span class="material-symbols-outlined">chat</span>
    </button>
  </div>
</template>

<script>
// Import components ทั้งหมดที่จะใช้ใน view นี้
import AppHeader from "@/components/AppHeader.vue";
import HeroBanner from "@/components/HeroBanner.vue";
import CategorySection from "@/components/CategorySection.vue";
import ProductGrid from "@/components/ProductGrid.vue";
import AppFooter from "@/components/AppFooter.vue";

// '@' คือ alias ของ src/ ที่ Vue CLI ตั้งค่าให้อัตโนมัติ

export default {
  name: "HomeView",

  // ลงทะเบียน components
  components: {
    AppHeader,
    HeroBanner,
    CategorySection,
    ProductGrid,
    AppFooter,
  },

  data() {
    return {
      // ข้อมูล Hero Banner (จะดึงจาก API ทีหลัง)
      heroBanner: {
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAk_Jdf6r1f2-C82GInmWDBRPbqqwBr3CauACvy524jtQLJD1HS-YY-iiWCpFvLoIOUTW7QlgK0caKnaVic_Rru7oSLbuMLioWlI0rjh5eLPRBemSWnNjCKVOdIE6A5VwJH9R9SvFju2KbPQmBwvZ0jgQww0OBb88cs7hKBGVslQXyi72tEZf0jjHo37gaV4MYioLos1csvEG1YfPVcwzw6jFN64eH_zroaRK8I2xm-QuNxJjHK4seCHv2aXsEAAMvmieyTcuzBCp3c",
        imageAlt: "Gaming Tech Promotion",
        badge: "LIMITED OFFER",
        title: "Upgrade Your Experience",
        subtitle:
          "Discover the latest in premium wireless audio and smart devices.",
        ctaText: "Shop Now",
      },

      // รายการสินค้า (ข้อมูลชั่วคราว — จะถูกแทนด้วย API call)
      products: [
        {
          id: 1,
          name: "Modern Wireless Headphones",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAqEtrNR9rlCYO47GOvf1apYg9dKv0jfeqXPvThiM4cq1BWlCzfTR-3crnX7fLH0D9wDMWHPfmoczJ1RYxDpA8ZbR_-XjkmSZi66vr4sbvfoLPIAj3nFtc_4wW-MJy2Pgri9yYkPRbNOkWJfNCRW0YGsgn-LcwzeKBFQBdJTO420Sozp4qakXD4QbQ5zeryWmRsW0o9WB-fFTiZAUcQrghEIUM2ADgdJxF7UZUIvHt0veycqvW94Dzcys9R-w2d1DTvoDHf_hHWu9ep",
          rating: 4.9,
          reviewCount: "1.2k",
          description:
            "Noise-cancelling with 40-hour battery life and spatial audio support.",
          price: 1290,
          badge: "HOT",
        },
        {
          id: 2,
          name: "Smart Health Tracker Pro",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAdALtf6yMbaTorzxlm002Jne3ktACD1PBu9QahQ85RKIFjssXNX-eWmLPJoJBqgGXHDnZ6M3UjfErCWyQtc91x_FBN6CA7yh9256mZ_UMkiN4XDoLUAmo_OxHU5YdGxSL6sVaJxwL0E7iRbx1wT43Sk0Zvl6RcOHoD-HDkVeJiQkHaBh8JWpAQdPEZCDlsjnJbgL6AseW8jBy614Ot5DBXgeXRkaklzxFok339gfvsnoCDZgZXgf6I2SoHu3QrbfuSiTxFYobmdMj6",
          rating: 4.7,
          reviewCount: "850",
          description:
            "Track your heart rate, sleep, and fitness activities with high precision.",
          price: 3450,
        },
        {
          id: 3,
          name: "Heritage Chronograph",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDDBHpe710o7869nFJIRmntql_UzQybhbj6bHS8C3vkRmsE-QifCxyUcwdr490aPSNxG8BcRPlGPB3reQu5Um89mdQVyMJ-fryus-gojYx43Nnc3IN9PD8YX2vmixIS-K45vlKXGYYqAElaidtIbgEAoFdKop2P-mtEnez5G6JTiKJFf_YdSUWNUu-4DFd-csKl10v6T4uiXQX7fA5HC4rvunwQehvTRPqDfEoc2n0yDyDzCbB_1tTWsXQY5u2deIKGNWLwoO1T96ZL",
          rating: 4.8,
          reviewCount: "420",
          description:
            "Genuine leather strap with waterproof stainless steel casing.",
          price: 4990,
        },
        {
          id: 4,
          name: "InstaSnap Retro Camera",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDjyHGQRTeZQJkoxA3GVfDyZmq3P4Hm87XJHpPzQZNr7XysvErctHbOQmN84aECAUHKRuGaMTn37FHfIm7skjsx2UGOZoGgac92Bh-0ufkf__cunRXkD37ZSAMH_xiV-1E6kVtAfJibgNR9OO8fTfaDaG1EPPCtu6NevRh_sXrgJKavahf2HSlqR9f5LFQ_6xqZThuGncp9NpjbGi7QXiS7snPH-DTKA8MmuT_Omsz2Ovt2loCM2iHXBs-uh81VnzG_QmfJ9BPpgaax",
          rating: 4.6,
          reviewCount: "2.1k",
          description:
            "Capture moments instantly with built-in flash and auto-focus lens.",
          price: 2200,
        },
        {
          id: 5,
          name: "Urban Explorer Shades",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB5YQKcT_b_JSNC_SVeSuzIzxzIf0b3lM1JpCRfvzfJszchEoPUlXGZ_1dy6183wd2XGO3oOAQclAzFEl_m0-x_htV5T2sLXBEwxbFAKxpzIcFTqrzROaWUNmNFTmPks18FEf1HEwRBl2XPJzO-IP1vivvux274VVT7LuI44dIPT-no4V2i9PEfzhSdcJ4EtGhAkIxTsASoGzIsA7_Et-pjb3wZsDr3QwQw9AjXzS8Q0slEtf6Segaw3TcCNO-3yu8w_eFE_0Cu9t28",
          rating: 4.9,
          reviewCount: "315",
          description:
            "Polarized lenses with 100% UV protection and durable frames.",
          price: 890,
        },
        {
          id: 6,
          name: "SonicWave Smart Speaker",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCEDjcXtPiXCyv-vpMRON1pSKit-jUgxns4rjMH9tU75uV0ArW_JUKW_ECCynK0AVp8Ch9PIi_N4BCcWYMgzMxYf-6Jy20ch5PTeritDk3lmIHYamaifTn8IvKO7JJJLPFt_cbF_jptKaDZB-xGjlySK2IxG1W34cKnhiSgSwSUaBneS66vm9MhBUtKFlaeptvj4VcxD2niCzVJU3_HGX0a9SRE-rcTY19NI5yhbCjlUijXCKyXlmZisbE1uJXw9-4cZj8y565VMapy",
          rating: 4.5,
          reviewCount: "1.5k",
          description:
            "360-degree immersive sound with voice assistant integration.",
          price: 1850,
        },
        {
          id: 7,
          name: "X-Gen Smartphone",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAqXHSyfTpi2ectt2kD9Y9lG7eWIwYcipxd3dLYSHgJ8zACCooB96s3HYnjcKTh7oYBLyR8KkLFnhOKlUxhLZ2BVqj9Nu-9oEIZMlfnc5F8ncUN3Gf-aYL0GZHh5fjB_Q35DNoBJQfyRbwosImAYYirhzIewDPSPJMNpkV4EpYQtAsXHskFFNtaNA1vho3a9nw5RFL5cuDYD-CEL5fGuYdC0_OUDlEDnmfq5m6kLb9IM1spToJZnSyc2da_iNVyG4u-1ogcWwdA6hHU",
          rating: 5.0,
          reviewCount: "92",
          description:
            "Ultra-fast processor, pro camera system, and OLED display.",
          price: 25900,
          badge: "NEW",
        },
        {
          id: 8,
          name: "SwiftBook Air 13",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA6pmMOJet6B7jgxJFzhLtFxZL473W8nBSvkHjt0q1-U_BRzaOjd4cqCxcvrmnMjzATnXU_NZCBDpGX2GTjux5aSu1lzVcrtq8OtCa3xPltowqb9Dot_0mDx9l04TYkoazi52pfO4O4d-WNilYCF7ZrAFLXOl53LptdKURN7iYRz-Az5xiV7Qhgbh7Q_6uMh3Z1ARloa1II1glRpLXKU-3Fo47jkBKyAV3mxtqGSKRFZDy7zq3bVsA9uQfIax1C3jYPpmdwJa9z7X5P",
          rating: 4.8,
          reviewCount: "640",
          description: "Lightweight aluminum body with 12-hour battery life.",
          price: 32000,
        },
      ],

      isLoading: false,
      isLoadingMore: false,
      errorMessage: null,
    };
  },

  // lifecycle hook: ทำงานหลัง component mount
  // ปกติจะดึงข้อมูลจาก API ตรงนี้
  mounted() {
    this.fetchProducts();
  },

  methods: {
    async fetchProducts() {
      // TODO: แทนที่ data hardcode ด้านบนด้วย API call
      // ตัวอย่าง:
      // this.isLoading = true
      // try {
      //   const response = await axios.get('/api/products')
      //   this.products = response.data
      // } catch (err) {
      //   this.errorMessage = 'Failed to load products'
      // } finally {
      //   this.isLoading = false
      // }
      console.log("Products loaded (using static data for now)");
    },

    async loadMoreProducts() {
      this.isLoadingMore = true;
      // TODO: โหลดหน้าถัดไปจาก API
      await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate API delay
      this.isLoadingMore = false;
    },

    onSearch(query) {
      console.log("Search:", query);
      // TODO: navigate ไป search page หรือ filter products
      // this.$router.push({ path: '/search', query: { q: query } })
    },

    onHeroCtaClick() {
      // Scroll ลงไปที่ product grid
      window.scrollTo({ top: 400, behavior: "smooth" });
    },

    onCategoryClick(categoryId) {
      console.log("Category clicked:", categoryId);
      // TODO: filter products ตาม category
    },
  },
};
</script>
