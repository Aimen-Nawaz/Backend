import type { Response } from "express";
import type { CustomRequest } from "../auth/middleware.ts";

import { addToWishlist, getWishlist, removeFromWishlist, getWishlistById, } from "../whishlist/repository.ts";
import type { UUID } from "crypto";



export const createWishlist = async (
    req: CustomRequest,
    res: Response
) => {
    try {
        const user = req.user;
        const { productId } = req.body;


        const userId =
            user && typeof user !== "string"
                ? (user as { userId: string }).userId
                : undefined;

        if (!user || typeof user === "string" || !userId) {
            return res.status(401).json({
                message: "User not authenticated. Please login and try again",
            });
        }

        if (!productId) {
            return res.status(400).json({
                message: "Product ID is required",
            });
        }



        const wishlist = await addToWishlist(userId, productId);

        return res.status(201).json(wishlist);
    } catch (error) {
         console.error("CREATE WISHLIST ERROR:", error);
        return res.status(500).json({
            message: "Failed to add product to wishlist",
            error,
        });
    }
};

export const getUserWishlist = async (
    req: CustomRequest,
    res: Response
) => {
    try {
        const user = req.user;

        const userId =
            user && typeof user !== "string"
                ? (user as { userId: string }).userId
                : undefined;

        if (!user || typeof user === "string" || !userId) {
            return res.status(401).json({
                message: "User not authenticated. Please login and try again",
            });
        }


        const wishlist = await getWishlist(userId);

        return res.status(200).json(wishlist);
    } catch (error) {
        return res.status(500).json({
            message: "Failed to get wishlist",
            error,
        });
    }
};

export const getUserWishlistById= async (
    req: CustomRequest,
    res: Response
) => {
    try {
        const user = req.user;
        const { id } = req.params;

        if (!user || typeof user === "string") {
            return res.status(401).json({
                message: "User not authenticated. Please login and try again",
            });
        }

        if (!id) {
            return res.status(400).json({
                message: "Wishlist ID is required",
            });
        }

        const wishlist = await getWishlistById(id as UUID);

        if (!wishlist) {
            return res.status(404).json({
                message: "Wishlist not found",
            });
        }

        return res.status(200).json(wishlist);

    } catch (e: any) {
        return res.status(500).json({
            message: "Failed to get wishlist",
            error: e.message,
        });
    }
};

export const deleteWishlist = async (
    req: CustomRequest,
    res: Response
) => {
    try {
        const user = req.user;
        const { id } = req.params;

        const userId =
            user && typeof user !== "string"
                ? (user as { userId: string }).userId
                : undefined;


        if (!user || typeof user === "string" || !userId) {
            return res.status(401).json({
                message: "User not authenticated. Please login and try again",
            });
        }


        if (!id) {
            return res.status(400).json({
                message: "Invalid request, please check and try again",
            });
        }

        const result = await removeFromWishlist(userId, id as UUID);

        return res.status(200).json({
            message: "Product removed from wishlist",
            result,
        });
    } catch (e: any) {
        return res.status(500).json({
            message: "Failed to remove wishlist",
            error: e.message,
        });
    }
};