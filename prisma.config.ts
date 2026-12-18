import { defineConfig } from "prisma/config";
import * as dotenv from "dotenv";

// Prisma does not load .env itself when a config file is present.
dotenv.config();

// The connection URL stays in prisma/schema.prisma (`url = env("DATABASE_URL")`),
// which is where Prisma 6 reads it from.
export default defineConfig({});
