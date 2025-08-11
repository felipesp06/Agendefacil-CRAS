'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [cpf, setCpf] = useState('')
  const [birth, setBirth] = useState('')
  const [msg, setMsg] = useState('')
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    const cpfFormatado = cpf.replace(/\D/g, '')
    const birthFormatada = birth.trim()
    const users = JSON.parse(localStorage.getItem('cras_users') || '[]')
    const usuarioEncontrado = users.find(u => u.cpf.replace(/\D/g, '') === cpfFormatado && u.birth.trim() === birthFormatada)

    if (!usuarioEncontrado) {
      setMsg('CPF ou data de nascimento inválidos.')
      return
    }

    sessionStorage.setItem('cras_user', JSON.stringify(usuarioEncontrado))
    setMsg('Login realizado! Redirecionando...')
    setTimeout(() => router.push('/agendamento'), 900)
  }

  return (
    <div className="max-w-lg mx-auto p-6 bg-white bg-opacity-90 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} className="w-full p-2 border rounded" required />
        <input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className="w-full p-2 border rounded" required />
        <button className="w-full bg-green-600 text-white py-2 rounded">Entrar</button>
      </form>

      {msg && <div className="mt-3 p-2 bg-yellow-100 text-yellow-800 rounded">{msg}</div>}
    </div>
  )
}
