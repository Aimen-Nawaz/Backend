import pool from "../db/db.ts"
import type { Cake, QueryParam } from "./schema.ts";

export const fetchProducts = async (query: QueryParam) => {
  let sql = `SELECT * FROM products`;
  const values: any[] = [];

  if (query.category) {
    sql += ` WHERE category = $1`;
    values.push(query.category);
  }

  if (query.orderby) {
    sql += ` ORDER BY ${query.orderby} ${query.order || "ASC"}`;
  }

  const result = await pool.query(sql, values);

  return result.rows;
};

export const fetchProduct = async (id: string) => {
  const result = await pool.query(
    `SELECT * FROM products WHERE id=$1`,
    [id]
  );

  return result.rows[0];
};

export const addProduct = async (cake: Cake) => {
  const query = `
  INSERT INTO products (name, price, excerpt, description, rating, category, flavours, sizes, image)
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
  RETURNING *`;

  const values = [
    cake.name,
    cake.price,
    cake.excerpt,
    cake.description,
    cake.rating,
    cake.category,
    cake.flavours,
    cake.sizes,
    cake.image ?? null,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};



export const deleteProduct = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM products WHERE id=$1 RETURNING *`,
    [id]
  );

  return result.rows[0];
};

export const patchProduct = async (
  id: string,
  cake: Partial<Cake>
) => {
  const query = `
    UPDATE products
    SET
      name = COALESCE($1, name),
      price = COALESCE($2, price),
      excerpt = COALESCE($3, excerpt),
      description = COALESCE($4, description),
      rating = COALESCE($5, rating),
      category = COALESCE($6, category),
      flavours = COALESCE($7, flavours),
      sizes = COALESCE($8, sizes),
      image = COALESCE($9, image)
    WHERE id = $10
    RETURNING *;
  `;

  const values = [
    cake.name,
    cake.price,
    cake.excerpt,
    cake.description,
    cake.rating,
    cake.category,
    cake.flavours,
    cake.sizes,
    cake.image,
    id,
  ];
console.log("ID:", id);
console.log("VALUES:", values);
  const result = await pool.query(query, values);

  return result.rows[0];
};