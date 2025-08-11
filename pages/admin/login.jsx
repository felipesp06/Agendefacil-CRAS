'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()

    const ADMIN_USER = "CRAS-2025"
    const ADMIN_PASS = "atendimento@2025"

    if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem('admin_session', 'true')
      router.push('/admin')
    } else {
      setMsg('Credenciais inválidas!')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-salinas-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Login Funcionário</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="Usuário" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <input 
            type="password" 
            placeholder="Senha" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <button 
            type="submit" 
            className="w-full bg-salinas-700 text-white py-2 px-4 rounded hover:bg-salinas-800 transition"
          >
            Entrar
          </button>
        </form>
        {msg && <p className="mt-4 text-red-600 text-center">{msg}</p>}
      </div>
    </div>
  )
}
