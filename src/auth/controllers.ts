import type { Request, Response } from "express";
import { addUser, fetchUserByEmail, patchUser } from "../users/repository.ts";
import bcrypt from "bcrypt";
import type { User } from "../users/schema.ts";
import { generateToken } from "../../lib/utils/jwt.ts";
import type { CustomRequest } from "./middleware.ts";
import type { UserPayload } from "./schema.ts";
import { access } from "node:fs";
import { error } from "node:console";
import type { UUID } from "node:crypto";

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Missing required fields" })
        }

        const existingUser = await fetchUserByEmail(email)

        if (existingUser) {
            return res.status(400).json({ message: "user already exist" })
        }
        const saltRounds = 10;

        const salt = bcrypt.genSaltSync(saltRounds);
        const hashedPassword = bcrypt.hashSync(password, salt);

        const user = await addUser({ name, email, password: hashedPassword });

        return res.status(201).json({ message: "User register successfully", data: user })

    } catch (e: any) {
        console.error("error registering user", e);

        return res.status(500).json({
            message: "Something went wrong",
            error: e.message
        });
    }
}


export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        const user = await fetchUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const verifiedCredentials = await bcrypt.compare(password, user.password)

        if (!verifiedCredentials) {
            return res.status(401).json({
                message: "Invalid credentials: wrong user email or password"
            });
        }
        const { password: _, ...data } = user
        const paylaod = {
            userId: data.id,
            email: data.email
        }
        const secret = process.env.JWT_SECRET as string
        const expireTime = process.env.EXPIRE_IN as number | undefined
        const expiresIn = expireTime && expireTime / 1000
        console.log("expinre time", expireTime, expiresIn)
        const token = generateToken(paylaod, secret, expiresIn)

        res.cookie("access_token", token, {
            httpOnly: true,
            maxAge: expireTime
        }
        )

        return res.status(200).json({
            message: "Login successful",
            data: data,
            token: token
        });
    } catch (e: any) {
        console.error("error at login user", e)

        return res.status(500).json({
            message: e.message,
            error: e
        });
    }
};

export const verifyEmail = async (req: Request, res: Response) => {
    try {

        const { email } = req.body

        const user = fetchUserByEmail(email)

        if (!user) {
            return res.status(403).json({ message: "Invalid credentail" })
        }

        return res.status(200).json({ message: "credential verfied." })
    } catch (e) {
        console.error("Error while verifying email", e)
        return res.status(500).json({ message: "Something went wrong", error: e })
    }
}

export const resetPassword = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        const user = await fetchUserByEmail(email)

        if (!user) {
            return res.status(403).json({ message: "Invalid credentials" })
        }
        const saltRounds = 10;

        const salt = bcrypt.genSaltSync(saltRounds);
        const hashedPassword = bcrypt.hashSync(password, salt);

        const result = await patchUser(user.id as UUID, { password: hashedPassword })

        return res.status(200).json({ message: "Password reset successfully" })
    } catch (e) {
        console.error("Error while reseting password", e)
        return res.status(500).json({ message: "Something went wrong", error: e })
    }
}