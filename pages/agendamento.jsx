'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { validateCPF } from '../utils/validateCPF'

const SERVICES = [
  { id: 'paif', title: 'PAIF - Acompanhamento Familiar'},
  { id: 'scfv', title: 'SCFV - Convivência e Fortalecimento de Vínculos'},
]

export default function AgendamentoPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [service, setService] = useState(SERVICES[0].id)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('08:00')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    const u = sessionStorage.getItem('cras_user')
    if (u) {
      const parsed = JSON.parse(u)
      if (validateCPF(parsed.cpf)) {
        setUser(parsed)
      } else {
        setMsg('CPF do usuário inválido, refaça o cadastro.')
      }
    } else {
      router.push('/login')
    }
  }, [router])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!user) {
      setMsg('Faça login antes de agendar.')
      return
    }

    const agendamento = {
      id: Date.now(),
      createdAt: new Date(),
      user,
      service,
      date,
      time,
      status: 'pendente'
    }

    const agendamentos = JSON.parse(localStorage.getItem('cras_agendamentos') || '[]')
    agendamentos.push(agendamento)
    localStorage.setItem('cras_agendamentos', JSON.stringify(agendamentos))

    setMsg('Agendamento realizado com sucesso!')
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-salinas-50 font-semibold text-xl mb-2">Agendamento de Serviços</h1>
      {user && <p className="text-salinas-50 font-bold text-2xl mb-4">Olá, {user.name} {user.lastname} !</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <select value={service} onChange={(e) => setService(e.target.value)} className="w-full p-2 border rounded">
          {SERVICES.map(s => (
            <option key={s.id} value={s.id}>{s.title}</option>
          ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 border rounded" required />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} min="08:00" max="17:00" step="1800" className="w-full p-2 border rounded" required />

        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          Confirmar Agendamento
        </button>
      </form>

      {msg && <p className="mt-4 p-3 bg-green-100 text-green-800 rounded">{msg}</p>}
    </div>
  )
}
