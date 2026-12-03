
import bcrypt from "bcrypt";
import { prisma } from "../config/database.js";

export const registerUser = async ({ name, email, password }) => {
  // Check whether email already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.status = 409;
    throw error;
  }

  // Hash password before saving
  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return user;
  } catch (error) {
    // Handle duplicate email race condition
    if (error.code === "P2002") {
      const conflictError = new Error("Email is already registered");
      conflictError.status = 409;
      throw conflictError;
    }

    throw error;
  }
};
