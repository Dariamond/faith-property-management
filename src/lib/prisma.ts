import { PrismaClient } from "@prisma/client";

/**
 * Prisma client singleton.
 *
 * `isDbConfigured` lets the app render and build even before a Supabase
 * database is connected: data-fetching code falls back to seed data and
 * form submissions degrade gracefully when DATABASE_URL is not set.
 */
export const isDbConfigured = Boolean(process.env.DATABASE_URL);

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
