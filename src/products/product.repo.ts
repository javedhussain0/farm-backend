import { pool } from "../config/db";

export async function queryProducts(params: any) {
  const sql = `
    SELECT * FROM products
    WHERE price BETWEEN ? AND ?
      AND category LIKE ?
      AND (name LIKE ? OR description LIKE ?)
      AND id > ?
    ORDER BY ?? ${params.order === "desc" ? "DESC" : "ASC"}
    LIMIT ?
  `;

  const [rows] = await pool.execute(sql, [
    params.minPrice,
    params.maxPrice,
    `%${params.category || ""}%`,
    `%${params.search || ""}%`,
    `%${params.search || ""}%`,
    params.cursor || 0,
    params.sort || "id",
    Number(params.limit || 20)
  ]);

  return rows;
}
