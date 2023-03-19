import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useCheckInOut = defineStore("counter", () => {
  const x = ref();

  return { x };
});
