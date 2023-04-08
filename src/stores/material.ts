import type Material from "@/types/Material";
import { defineStore } from "pinia";
import { ref, watch } from "vue";
import materialService from "@/services/material";

export const useMaterialStore = defineStore("Material", () => {
  const navDraw = ref(false);
  const materials = ref<Material[]>([]);
  const editMaterial = ref<Material>({
    mat_name: "",
    mat_min_quantity: 0,
    mat_quantity: 0,
    mat_unit: "",
    mat_price_per_unit: 0,
  });

  //watch เมื่อค่า dialog มีการเปลี่ยนแปลง และเก็บค่าลงใน editMaterial
  watch(navDraw, (newNav, oldNav) => {
    if (!newNav) {
      editMaterial.value = {
        mat_name: "",
        mat_min_quantity: 0,
        mat_quantity: 0,
        mat_unit: "",
        mat_price_per_unit: 0,
      };
    }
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

  async function saveMaterial() {
    //save เข้า db ใหม่
    try {
      if (editMaterial.value.mat_id) {
        const res = await materialService.updateMaterial(
          editMaterial.value.mat_id,
          editMaterial.value
        );
      } else {
        const res = await materialService.saveMaterial(editMaterial.value);
      }

      navDraw.value = false;
      await getMaterials(); //เพื่อให้updateตัวเอง
    } catch (e) {
      console.log(e);
    }
  }
  async function deleteMaterial(mat_id: number) {
    try {
      const res = await materialService.deleteMaterial(mat_id);
      await getMaterials(); //เพื่อให้updateตัวเอง
    } catch (e) {
      console.log(e);
    }
  }

  function fixMaterial(material: Material) {
    //edit ที่มีอยู่แล้ว ที่btnEdit
    editMaterial.value = material;
    navDraw.value = true;
  }

  return {
    materials,
    getMaterials,
    navDraw,
    saveMaterial,
    editMaterial,
    fixMaterial,
    deleteMaterial,
  };
});
