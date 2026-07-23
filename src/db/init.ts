import pool from "./db.ts";

export const init = async () => {
  try {
    await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto;`);

    const query = `
      CREATE TABLE IF NOT EXISTS products (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) NOT NULL,
        price NUMERIC(10,2) NOT NULL,
        excerpt TEXT NOT NULL,
        description TEXT NOT NULL,
        rating INT NOT NULL,
        category VARCHAR(100) NOT NULL,
        flavours TEXT[] NOT NULL,
        sizes TEXT[] NOT NULL,
        image TEXT DEFAULT NULL
      );
    `;

    await pool.query(query);

    console.log("Table Created Successfully");
    return;
  } catch (error: any) {
    console.error("Error creating Cake Table", error);
    throw new Error(error.message);
  }
};