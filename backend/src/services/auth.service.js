
import bcrypt from "bcrypt";
import { prisma } from "../config/database.js";
import { generateAccessToken } from "../utils/jwt.js";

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
// Authenticate existing user
export const loginUser = async ({ email, password }) => {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  // Reject invalid email or password
  if (!user) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  // Compare password with stored hash
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  // Generate access token
  const accessToken = generateAccessToken(user);

  // Return safe user data and token
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
    accessToken,
  };
};
// Get authenticated user's profile
export const getUserProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  return user;
};
