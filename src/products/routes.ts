import { Router } from "express";

import { getProduct, getProducts, createProduct, removeProduct ,patchProduct} from "./controllers.ts";
import { upload } from "../../lib/utils/multer.ts";

const router = Router();

router.get("/", getProducts);
router.post("/", upload.single('image'), createProduct);

router.get("/:id", getProduct);

router.patch("/:id", patchProduct);
router.delete("/:id", removeProduct);

export default router;