import type { NextFunction, Response, Request, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

export interface CustomRequest extends Request {
    user?:  JwtPayload| string
}

export const verifyToken: RequestHandler = (
    req,
    res,
    next
) => {
    const secret = process.env.JWT_SECRET as string

    const token = req.cookies.access_token


    try {
        const decoded = jwt.verify(token, secret);
        (req as CustomRequest).user = decoded;
        next();
    } catch (error) {
        res.status(403).json({ message: "access denied", error: error })
    }
}