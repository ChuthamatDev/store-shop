<template>
  <v-main>
    <toolbar />
    <router-view />
  </v-main>
</template>

<script>
import Toolbar from "../components/Toolbar.vue";

export default {
  name: "ToolbarView",
  components: {
    Toolbar,
  },
};
</script>
