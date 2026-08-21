
import { prisma } from "../../lib/prisma.ts";
import { UsersScalarFieldEnum } from "../../generated/prisma/internal/prismaNamespace.ts";


export const addToWishlist = async (
  userId: string,
  productId: string
) => {
  try {
    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });

    if (existing) {
      return existing;
    }

    return await prisma.wishlist.create({
      data: {
        userId,
        productId,
      },
      include: {
        product: true,
      },
    });
  } catch (e: any) {
    console.error("ERROR ADDING WISHLIST:", e);
    throw new Error(e.message);
  }
};
export const getWishlist = async (userId: string) => {
    try {
        const result = await prisma.wishlist.findMany({
            where: {
                userId,
            },
            include: {
                product: true,
            },
        });

        return result;
    } catch (e: any) {
        console.log("error fetching wishlist", e);
        throw new Error(e.message);
    }
};

export const getWishlistById = async (id: string) => {
    try {
        const result = await prisma.wishlist.findUnique({
            where: {
                id,
            },
            include: {
                product: true,
            },
        });

        return result;
    } catch (e: any) {
        console.log("Error fetching wishlist by id:", e);
        throw new Error(e.message);
    }
};

export const removeFromWishlist = async (
  userId: string,
  productId: string
) => {
  try {
    const result = await prisma.wishlist.deleteMany({
      where: {
        userId,
        productId,
      },
    });

    return result;
  } catch (e: any) {
    console.log("Error removing wishlist:", e);
    throw new Error(e.message);
  }
};