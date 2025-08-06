export class UpdateUserModel {
  constructor(user: { name?: string; order?: number }) {
    this.name = user.name;
    this.order = user.order;
  }
  name?: string;
  order?: number;
}
