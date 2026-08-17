import { type Request, type Response } from "express";
import { addUser, fetchUser, fetchUsers, updateUser as updateUserRepo, deleteUser as deleteUserRepo, patchUser as patchUserRepo } from "./repository.ts";
import type { UUID } from "node:crypto";



export const getUsers = async (req: Request, res: Response) => {
    try {
        const { orderby } = req.query
        // normalize and validate query param to match repository type
        let order: "asc" | "desc" | undefined = undefined
        if (typeof orderby === "string") {
            const low = orderby.toLocaleLowerCase()
            if (low === "asc" || low === "desc") order = low as "asc" | "desc"
        }
        const users = await fetchUsers({ orderby: order })
        res.status(200).json({ message: "Fetch all users Succesfully", data: users })
    } catch (e: any) {
        console.error("error fetcing users", e)
        return res.status(500).json({ error: e.message ?? "Internal server error" })
    }
}
export const getUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        console.log("id", id)
        const user = await fetchUser(id as string)
        if (!user) {
            return res.status(404).json({ message: "user does not exist" })
        }
        res.status(200).json({ message: "User Data Fetch", data: user })
    } catch (e: any) {
        console.error("error fetcing user", e)
        return res.status(500).json({ error: e.message ?? "Internal server error" })
    }
}

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        console.log(req.query);

        const user = await addUser({
            name: name as string,
            email: email as string,
            password: password as string,
        });
        return res.status(201).json({ message: "User created successfully" })
    } catch (e: any) {
        console.error("error adding user", e)
        return res.status(500).json({ error: e.message ?? "Internal server error" })
    }
}
export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        console.log("ID:", id);
        console.log("BODY:", req.body);

        const user = await updateUserRepo(id as string, req.body);

        if (!user) {
            return res.status(404).json({ message: "user does not exist" })
        }

        console.log("UPDATED USER:", user);

        res.status(200).json({
            message: "User Updated Successfully",
            data: user
        });
    } catch (e: any) {
        console.error("error updating user", e);
        res.status(500).json({
            error: e.message ?? "Internal server error"
        });
    }

};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id as UUID)) {
            return res.status(400).json({ error: "Invalid user id" });
        }

        console.log("DELETE ID:", id);

        const user = await deleteUserRepo(id as UUID);

        if (!user) {
            return res.status(404).json({ message: "user does not exist" });
        }

        return res.status(200).json({ message: "user deleted succesfully" });
    } catch (e: any) {
        console.error("error deleting user", e);

        return res.status(500).json({
            error: e.message ?? "Internal server error"
        });
    }
};


export const patchUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await patchUserRepo(id as UUID, req.body);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            data: user,
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};