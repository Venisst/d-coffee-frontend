import type Customer from "./Customer";
import type OrderItem from "./OrderItem";

export default interface Order {
  id?: number;
  amount?: number;
  total?: number;
  customer?: Customer;
  createdDate?: Date;
  updatedDate?: Date;
  deletedDate?: Date;

  userId?: number;
  storeId?: number;
  orderItems?: OrderItem[];
}
