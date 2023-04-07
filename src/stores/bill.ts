import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";
import type Bill from "@/types/Bill";
import type BillDetail from "@/types/BillDetail";
import billService from "@/services/bill";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";

export const useBillStore = defineStore("Bill", () => {
  const Bill = ref<Bill[]>([]);
  const BillDetail = ref<
    {
      materialId: number;
      name: string;
      amount: number;
      price: number;
      total: number;
    }[]
  >([]);
  const navDraw = ref(false);
  const dialog = ref(false);
  const editedBill = ref<{
    materialId: number;
    name: string;
    amount: number;
    price: number;
    total: number;
  }>({ materialId: 0, name: "", amount: 0, price: 0, total: 0 });
  const loadingStore = useLoadingStore();
  const messageStore = useMessageStore();
  // const authStore = useAuthStore();
  const temp = ref();
  const billHeader = ref<Bill>({
    shop_name: "",
    total: 0,
    buy: 0,
    change: 0,
    employeeId: 0,
    billDetail: BillDetail.value,
  });

  watch(temp, (newTemp) => {
    if (newTemp) {
      editedBill.value = {
        materialId: temp.value.mat_id,
        name: temp.value.mat_name,
        amount: 0,
        price: 0,
        total: 0,
      };
    }
  });

  async function getBills() {
    try {
      const res = await billService.getBill();
      Bill.value = res.data;
    } catch (error) {
      console.log(error);
    }
  }
  async function addBill() {
    const index = BillDetail.value.findIndex(
      (item) => item.materialId == editedBill.value.materialId
    );
    if (index == -1) {
      BillDetail.value.push(editedBill.value);
    } else {
      BillDetail.value[index].amount = editedBill.value.amount;
      BillDetail.value[index].price = editedBill.value.price;
      BillDetail.value[index].total = editedBill.value.total;
    }
    editedBill.value = {
      materialId: 0,
      name: "",
      amount: 0,
      price: 0,
      total: 0,
    };
    temp.value = null;
  }

  async function saveBill() {
    try {
      const res = await billService.saveBill(billHeader.value);
    } catch (error) {
      console.log(error);
    }
  }
  async function editBill() {}

  async function deleteBill(item: BillDetail) {
    // const index = BillDetail.value.findIndex(
    //   (billDetail) => billDetail.materialId === item.materialId
    // );
    // if (BillDetail.value[index].amount > 1) {
    //   BillDetail.value[index].amount--;
    //   // Bill.value[index].amount--;
    //   // Bill.value[index].total =
    //   // Bill.value[index].amount * Bill.value[index].price!;
    // } else {
    //   btnRemoveBillDetail(item);
    // }
  }

  // function btnRemoveBillDetail(item: BillDetail) {
  //   const index = BillDetail.value.findIndex(
  //     (billDetail) => billDetail.materialId === item.materialId
  //   );
  //   BillDetail.value.splice(index, 1);
  //   BillDetail.value.splice(index, 1);
  // }

  return {
    Bill,
    getBills,
    addBill,
    deleteBill,
    navDraw,
    saveBill,
    editBill,
    editedBill,
    dialog,
    BillDetail,
    temp,
    billHeader,
  };
});
