import { CreateUserInput, TypeUser } from "./user.type";
import { UserRepository } from "./user.repository";
import bcrypt from 'bcrypt'

const SALT = Number(process.env.SALT_ROUNDS_PASSWORD)

export class UserSevice {
    constructor(
        private readonly userRepository: UserRepository
    ) { }
    async create(data: CreateUserInput): Promise<TypeUser> {
        const passwordHash = await bcrypt.hash(data.password, SALT)

        return this.userRepository.create({
            name: data.name,
            email: data.email,
            password: passwordHash
        });
    }

    async find(): Promise<TypeUser[]> {
        return await this.userRepository.find()
    }

    async findById(id: string): Promise<TypeUser> {
        return await this.userRepository.findById(id)
    }
}