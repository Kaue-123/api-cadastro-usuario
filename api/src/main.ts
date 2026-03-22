import fastify from "fastify"
import { prisma } from "prisma/prisma" 

const main = async () => {
    const app = fastify({ logger: { level: "info" } })

    try {
        await prisma.$connect()
        const port = 3009
        app.listen({ port })
        console.log(`Server listening in port: ${ port }`)
    } catch (error) {
        console.error(`Failed to connect to API.`)
    }
}

main()
