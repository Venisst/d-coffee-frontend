import type Product from "@/types/Product";
import http from "./axios";
function getProducts() {
  return http.get("/products");
}

function saveProduct(product: Product & { files: File[] }) {
  const formData = new FormData();
  formData.append("name", product.name);
  formData.append("price", `${product.price}`);
  formData.append("file", product.files[0]); //ดูจากpostman
  return http.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

function updateProduct(id: number, product: Product) {
  return http.patch(`/products/${id}`, product);
}

function deleteProduct(id: number) {
  return http.delete(`/products/${id}`);
}

export default { getProducts, saveProduct, updateProduct, deleteProduct };
