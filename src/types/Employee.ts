export default interface Employee {
  id?: number;
  name: string;
  address: string;
  tel: string;
  email: string;
  position: string;
  age: number;

  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
