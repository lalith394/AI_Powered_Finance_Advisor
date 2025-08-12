import { config } from 'dotenv';
import { defineConfig } from "drizzle-kit";

config({ path: '.env' });

export default defineConfig({
  schema: "./utils/schema.jsx",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: 'postgresql://fmanager_owner:Nm2oGli7OUDR@ep-odd-recipe-a59ym8xa.us-east-2.aws.neon.tech/Expenses-Tracker?sslmode=require',
  },
});
