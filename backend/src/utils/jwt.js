import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// Generate JWT access token
export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
    },
    env.JWT_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
      issuer: "shopsphere-api",
      audience: "shopsphere-client",
    }
  );
};

// Verify JWT access token
export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.JWT_SECRET, {
    issuer: "shopsphere-api",
    audience: "shopsphere-client",
  });
};
