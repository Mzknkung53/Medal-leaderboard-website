import type { Username } from "@/types";
import apiClient from "./AxiosClient";

export default {
  // Save a new user
  saveUser(user: Username) {
    return apiClient.post('/saveUser', user);
  },

  // Get a user by ID
  getUserById(id: number) {
    return apiClient.get(`/getUser/${id}`);
  },

  // Get all users
  getAllUsers() {
    return apiClient.get('/getAllUser');
  },

  // Update user role
  // updateUserRole(userId: number, newRole: Role[]) {
  //   return apiClient.put(`/updateUserRole/${userId}`, { roles: newRole });
  // },

  // Find a user by username
  findUserByUsername(username: string) {
    return apiClient.get(`/findByUsername/${username}`);
  },
};
