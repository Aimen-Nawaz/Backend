import type { UUID } from "node:crypto";

export interface User {
    name: string,
    email: string,
    password: string
}
export interface QueryParam {
    orderby?: "ASC" | "DESC";
}

export interface UserRes extends User {
    id: UUID
}

