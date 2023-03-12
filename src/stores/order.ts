import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";
import type OrderItem from "@/types/OrderItem";
import type Product from "@/types/Product";
import type Order from "@/types/Order";
import OrderService from "@/services/order";
export const useOrderStore = defineStore("Order", () => {
  const OrderItem = ref<OrderItem[]>([]);
  const OrderView = ref<OrderItem[]>([]);
  const dialog = ref(false);
  const member = ref();
  const model = ref(false);
  const orderList = ref<{ product: Product; amount: number; sum: number }[]>(
    []
  );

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
    for (let i = 0; i < orderList.value.length; i++) {
      sum = sum + orderList.value[i].amount;
    }
    return sum;
  });

  const sumPrice = computed(() => {
    let sum = 0;
    for (let i = 0; i < orderList.value.length; i++) {
      sum = sum + orderList.value[i].sum;
    }
    return sum;
  });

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
  };
});
