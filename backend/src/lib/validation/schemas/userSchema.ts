import Joi from "joi";
import type { Request, Response, NextFunction } from "express";
import { validate } from "../validation.js";

const createUserSchema = Joi.object({
  name: Joi.string().required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string(),
  order: Joi.number().optional(),
  isChecked: Joi.boolean().optional(),
});

export async function validateCreateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  await validate(req, res, next, createUserSchema);
}

export async function validateUpdateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  await validate(req, res, next, updateUserSchema);
}
