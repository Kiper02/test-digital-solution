import { Router } from "express";
import {
  validateCreateUser,
  validateUpdateUser,
} from "../lib/validation/schemas/userSchema.js";
import userController from "../controllers/usersController.js";

const router = Router();
router.post("/", validateCreateUser, userController.create);

router.get("/", userController.getAll);

router.get("/:id", userController.findById);

router.put("/:id", validateUpdateUser, userController.update);

export default router;
