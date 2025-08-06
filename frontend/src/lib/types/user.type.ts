import { IBase } from "./base.type";

export interface IUser extends IBase {
  name: string;
  order: number;
  isChecked: boolean;
}
