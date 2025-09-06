import { Request, Response } from "express";

// تسجيل الدخول
export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;

  // هنا تقدر تضيفي التحقق من قاعدة البيانات لاحقًا
  if (email === "test@test.com" && password === "123456") {
    return res.json({ message: "✅ Login successful", token: "fake-jwt-token" });
  }

  res.status(401).json({ message: "❌ Invalid credentials" });
};

// تسجيل مستخدم جديد
export const register = (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  // هنا ممكن تخزني المستخدم بقاعدة البيانات لاحقًا
  return res.json({
    message: "✅ User registered successfully",
    user: { name, email },
  });
};
