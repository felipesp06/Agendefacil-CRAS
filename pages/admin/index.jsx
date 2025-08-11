'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminPanel() {
  const [list, setList] = useState([])
  const [newUser, setNewUser] = useState({ name: '', lastname: '', cpf: '', birth: '' })
  const router = useRouter()

  useEffect(() => {
    if (!sessionStorage.getItem('admin_session')) {
      router.push('/admin/login')
      return
    }
    loadAgendamentos()
  }, [])

  function loadAgendamentos() {
    const data = JSON.parse(localStorage.getItem('cras_agendamentos') || '[]')
    data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    setList(data)
  }

  function updateStatus(id, status) {
    const data = JSON.parse(localStorage.getItem('cras_agendamentos') || '[]')
    const updated = data.map(item => item.id === id ? { ...item, status } : item)
    localStorage.setItem('cras_agendamentos', JSON.stringify(updated))
    setList(updated)
  }

  function handleCreateUser(e) {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('cras_users') || '[]')
    users.push(newUser)
    localStorage.setItem('cras_users', JSON.stringify(users))
    setNewUser({ name: '', lastname: '', cpf: '', birth: '' })
    alert('Usuário cadastrado com sucesso!')
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      <h2 className="text-2xl font-semibold">Painel Administrativo</h2>

      {/* Tabela de agendamentos */}
      <table className="min-w-full bg-white rounded shadow">
        <thead>
          <tr className="text-left">
            <th className="p-3">Data/Hora Solicitação</th>
            <th className="p-3">Nome</th>
            <th className="p-3">Serviço</th>
            <th className="p-3">Data</th>
            <th className="p-3">Hora</th>
            <th className="p-3">Status</th>
            <th className="p-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          {list.length > 0 ? (
            list.map(item => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{new Date(item.createdAt).toLocaleString()}</td>
                <td className="p-3">{item.user?.name} {item.user?.lastname}</td>
                <td className="p-3">{item.service}</td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">{item.time}</td>
                <td className="p-3 capitalize">{item.status}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => updateStatus(item.id, 'atendido')} className="bg-green-600 text-white px-3 py-1 rounded">Atendido</button>
                  <button onClick={() => updateStatus(item.id, 'cancelado')} className="bg-red-600 text-white px-3 py-1 rounded">Cancelar</button>
                  <button onClick={() => updateStatus(item.id, 'não compareceu')} className="bg-yellow-600 text-white px-3 py-1 rounded">Não Compareceu</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="7" className="p-3 text-center">Nenhum agendamento</td></tr>
          )}
        </tbody>
      </table>

      {/* Cadastro interno de usuário */}
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">Cadastrar Novo Usuário</h3>
        <form onSubmit={handleCreateUser} className="grid gap-4 md:grid-cols-2">
          <input placeholder="Nome" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} className="p-2 border rounded" required />
          <input placeholder="Sobrenome" value={newUser.lastname} onChange={e => setNewUser({ ...newUser, lastname: e.target.value })} className="p-2 border rounded" required />
          <input placeholder="CPF" value={newUser.cpf} onChange={e => setNewUser({ ...newUser, cpf: e.target.value })} className="p-2 border rounded" required />
          <input type="date" value={newUser.birth} onChange={e => setNewUser({ ...newUser, birth: e.target.value })} className="p-2 border rounded" required />
          <button type="submit" className="col-span-2 bg-salinas-700 text-white py-2 px-4 rounded hover:bg-salinas-800">Cadastrar</button>
        </form>
      </div>
    </div>
  )
}
