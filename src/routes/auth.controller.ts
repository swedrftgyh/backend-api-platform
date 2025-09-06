import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken";

// ⚠️ للتبسيط، سنستخدم users داخل الذاكرة فقط (بدون قاعدة بيانات)
const users: { id: string; email: string; password: string }[] = [];

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now().toString(), email, password: hashed };
  users.push(newUser);
  res.json({ message: "User registered" });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid credentials" });

  const token = generateToken(user.id);
  res.json({ token });
};
