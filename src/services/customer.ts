import type Customer from "@/types/Customer";
import http from "./axios";
function getCustomers() {
  return http.get("/customers");
}

function getCustomers_info() {
  return http.get("/report/customer");
}

function saveCustomer(customer: Customer) {
  return http.post("/customers", customer);
}

function updateCustomer(id: number, customer: Customer) {
  return http.patch(`/customers/${id}`, customer);
}

function deleteCustomer(id: number) {
  return http.delete(`/customers/${id}`);
}

<<<<<<< HEAD
export default { getCustomers, saveCustomer, updateCustomer, deleteCustomer,getCustomers_info };
=======
// const findCustomer=(tel:string)=>{
//   return http.get(`/customer/`)
// }

export default { getCustomers, saveCustomer, updateCustomer, deleteCustomer };
>>>>>>> 1f6c579c725651a3c4d2f5965eae715ef7f6c245
