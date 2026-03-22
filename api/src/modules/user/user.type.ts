export type TypeUser = {
    id: string,
    name: string,
    password: string,
    email: string
}

export type CreateUserInput = {
    name: string,
    email: string,
    password: string
}

export type UpdateUserInput = Partial<
    Pick<TypeUser, "name" | "email" | "password">
>

