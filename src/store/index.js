// src/store/index.js
// Vuex Store — ที่เก็บ "global state" ที่ทุก component เข้าถึงได้
// ใช้สำหรับ: ตะกร้าสินค้า, ข้อมูล user, สถานะ loading ระดับ app

import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  // ─── STATE ────────────────────────────────────────────────
  // state = ข้อมูลทั้งหมดของ app (เหมือน "database" ฝั่ง client)
  state: {
    cart: [],
    // cart item shape:
    // { id, name, price, imageUrl, quantity }
  },

  // ─── GETTERS ──────────────────────────────────────────────
  // getters = computed values จาก state (เหมือน computed property)
  getters: {
    // จำนวนสินค้าในตะกร้า (นับ quantity รวม)
    cartItemCount(state) {
      return state.cart.reduce((total, item) => total + item.quantity, 0);
    },

    // ราคารวมทั้งหมด
    cartTotal(state) {
      return state.cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );
    },

    // รายการสินค้าในตะกร้าทั้งหมด
    cartItems(state) {
      return state.cart;
    },
  },

  // ─── MUTATIONS ────────────────────────────────────────────
  // mutations = วิธีเดียวที่จะแก้ไข state โดยตรง (ต้อง synchronous)
  mutations: {
    ADD_TO_CART(state, product) {
      // ตรวจสอบว่าสินค้านี้อยู่ในตะกร้าแล้วหรือเปล่า
      const existingItem = state.cart.find((item) => item.id === product.id);

      if (existingItem) {
        // ถ้ามีแล้ว → เพิ่ม quantity
        existingItem.quantity++;
      } else {
        // ถ้ายังไม่มี → เพิ่มใหม่
        state.cart.push({ ...product, quantity: 1 });
      }
    },

    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter((item) => item.id !== productId);
    },

    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.cart.find((item) => item.id === productId);
      if (item) {
        if (quantity <= 0) {
          // ถ้า quantity เป็น 0 ให้ลบออก
          state.cart = state.cart.filter((i) => i.id !== productId);
        } else {
          item.quantity = quantity;
        }
      }
    },

    CLEAR_CART(state) {
      state.cart = [];
    },
  },

  // ─── ACTIONS ──────────────────────────────────────────────
  // actions = เรียก mutations + สามารถ async ได้ (เช่น API calls)
  // component จะ dispatch action → action จะ commit mutation
  actions: {
    addToCart({ commit }, product) {
      commit("ADD_TO_CART", product);
    },

    removeFromCart({ commit }, productId) {
      commit("REMOVE_FROM_CART", productId);
    },

    updateQuantity({ commit }, payload) {
      commit("UPDATE_QUANTITY", payload);
    },

    clearCart({ commit }) {
      commit("CLEAR_CART");
    },

    // ตัวอย่าง async action สำหรับ checkout:
    // async checkout({ commit, state }) {
    //   try {
    //     await axios.post('/api/orders', { items: state.cart })
    //     commit('CLEAR_CART')
    //   } catch (err) {
    //     console.error('Checkout failed:', err)
    //   }
    // }
  },
});
