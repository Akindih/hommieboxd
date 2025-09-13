import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
    try {
        if (request.headers.get('content-type') !== 'application/json') {
            return NextResponse.json(
                { error: 'Must be JSON request' },
                { status: 400 }
            );
        }


        const body = await request.json()
        const { email, password, username: providedUsername } = body

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Missing fields' },
                { status: 400 }
            );
        }


        const exist = await db.user.findFirst({
            where: {
                OR: [
                    { email },
                    { username: providedUsername }
                ]
            }
        })

        if (exist) {
            return NextResponse.json(
                { error: exist.email === email ? 'Email already exists' : 'Username already exists' },
                { status: 400 }
            );
        }


        const hashedPassword = await bcrypt.hash(password, 10)

        let username: string
        if (providedUsername) {
            const usernameExists = await db.user.findUnique({
                where: { username: providedUsername }
            })

            if (usernameExists) {
                return new NextResponse(
                    JSON.stringify({ error: 'Username already exists' }),
                    {
                        status: 400,
                        headers: { 'Content-Type': 'application/json' }
                    }
                )
            }

            username = providedUsername
        } else {

            const baseUsername = email.split('@')[0]
            username = baseUsername
            let counter = 1

            while (await db.user.findUnique({ where: { username } })) {
                username = `${baseUsername}${counter}`
                counter++
            }
        }

        const user = await db.user.create({
            data: {
                username,
                password: hashedPassword,
                email
            }
        })

        const { password: _, ...userWithoutPassword } = user

        return new NextResponse(
            JSON.stringify(userWithoutPassword),
            {
                status: 201,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    } catch (error) {
        console.log('[REGISTER_ERROR]', error)
        return new NextResponse(
            JSON.stringify({ error: 'Internal Server Error' }),
            {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
}