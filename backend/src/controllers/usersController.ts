import { Request, Response, NextFunction } from "express";
import { catchAsync } from "../lib/helpers/catchAsync.js";
import { CreateUserModel } from "../lib/models/createUserModel.js";
import userService from "../services/usersService.js";
import { ApiError } from "../lib/utils/apiErrorUtil.js";
import { User } from "@prisma/client";

class UserController {
  static usersCache = new Map<string, User>();

  create = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const user = new CreateUserModel(req.body);

      const result = await userService.create(user);
      return res.status(200).json(result);
    },
  );

  getAll = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 20;
      const name = typeof req.query.name === "string" ? req.query.name : "";

      if (isNaN(page) || isNaN(limit)) {
        throw ApiError.badRequest("Invalid page or limit");
      }

      const result = await userService.getAll(page, limit, name);
      return res.status(200).json(result);
    },
  );

  findById = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const id = req.params.id;
      const result = await userService.findById(id);
      return res.status(200).json(result);
    },
  );

  update = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { id } = req.params;
      const body = req.body;

      let updatedUser = null;
      const currentUser: User = await userService.findById(id);
      if (body.order) {
        const targetUser: User = await userService.findByOrder(body.order);
        if (targetUser) {
          await userService.update(targetUser.id, {
            order: currentUser.order,
          });
        }

        updatedUser = await userService.update(id, {
          order: body.order,
        });
      } else {
        updatedUser = await userService.update(id, body);
      }

      return res.status(200).json(updatedUser);
    },
  );
}

const userController = new UserController();
export default userController;
