import type { Request, Response } from "express";
import { fetchProducts, fetchProduct, addProduct, deleteProduct, patchProduct as patchProductRepo } from "./repository.ts";

export const getProducts = async (req: Request, res: Response) => {
  try {
    console.log("Fetching cakes...");
    const response = await fetchProducts(req.query);

    res.status(200).json({
      message: "Cakes fetched successfully",
      data: response.products,
      limit: req.query.limit,
      skip: req.query.skip,
      total: response.total
    });
  } catch (error) {
    console.error("Error fetching cakes:", error);
    res.status(500).json(error);
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const cake = await fetchProduct(id);

    if (!cake) {
      return res.status(404).json({
        message: "Cake not found",
        data: cake
      });
    }

    res.status(200).json({ message: "product fetch succesfully", data: cake });
  } catch (error) {
    console.error("Error fetching cake:", error);
    res.status(500).json(error);
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {

    console.log("product data ==>", req.body)
    const data = req.body

    console.log("product image ==>", req.file)
    const file = req.file
    const path = file?.path ? file.path.replace(/\\/g, '/') : undefined;
    const cake = await addProduct({ image: path, ...data });


    res.status(201).json({
      message: "Cake created successfully",
      data: cake,
    });
  } catch (error) {
    console.error("Error creating cake:", error);
    res.status(500).json(error);
  }
};



export const removeProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const cake = await deleteProduct(id);

    if (!cake) {
      return res.status(404).json({
        message: "Cake not found",
      });
    }

    res.status(200).json({
      message: "Cake deleted successfully",
      data: cake,
    });
  } catch (error) {
    console.error("Error removing cake:", error);
    res.status(500).json(error);
  }
};
export const patchProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const file = req.file;
    const path = file?.path ? file.path.replace(/\\/g, '/') : undefined;
    const body = req.body ?? {};
    const updates = path ? { ...body, image: path } : body;

    if (!Object.keys(updates).length) {
      return res.status(400).json({ message: "Request body is required for patching a product." });
    }

    const cake = await patchProductRepo(id, updates);

    if (!cake) {
      return res.status(404).json({
        message: "Cake not found",
      });
    }

    res.status(200).json({
      message: "Cake patched successfully",
      data: cake,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};