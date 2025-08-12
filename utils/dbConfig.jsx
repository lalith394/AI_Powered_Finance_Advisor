import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

// Initialize the Neon client with the connection string from your environment variables
const sql = neon('postgresql://fmanager_owner:Nm2oGli7OUDR@ep-odd-recipe-a59ym8xa.us-east-2.aws.neon.tech/Expenses-Tracker?sslmode=require');

// Initialize Drizzle ORM with the Neon client
const db = drizzle({
  client: sql, // Pass the Neon client to Drizzle
});
export default db;
