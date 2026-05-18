import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    cart: [],
  },

  getters: {
    cartItemCount(state) {
      return state.cart.reduce((total, item) => total + item.quantity, 0);
    },

    cartTotal(state) {
      return state.cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );
    },

    cartItems(state) {
      return state.cart;
    },
  },
  mutations: {
    ADD_TO_CART(state, product) {
      const existingItem = state.cart.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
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
