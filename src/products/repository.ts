import pool from "../db/db.ts"
import type { Cake, QueryParam } from "./schema.ts";
import { prisma } from "../../lib/prisma.ts"


export const fetchProducts = async (query: QueryParam) => {
  try{
    const where =query.category
    ?{
      category:query.category
    }
    :undefined
    const total= await prisma.products.count({
      where,
    });
  const products=await prisma.products.findMany({
    where,

               orderBy: query.orderby
                ? {
                      [query.orderby]:
                          query.order === "DESC" ? "DESC" : "ASC",
                  }
                : {
                      name: "asc",
                  },

            skip: query.skip ?? 0,
            take: query.limit,
        });

        return {
            total,
            products,
        };
    } catch (e: any) {
        console.log("Error fetching products:", e);
        throw new Error(e.message);
    }
};




export const fetchProduct = async (id: string) => {
  try {
        const result = await prisma.products.findUnique({
            where: {
                id: id,
            },
        });

        return result;
    } catch (e: any) {
        console.log("Error fetching product:", e);
        throw new Error(e.message);
    }
};



export const addProduct = async (cake: Cake) => {
 
 try {
  console.log("PRODUCT DATA:", cake);

        const result = await prisma.products.create({
   data: {
   name: cake.name,
   price: cake.price,
    excerpt:cake.excerpt,
    description:cake.description,
    rating:cake.rating,
    category:cake.category,
    flavours:cake.flavours,
    sizes:cake.sizes,
    image:cake.image ?? null,
   }
  });
    return result;

    } catch (e: any) {
        console.log("Error adding product:", e);
        throw new Error(e.message);
    }
};





export const deleteProduct = async (id: string) => {
try {
        const result = await prisma.products.delete({
            where: {
                id: id,
            },
        });

        return result;
    } catch (e: any) {
        console.log("Error deleting product:", e);
        throw new Error(e.message);
    }
};

export const patchProduct = async (
  id: string,
  cake: Partial<Cake>
) => {
  try {
        const result = await prisma.products.update({
            where: {
                id: id,
            },
            data: {
                ...(cake.name !== undefined && {
                    name: cake.name,
                }),

                ...(cake.price !== undefined && {
                    price: cake.price,
                }),

                ...(cake.excerpt !== undefined && {
                    excerpt: cake.excerpt,
                }),

                ...(cake.description !== undefined && {
                    description: cake.description,
                }),

                ...(cake.rating !== undefined && {
                    rating: cake.rating,
                }),

                ...(cake.category !== undefined && {
                    category: cake.category,
                }),

                ...(cake.flavours !== undefined && {
                    flavours: cake.flavours,
                }),

                ...(cake.sizes !== undefined && {
                    sizes: cake.sizes,
                }),

                ...(cake.image !== undefined && {
                    image: cake.image,
                }),
            },
        });

        return result;
    } catch (e: any) {
        console.log("Error patching product:", e);
        throw new Error(e.message);
    }
};
