import jwt from "jsonwebtoken";
import { ENV } from "../config/env";

export function generateToken(userId: string) {
  return jwt.sign({ id: userId }, ENV.JWT_SECRET, { expiresIn: "1h" });
}
