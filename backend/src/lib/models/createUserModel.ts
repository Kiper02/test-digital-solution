export class CreateUserModel {
  constructor(user: { name: string }) {
    this.name = user.name;
  }
  name: string;
}
