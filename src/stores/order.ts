import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";
import type OrderItem from "@/types/OrderItem";
import type Product from "@/types/Product";
import type Order from "@/types/Order";
import OrderService from "@/services/order";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";
import { useAuthStore } from "./auth";

export const useOrderStore = defineStore("Order", () => {
  const OrderItem = ref<OrderItem[]>([]);
  const OrderView = ref<OrderItem[]>([]);
  const loadingStore = useLoadingStore();
  const messageStore = useMessageStore();
  const authStore = useAuthStore();
  const dialog = ref(false);
  const member = ref();
  const model = ref(false);
  const orderList = ref<{ product: Product; amount: number; sum: number }[]>(
    []
  );
  const getUser = () => {
    const userString = localStorage.getItem("user");
    if (!userString) return null;
    const user = JSON.parse(userString ?? "");
    console.log(user);
  };

  watch(dialog, (newDialog) => {
    if (!newDialog) {
      model.value = false;
    }
  });

  function addNewOrderItem(item: Product) {
    const index = OrderItem.value.findIndex(
      (orderItems) => orderItems.productId === item.id
    );
    console.log(index);
    if (index === -1) {
      OrderView.value.push({
        productId: item.id!,
        product: item,
        price: item.price,
        amount: 1,
        total: item.price,
      });
      //
      OrderItem.value.push({ productId: item.id!, amount: 1 });
    } else {
      console.log(OrderItem);
      OrderItem.value[index].amount++;
      //
      OrderView.value[index].amount++;
      OrderView.value[index].total =
        OrderView.value[index].amount * OrderView.value[index].price!;
    }
  }

  function RemoveOrderItem(item: OrderItem) {
    const index = OrderItem.value.findIndex(
      (orderItems) => orderItems.productId === item.productId
    );
    if (OrderItem.value[index].amount > 1) {
      OrderItem.value[index].amount--;

      //
      OrderView.value[index].amount--;
      OrderView.value[index].total =
        OrderView.value[index].amount * OrderView.value[index].price!;
    } else {
      btnRemoveOrderItem(item);
    }
  }

  function btnRemoveOrderItem(item: OrderItem) {
    const index = OrderItem.value.findIndex(
      (orderItems) => orderItems.productId === item.productId
    );
    OrderItem.value.splice(index, 1);
    OrderView.value.splice(index, 1);
  }
  async function submitOrder(Id?: number) {
    const Order = ref<Order>({ userId: Id!, orderItems: OrderItem.value });
    const res = await OrderService.saveOrder(Order.value);

    OrderView.value = [];
    OrderItem.value = [];
    dialog.value = false;
  }

  const sumAmount = computed(() => {
    let sum = 0;
    for (let i = 0; i < OrderItem.value.length; i++) {
      sum = sum + OrderItem.value[i].amount;
    }
    return sum;
  });

  const sumPrice = computed(() => {
    let sum = 0;
    for (let i = 0; i < OrderView.value.length; i++) {
      const item = OrderView.value[i];
      sum += item.amount * item.price!;
    }
    return sum;
  });

  // async function openOrder() {
  //   loadingStore.isLoading = true;
  //   const user: { id: number } = authStore.getUser();

  //   loadingStore.isLoading = true;
  //   const orderItem = orderList.value.map(
  //     (item) =>
  //       <{ productId: number; amount: number }>{
  //         productId: item.product.id,
  //         amount: item.amount,
  //       }
  //   );
  //   const order = { userId: user.id, orderItem: orderItem };
  //   try {
  //     const res = await OrderService.saveOrder(order);

  //     dialog.value = false;
  //     await getOrders();
  //   } catch (e) {
  //     messageStore.showError("ไม่สามารถบันทึก Order ได้");
  //     console.log(e);
  //   }
  //   loadingStore.isLoading = false;
  // }

  return {
    OrderItem,
    addNewOrderItem,
    btnRemoveOrderItem,
    RemoveOrderItem,
    OrderView,
    submitOrder,
    dialog,
    member,
    model,
    sumPrice,
    sumAmount,
    orderList,
    getUser,
  };
});
function getOrders() {
  throw new Error("Function not implemented.");
}
