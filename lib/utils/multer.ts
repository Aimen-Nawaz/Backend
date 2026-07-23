import type { Request } from "express";
import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req:Request, file, cb) {
        cb(null, `uploads/${req.body.category.trim().toLowerCase()}`);
    },
    filename: function (req: Request, file, cb) {
        cb(null, file.originalname);
    },
});

export const upload = multer({ storage: storage });