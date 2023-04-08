import { ref, computed } from "vue";
import { defineStore } from "pinia";
import type CheckInOut from "@/types/CheckInOut";
import CheckInOuts from "@/services/checkInOut";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";
export const useCheckInOut = defineStore("Cio", () => {
<<<<<<< HEAD
  const email = localStorage.getItem("user");
=======
  const email = localStorage.getItem("email");
>>>>>>> f6622329bb88fd98285a08fd886cd617a1cc4ac4
  const loadingStore = useLoadingStore();
  const messageStore = useMessageStore();
  const btn = ref(false);
  const cio = ref<CheckInOut[]>([]);
  async function getCio() {
    loadingStore.isLoading = true;
    try {
      const res = await CheckInOuts.getCio();
      cio.value = res.data;
    } catch (e) {
      console.log(e);
      messageStore.showError("ไม่สามารถดึงข้อมูล CheckInOut ได้");
    }
    loadingStore.isLoading = false;
  }

<<<<<<< HEAD
  async function check() {
    console.log();
=======
  async function check(email: string) {
>>>>>>> f6622329bb88fd98285a08fd886cd617a1cc4ac4
    try {
      const cioo = await CheckInOuts.check(email);
      btn.value = cioo.data;
      console.log(btn.value);
      console.log(email);
      console.log(cioo);
    } catch (e) {
      console.log(e);
    }
  }

<<<<<<< HEAD
  async function saveCio(email: string) {
    loadingStore.isLoading = true;
    const js = { email: email };
    try {
      const ress = await CheckInOuts.saveCio(js);
      await check();
    } catch (e) {
      console.log(e);
    }

=======
  async function saveCio(id: number) {
    loadingStore.isLoading = true;
    const js = { id: id };
    try {
      const ress = await CheckInOuts.saveCio(js);
    } catch (e) {
      console.log(e);
    }
>>>>>>> f6622329bb88fd98285a08fd886cd617a1cc4ac4
    loadingStore.isLoading = false;
    await getCio();
  }

  return { cio, getCio, saveCio, check, btn };
});
