import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import axios from "axios"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    accessToken: string
    user: {
      id: string
      email: string
      name?: string
      role: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string
    id: string
    email: string
    name?: string
    role: string
  }
}

type CustomToken = JWT & {
  accessToken: string
  id: string
  email: string
  name?: string
  role: string
}

type CustomUser = {
  id: string
  email: string
  name?: string
  role: string
  token: string
}

/**
 * NextAuth configuration using credentials-based authentication.
 * It performs login and profile retrieval via external API,
 * and propagates the token and user data through session and JWT.
 */
export default NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const loginRes = await axios.post(`${process.env.API_URL}/api/users/login`, {
            email: credentials?.email,
            password: credentials?.password,
          })

          const token = loginRes.data?.token
          if (!token) return null

          const profileRes = await axios.get(`${process.env.API_URL}/api/users/profile`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })

          const user = profileRes.data

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            token,
          }
        } catch (err) {
          console.error("Auth error:", err)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as CustomUser
        token.accessToken = u.token
        token.email = u.email
        token.name = u.name
        token.id = u.id
        token.role = u.role
      }
      return token
    },
    async session({ session, token }) {
      const t = token as CustomToken
      session.accessToken = t.accessToken
      session.user = {
        id: t.id,
        email: t.email,
        name: t.name,
        role: t.role,
      }
      return session
    },
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.NEXTAUTH_SECRET,
})
