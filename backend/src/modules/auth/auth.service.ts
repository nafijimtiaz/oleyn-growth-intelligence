import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../../config/env";
import { User, IUser } from "./user.model";
import { UnauthorizedError, ValidationError } from "../../shared/errors";
import type { StringValue } from "ms";

function signToken(userId: string) {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as StringValue,
  };

  return jwt.sign({ id: userId }, env.JWT_SECRET, options);
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const token = signToken(user._id.toString());

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export async function getMe(userId: string) {
  const user = await User.findById(userId);
  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function createDemoUser() {
  const existing = await User.findOne({ email: "demo@oleyn.ai" });
  if (existing) return existing;

  const user = await User.create({
    name: "Demo User",
    email: "demo@oleyn.ai",
    password: "demo1234",
    role: "user",
  });

  return user;
}