import type { Request, Response, NextFunction } from "express";
import type { Schema } from "joi";

export async function validate(
  req: Request,
  res: Response,
  next: NextFunction,
  schema: Schema,
) {
  let data = req.body;

  if (!data) return res.status(400).send("Bad Request");

  try {
    const options = {
      errors: {
        wrap: {
          label: "",
        },
      },
    };

    let verifiedData = await schema.validateAsync(data, options);

    if (!verifiedData) return res.status(400).send("Bad Request");

    next();
  } catch (error) {
    return res
      .status(400)
      .json(
        error.details[0].message.charAt(0).toUpperCase() +
          error.details[0].message.slice(1),
      );
  }
}
