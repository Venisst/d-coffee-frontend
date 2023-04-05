import type Material from "./Material";

export default interface CheckMaterialDetail {
  material: Material;
  mat_min_quantity: Material;
  mat_quantity: Material;
  mat_unit: Material;
  cmd_id?: number;
  cmd_name: string;
  cmd_qty_last?: number;
  cmd_qty_remain: number;
  cmd_qty_expire: number;
}
