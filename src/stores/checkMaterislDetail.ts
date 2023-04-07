import type Material from "@/types/Material";
import { defineStore } from "pinia";
import { computed, ref, type Ref } from "vue";
import { useMaterialStore } from "./material";
import type CheckMaterialDetail from "@/types/CheckMaterialDetail";
import checkMaterialService from "@/services/checkMaterial";

export const useCheckMaterialStore = defineStore("checkMaterial", () => {
  const navDrawCheckMat = ref(false);
  const dialog = ref(false);
  const materialSrote = useMaterialStore();
  const checkMaterialDetail = ref<CheckMaterialDetail[]>([]);
  const material = ref<Material[]>([]);
  const editCheckMaterial = ref<CheckMaterialDetail>({
    cmd_name: "",
    cmd_qty_last: 0,
    cmd_qty_remain: 0,
    cmd_qty_expire: 0,
  });

  //แสดง list ทั้งหมดที่มีการตรวจสอบแล้ว
  async function getCheckMaterials() {
    try {
      const res = await checkMaterialService.getcheckMaterials();
      checkMaterialDetail.value = res.data;
      console.log(checkMaterialDetail);
    } catch (e) {
      console.log(e);
    }
  }

  return {
    getCheckMaterials,
    navDrawCheckMat,
    checkMaterialDetail,
    editCheckMaterial,
    dialog,
  };
});
