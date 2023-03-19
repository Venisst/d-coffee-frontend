import type Employee from "@/types/Employee";
import http from "./axios";
function getEmployees() {
  return http.get("/employee");
}

function saveEmployee(employee: Employee & { files: File[] }) {
  const formData = new FormData();
  formData.append("name", employee.name);
  formData.append("tel", employee.tel);
  formData.append("email", employee.email);
  formData.append("address", employee.address);
  formData.append("position", employee.position);
  formData.append("", employee.position);
  formData.append("file", employee.files[0]);
  return http.post("/employee", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

function updateEmployee(id: number, employee: Employee) {
  return http.patch(`/employee/${id}`, employee);
}

function deleteEmployee(id: number) {
  return http.delete(`/employee/${id}`);
}

export default { getEmployees, saveEmployee, updateEmployee, deleteEmployee };
