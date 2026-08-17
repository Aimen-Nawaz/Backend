import { Router } from "express";

import { getProduct, getProducts, createProduct, removeProduct, patchProduct } from "./controllers.ts";
import { upload } from "../../lib/utils/multer.ts";
import { verifyToken } from "../auth/middleware.ts";

const router = Router();

router.get("/", getProducts);
router.post("/", upload.single('image'), createProduct);

router.get("/:id", getProduct);

const handleMultipart = (req: any, res: any, next: any) => {
  const contentType = req.headers["content-type"] || "";
  if (contentType.includes("multipart/form-data")) {
    return upload.single("image")(req, res, next);
  }
  next();
};

router.patch("/:id", handleMultipart, patchProduct);
router.delete("/:id", verifyToken, removeProduct);

export default router;