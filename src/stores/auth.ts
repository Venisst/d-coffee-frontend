import { ref, computed } from "vue";
import { defineStore } from "pinia";
import auth from "@/services/auth";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";
import router from "@/router";

export const useAuthStore = defineStore("auth", () => {
  const loadingStore = useLoadingStore();
  const messageStore = useMessageStore();
  const authName = ref("");

  const getUser = () => {
    const userString = localStorage.getItem("user");
    if (!userString) return null;
    const user = JSON.parse(userString ?? "");
    return user;
  };

  const isLogin = () => {
    const user = localStorage.getItem("user");
    if (user) {
      return true;
    }
    return false;
  };

  const login = async (username: string, password: string): Promise<void> => {
    loadingStore.isLoading = true;
    try {
      const res = await auth.login(username, password);
      console.log(res);
      localStorage.setItem("user", JSON.stringify(res.data.Employee));
      localStorage.setItem("name", res.data.Employee.name);
      localStorage.setItem("role", res.data.Employee.role);
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("email", res.data.Employee.email);
      localStorage.setItem("id", res.data.Employee.id); //กำหนดว่าหลังบ้านส่งอะไรกลับมา
      router.push("/");
    } catch (e) {
      messageStore.showError("Username หรือ Password ไม่ถูกต้อง");
    }
    loadingStore.isLoading = false;
  };

  const logout = () => {
    // authName.value = "";
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("id");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    // localStorage.removeItem("email");
    router.replace("/login");
  };

  return { login, logout, isLogin, getUser };
});
