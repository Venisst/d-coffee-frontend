import type BillDetail from "./BillDetail";

export default interface Bill {
  id?: number;
  shop_name: string;

  // date: Date;

  // time: Date;

  total?: number;

  buy?: number;

  change?: number;

  employeeId?: number;

  billDetail?: BillDetail[];

  createDate?: Date;
  updateDate?: Date;
  deletedDate?: Date;
}
