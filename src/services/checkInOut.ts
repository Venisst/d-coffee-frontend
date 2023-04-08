import type CheckInOut from "@/types/CheckInOut";
import http from "./axios";
function getCio() {
  return http.get("/check-in-out");
}

function saveCio(Cio: CheckInOut) {
  console.log(Cio);
<<<<<<< HEAD
=======

>>>>>>> f6622329bb88fd98285a08fd886cd617a1cc4ac4
  return http.post("/check-in-out", Cio);
}

function updateCio(id: number, Cio: CheckInOut) {
  return http.patch(`/check-in-out/${id}`, Cio);
}

function check(email: string) {
  console.log(email);
  return http.get(`/check-in-out/check/${email}`);
}
export default { getCio, saveCio, updateCio, check };
