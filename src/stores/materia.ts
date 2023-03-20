import type Material from "@/types/Material";
import { defineStore } from "pinia";
import { ref, watch } from "vue";
import materialService from "@/services/material";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";

export const useMaterialStore = defineStore("Material", () => {
  const navDraw = ref(false);
  const materials = ref<Material[]>([]);
  const editedMaterial = ref<Material>({
    mat_name: "",
    mat_min_quantity: 0,
    mat_quantity: 0,
    mat_unit: "",
    mat_price_per_unit: 0,
  });

  //ดึงของที่อยู่ใน servers
  async function getMaterials() {
    try {
      const res = await materialService.getMaterials();
      materials.value = res.data;
      console.log(materials);
    } catch (e) {
      console.log(e);
    }
  }

  return { materials, getMaterials, editedMaterial, navDraw };
});
