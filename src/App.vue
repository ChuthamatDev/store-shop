<template>
  <div id="app">
    <!--
      router-view คือพื้นที่ที่ Vue Router จะ "render" หน้าต่าง ๆ ลงมา
      เมื่อ URL เปลี่ยน เช่น / หรือ /cart → component ของหน้านั้นจะโผล่ตรงนี้
    -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
  // App.vue ทำหน้าที่เป็น "กรอบ" หลักของ App
  // ส่วน Layout จริง ๆ (Header, Footer) จะอยู่ใน HomeView แทน
  // เพราะแต่ละหน้าอาจมี Layout ต่างกันได้
};
</script>

<style>
/* Global Styles — ใส่ style ที่ต้องการให้มีผลทั่วทั้ง App ตรงนี้ */
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap");

.material-symbols-outlined {
  font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
}

body {
  font-family: "Plus Jakarta Sans", sans-serif;
  background-color: #faf9f9;
  margin: 0;
}
</style>
