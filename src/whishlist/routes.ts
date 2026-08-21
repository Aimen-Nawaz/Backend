import { Router } from "express";

import {createWishlist, getUserWishlist, deleteWishlist, getUserWishlistById } from "../whishlist/controllers.ts";

import { verifyToken } from "../auth/middleware.ts";


const router = Router();

router.post("/", verifyToken, createWishlist);

router.get("/", verifyToken, getUserWishlist);

router.get("/:id", verifyToken,  getUserWishlistById);

router.delete("/:id", verifyToken, deleteWishlist);

export default router;