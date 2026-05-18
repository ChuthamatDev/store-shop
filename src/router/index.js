// src/router/index.js
// Vue Router — จัดการ URL และการ navigate ระหว่างหน้า

import Vue from "vue";
import VueRouter from "vue-router";
import HomeView from "../views/HomeView.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
  },
  {
    path: "/product/:id",
    name: "ProductDetail",
    component: () => import("../views/ProductDetailView.vue"),
  },
  {
    path: "/cart",
    name: "Cart",
    component: () => import("../views/CartView.vue"),
  },
  {
    path: "/admin",
    name: "Admin",
    component: () => import("../views/AdminView.vue"),
  },
  {
    path: "/login-admin",
    name: "login-admin",
    component: () => import("../views/LoingView.vue"),
  },
];

const router = new VueRouter({
  mode: "history", // ใช้ HTML5 History API (ไม่มี # ใน URL)
  base: process.env.BASE_URL,
  routes,
  // เลื่อนไปด้านบนเมื่อ navigate ไปหน้าใหม่
  scrollBehavior() {
    return { x: 0, y: 0 };
  },
});

export default router;
