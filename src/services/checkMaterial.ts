import type CheckMaterislDetail from "@/types/CheckMaterialDetail";
import http from "./axios";
function getcheckMaterials() {
  return http.get("/check-material-details");
}

function getcheckMaterialsById() {
  return http.get("/check-material-details/:id");
}
function savecheckMaterial(checkMaterislDetail: CheckMaterislDetail) {
  return http.post("/check-material-details", checkMaterislDetail);
}

function updatecheckMaterial(
  cmd_id: number,
  checkMaterislDetail: CheckMaterislDetail
) {
  return http.patch(`/check-material-details/${cmd_id}`, checkMaterislDetail);
}

function deletecheckMaterial(cmd_id: number) {
  return http.delete(`/check-material-details/${cmd_id}`);
}

export default {
  getcheckMaterials,
  getcheckMaterialsById,
  savecheckMaterial,
  updatecheckMaterial,
  deletecheckMaterial,
};
