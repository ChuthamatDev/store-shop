<template>
  <v-app-bar app color="white" dark>
    <div class="logo">
      <h1>SwitchStore</h1>
    </div>

    <v-spacer></v-spacer>

    <v-btn
      href="https://github.com/vuetifyjs/vuetify/releases/latest"
      target="_blank"
      text
    >
      <span class="mr-2">Latest Release</span>
      <v-icon>mdi-open-in-new</v-icon>
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: "Toolbar",
};
</script>

<style>
body {
  padding: auto;
}

.v-toolbar__content,
.v-toolbar__extension {
  padding: 10px 60px;
}

.logo {
  font-weight: 700;
  color: #be0e09;
}
</style>
