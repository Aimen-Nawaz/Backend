import type { UUID } from "node:crypto"
import type { QueryParam, User } from "./schema.ts"
import { prisma } from "../../lib/prisma.ts"




export const fetchUsers = async (queryParam: QueryParam) => {
    try {
        const result = await prisma.users.findMany({
            omit: { password: true },
            orderBy: { name: queryParam.orderby || 'asc' },
            include: { wishlist: true }

        });
        return result;
    }
    catch (e: any) {
        console.log("error fetching Users", e)
        throw new Error(e)
    }
}
export const addUser = async (body: User, queryParam?: QueryParam) => {

    try {
        const result = await prisma.users.create({
            data: {
                name: body.name,
                email: body.email,
                password: body.password,
            },
        })
        return result
    }
    catch (e: any) {
        console.log("error adding user", e)
        throw new Error(e.message)
    }
}
export const fetchUser = async (id: string) => {

    try {
        const result = await prisma.users.findUnique
            ({
                where: {
                    id: id,
                },
                omit: { password: true },
                include: {
                    // wishlist: true
                    wishlist: {
                        include: {
                            product: {
                                select:{
                                    name:true,
                                    id:true,
                                    price:true,
                                }
                            }
                        }
                    }
                }
            })
        return result
    }
    catch (e: any) {
        console.log("error fetching Users", e)
        throw new Error(e)
    }
}
export const fetchUserByEmail = async (email: string) => {


    const result = await prisma.users.findUnique({
        where: {
            email: email,
        },
    })

    return result;
};
export const updateUser = async (id: string, data: Omit<User, "password">) => {



    try {
        const result = await prisma.users.update({
            where: {
                id: id
            },
            data: data,
            omit: {
                password: true
            }
        })
        return result
    }
    catch (e: any) {
        console.log("error updating user", e)
        throw new Error(e)
    }
}

export const deleteUser = async (id: UUID) => {

    try {
        const result = await prisma.users.delete({
            where: {
                id: id
            }
        })
        return result
    } catch (e: any) {
        console.log("error deleting user", e);
        throw new Error(e);
    }
};

export const patchUser = async (id: UUID, data: Partial<User>) => {



    try {
        const result = await prisma.users.update({
            where: {
                id: id
            },
            data: data,
            omit: {
                password: true
            }
        })
        return result
    } catch (e: any) {
        console.log("error patching user", e);
        throw new Error(e);
    }
};