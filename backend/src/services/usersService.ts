import type { CreateUserModel } from "../lib/models/createUserModel.js";
import prisma from "../lib/helpers/prisma.js";
import type { UpdateUserModel } from "../lib/models/updateUserModel";

class UserService {
  async create(user: CreateUserModel) {
    return prisma.user.create({ data: user });
  }

  async getAll(page: number, limit: number, name: string | undefined) {
    return prisma.user.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: {
        name: {
          contains: name?.toString() || "",
          mode: "insensitive",
        },
      },
    });
  }

  async findById(id: string) {
    return await prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  async findByOrder(order: number) {
    return await prisma.user.findFirst({
      where: {
        order,
      },
    });
  }

  async update(id, user: UpdateUserModel) {
    return await prisma.user.update({
      where: {
        id,
      },
      data: user,
    });
  }
}

const userService = new UserService();
export default userService;
