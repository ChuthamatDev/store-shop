import apiClient from "./api";

export default {
  // GET - ดึงข้อมูล
  getUsers() {
    return apiClient.get("/users");
  },

  // POST - สร้างข้อมูล
  createUser(userData) {
    return apiClient.post("/users", userData);
  },

  // PUT - อัปเดตข้อมูล
  updateUser(id, userData) {
    return apiClient.put(`/users/${id}/approve`, userData);
  },

  // DELETE - ลบข้อมูล
  deleteUser(id) {
    return apiClient.delete(`/users/${id}`);
  },

  handleLoginAdmin(credentials) {
    return apiClient.post("/login-admin", credentials);
  },

  handleloginUser(credentials) {
    return apiClient.post("login", credentials);
  },
};
