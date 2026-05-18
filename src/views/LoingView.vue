<template>
  <div class="pa-5">
    <v-form @submit.prevent="handleLoginAdmin" ref="form">
      <v-text-field label="Username" v-model="username"></v-text-field>
      <v-text-field
        label="Password"
        v-model="password"
        type="password"
      ></v-text-field>
      <v-btn color="#BE0E09" @click="handleLoginAdmin">Login</v-btn>
    </v-form>
  </div>
</template>

<script>
import userService from "@/services/userService";
export default {
  data() {
    return {
      username: "",
      password: "",
    };
  },
  methods: {
    async handleLoginAdmin() {
      console.log("ค่าที่จะส่งไป:", this.username, this.password);

      try {
        const response = await userService.handleLoginAdmin({
          username: this.username,
          password: this.password,
          role: "admin",
        });

        console.log("Login Success: ", response.data);

        const token = response.data.token;

        if (token) {
          this.$cookies.set("token", token, "1h");

          this.$router.push("/");
        }
      } catch (error) {
        console.error("Login Error:", error);
        if (error.response) {
          console.error("Backend Error:", error.response.data);
        } else {
          console.error("System Error:", error.message);
        }
      }
    },
  },
};
</script>
