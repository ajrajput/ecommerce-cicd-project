import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.ts";
import { env } from "./env.js";

// Parse database connection URL
const databaseUrl = new URL(env.DATABASE_URL);

// Configure MySQL adapter
const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: decodeURIComponent(
    databaseUrl.pathname.replace(/^\//, "")
  ),
  connectionLimit: 5,
});

// Prisma Client singleton
export const prisma = new PrismaClient({
  adapter,
});

// Connect to MySQL
export const connectDatabase = async () => {
  try {
    await prisma.$connect();
    console.log("MySQL database connected successfully");
  } catch (error) {
    console.error("MySQL database connection failed:", error);
    throw error;
  }
};

// Disconnect Prisma Client
export const disconnectDatabase = async () => {
  await prisma.$disconnect();
  console.log("MySQL database disconnected");
};
