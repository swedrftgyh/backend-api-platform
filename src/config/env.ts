import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  JWT_SECRET: process.env.JWT_SECRET || "default_secret",
  PORT: process.env.PORT || "5000"
};
