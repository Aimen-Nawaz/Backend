import type { UUID } from "node:crypto"
import pool from "../db/db.ts"
import type { QueryParam, User, UserRes } from "./schema.ts"




export const fetchUsers = async (queryParam: QueryParam) => {
    const query = `SELECT id, name, email FROM users ORDER BY name ${queryParam.orderby ?? 'ASC'}`
    try {
        const result = await pool.query<UserRes>(query)
        return result.rows
    }
    catch (e: any) {
        console.log("error fetching Users", e)
        throw new Error(e)
    }
}
export const addUser = async (body: User, queryParam?: QueryParam) => {
    const query = `INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email`
    const values = [body.name, body.email, body.password]
    try {
        const result = await pool.query<User>(query, values)
        return result.rows[0]
    }
    catch (e: any) {
        console.log("error adding user", e)
        throw new Error(e.message)
    }
}
export const fetchUser = async (id: string) => {
    const query = `SELECT id, name, email FROM users WHERE id = $1`
    try {
        const result = await pool.query<UserRes>(query, [id])
        return result.rows[0]
    }
    catch (e: any) {
        console.log("error fetching Users", e)
        throw new Error(e)
    }
}
export const fetchUserByEmail = async (email: string) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query<UserRes>(query, [email]);

    return result.rows[0];
};
export const updateUser = async (id: string, data: User) => {
    const query = `UPDATE users
    SET name = $1,
    email = $2
    WHERE id = $3
    RETURNING id, name, email`

    const values = [data.name, data.email, id]

    try {
        const result = await pool.query<UserRes>(query, values)
        return result.rows[0]
    }
    catch (e: any) {
        console.log("error updating user", e)
        throw new Error(e)
    }
}

export const deleteUser = async (id: UUID) => {
    const query = `
    DELETE FROM users
    WHERE id = $1
    RETURNING id, name, email`;

    try {
        const result = await pool.query(query, [id]);
        return result.rows[0]
    } catch (e: any) {
        console.log("error deleting user", e);
        throw new Error(e);
    }
};

export const patchUser = async (id: UUID, data: Partial<User>) => {
    const query = `
    UPDATE users
    SET
      name = COALESCE($1, name),
      email = COALESCE($2, email),
      password = COALESCE($3, password)
    WHERE id = $4
    RETURNING id, name, email;
  `;

    const values = [
        data.name ?? null,
        data.email ?? null,
        data.password ?? null,
        id,
    ];

    try {
        const result = await pool.query<User>(query, values);
        return result.rows[0];
    } catch (e: any) {
        console.log("error patching user", e);
        throw new Error(e);
    }
};