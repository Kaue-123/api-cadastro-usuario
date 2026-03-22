import { prisma } from "prisma/prisma";
import { CreateUserInput, TypeUser, UpdateUserInput } from "./user.type";

export class UserRepository {
    constructor() { }

    async create(data: CreateUserInput): Promise<TypeUser> {
        const createUser = prisma.user.create({
            data: {
                name: data.name,
                password: data.password,
                email: data.email,
            }
        });

        return createUser
    }

    async find(): Promise<TypeUser[]> {
        return prisma.user.findMany()
    }

    async findById(id: string): Promise<TypeUser | null> {
        return prisma.user.findUnique({
            where: { id: id }
        })
    }

    async update(id: string, data: UpdateUserInput): Promise<TypeUser> {
        return prisma.user.update({
            where: { id: id },
            data
        });
    }

    async delete(id: string): Promise<void> {
        await prisma.user.delete({
            where: { id: id }
        })
    }
}