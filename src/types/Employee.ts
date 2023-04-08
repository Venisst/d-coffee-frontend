import type User from "./User";

export default interface Employee {
  id?: number;
  name: string;
  address: string;
  tel: string;
  email: string;
  position: string;
  password: string;
  wage: number;
  userId?: number;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
