import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load configuration variables from standard Next.js environment files
dotenv.config({ path: ".env.local" });

export default defineConfig({
  schema: ["./src/db/schema.ts", "./src/modules/blog/db/schema.ts"],
  out: "./src/db/migrations",
  dialect: "postgresql",
  schemaFilter: ['public'],
  dbCredentials: {
    url: process.env.DATABASE_URL || "",
  },
  verbose: true,
  strict: true,
});



// export default defineConfig({
//   schema: "./src/db/schema.ts",
//   out: "./src/db/migrations",
//   dialect: "postgresql",
//   dbCredentials: {
//     url: process.env.DATABASE_URL || "",
//   },
//   verbose: true,
//   strict: true,
// });
