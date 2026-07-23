import { Router } from "express";
import { createUser, getUser, getUsers, updateUser, deleteUser ,patchUser } from "./contollers.ts";

const router = Router();

router.get("/:id", getUser);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

router.get("/", getUsers);

router.post("/", createUser);

router.patch("/:id", patchUser);

export default router