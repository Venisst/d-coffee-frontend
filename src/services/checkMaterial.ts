import type CheckMaterislDetail from "@/types/CheckMaterialDetail";
import http from "./axios";
function getcheckMaterials() {
  return http.get("/check-material");
}

function getcheckMaterialsById() {
  return http.get("/check-material/:id");
}
function savecheckMaterial(checkMaterislDetail: CheckMaterislDetail) {
  return http.post("/check-material", checkMaterislDetail);
}

function updatecheckMaterial(
  cmd_id: number,
  checkMaterislDetail: CheckMaterislDetail
) {
  return http.patch(`/check-material/${cmd_id}`, checkMaterislDetail);
}

function deletecheckMaterial(cmd_id: number) {
  return http.delete(`/check-material/${cmd_id}`);
}

export default {
  getcheckMaterials,
  getcheckMaterialsById,
  savecheckMaterial,
  updatecheckMaterial,
  deletecheckMaterial,
};
