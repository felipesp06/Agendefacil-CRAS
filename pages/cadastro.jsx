'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { validateCPF } from '../utils/validateCPF'

export default function CadastroPage() {
  const [form, setForm] = useState({ 
    name: '', lastname: '', street: '', district: '', cpf: '', birth: '' 
  })
  const [msg, setMsg] = useState('')
  const router = useRouter()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateCPF(form.cpf)) {
      setMsg('CPF inválido! Verifique e tente novamente.')
      return
    }

    const users = JSON.parse(localStorage.getItem('cras_users') || '[]')
    users.push(form)
    localStorage.setItem('cras_users', JSON.stringify(users))
    sessionStorage.setItem('cras_user', JSON.stringify(form)) // Mantém logado

    setMsg('Cadastro realizado com sucesso! Redirecionando...')
    setTimeout(() => router.push('/agendamento'), 1500)
  }

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Cadastro de Usuário</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Nome" value={form.name} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="lastname" placeholder="Sobrenome" value={form.lastname} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="street" placeholder="Rua" value={form.street} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="district" placeholder="Bairro" value={form.district} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input type="date" name="birth" value={form.birth} onChange={handleChange} className="w-full p-2 border rounded" required />

        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          Cadastrar
        </button>
      </form>

      {msg && <div className="mt-4 p-3 bg-green-100 text-green-800 rounded">{msg}</div>}
    </div>
  )
}
