import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { findUserByCpfAndBirth } from '../../../../lib/auth'

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        cpf: { label: 'CPF', type: 'text' },
        birth: { label: 'Data de nascimento', type: 'date' }
      },
      async authorize(credentials, req) {
        const user = findUserByCpfAndBirth(credentials.cpf, credentials.birth)
        if (user) {
          return { id: user.id, name: user.name + ' ' + user.lastname, cpf: user.cpf }
        }
        return null
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user
      return token
    },
    async session({ session, token }) {
      session.user = token.user
      return session
    }
  },
  pages: {
    signIn: '/login'
  }
})
