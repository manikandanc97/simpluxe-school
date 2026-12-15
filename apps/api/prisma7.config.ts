import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Use DIRECT_URL (Session pooler / privileged migrator) for Prisma CLI migrations;
    // falls back to DATABASE_URL when DIRECT_URL is not set.
    url: process.env.DIRECT_URL || env("DATABASE_URL"),
  },
});