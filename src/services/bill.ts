import type Bill from "@/types/Bill";
import type BillDetail from "@/types/BillDetail";
import http from "./axios";
function getBill() {
  return http.get("/bill");
}
function saveBill(Bill: Bill) {
  return http.post("/bill", Bill);
}
function updateBill(id: number, Bill: Bill) {
  return http.patch(`/bill/${id}`, Bill);
}
function deleteBill(item: BillDetail) {
  return http.delete(`/bill/${item}`);
}
export default { getBill, saveBill, updateBill, deleteBill };
