export default interface Employee {
  no?: number;
  id: string;
  name: string;
  address: string;
  tel: string;
  email: string;
  position: string;
  wage: number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
