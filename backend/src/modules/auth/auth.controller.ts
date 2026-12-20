import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth";
import * as authService from "./auth.service";
import { success } from "../../shared/apiResponse";

export async function login(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return success(res, result);
  } catch (error) {
    next(error);
  }
}

export async function me(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw new Error("User not attached");
    }
    const user = await authService.getMe(req.user.id);
    return success(res, user);
  } catch (error) {
    next(error);
  }
}