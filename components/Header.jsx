'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const u = sessionStorage.getItem('cras_user')
    if (u) setUser(JSON.parse(u))
  }, [])

  const logout = () => {
    sessionStorage.removeItem('cras_user')
    setUser(null)
    // force refresh to update header
    if (typeof window !== 'undefined') window.location.href = '/'
  }

  return (
    <header className="bg-salinas-gradient text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="imagens/logo.png" alt="Logo" className="h-12 w-12" />
          <div>
            <h1 className="font-bold text-lg">Prefeitura de Salinas da Margarida</h1>
            <p className="text-xs text-white/90">Portal Social - CRAS</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-4 items-center">
          <Link href="/" className="hover:bg-white/10 px-3 py-2 rounded">Início</Link>
          <Link href="/agendamento" className="bg-white text-salinas-700 px-3 py-2 rounded font-medium">Agendar</Link>
          <Link href="/cadastro" className="hover:bg-white/10 px-3 py-2 rounded">Cadastro</Link>
          <Link href="/admin" className="hover:bg-white/10 px-3 py-2 rounded">Admin</Link>
          {!user ? (
            <Link href="/login" className="hover:bg-white/10 px-3 py-2 rounded">Entrar</Link>
          ) : (
            <div className="flex items-center gap-3">
              <span className="bg-yellow-400 text-salinas-900 px-3 py-1 rounded-full font-semibold">Olá, {user.name}</span>
              <button onClick={logout} className="px-3 py-2 bg-white/10 rounded hover:bg-white/20">Sair</button>
            </div>
          )}
        </nav>

        {/* mobile */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 bg-white/10 rounded">
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-salinas-700 px-4 py-3">
          <Link href="/" className="block px-3 py-2 rounded hover:bg-white/10">Início</Link>
          <Link href="/agendamento" className="block px-3 py-2 rounded bg-white text-salinas-700 font-medium">Agendar</Link>
          <Link href="/cadastro" className="block px-3 py-2 rounded hover:bg-white/10">Cadastrar</Link>
          <Link href="/admin" className="block px-3 py-2 rounded hover:bg-white/10">Admin</Link>
          {!user ? (
            <Link href="/login" className="block px-3 py-2 rounded hover:bg-white/10">Entrar</Link>
          ) : (
            <div className="mt-2 flex flex-col gap-2">
              <span className="px-3 py-2 bg-yellow-400 text-salinas-900 rounded-full text-center">Olá, {user.name}</span>
              <button onClick={() => { sessionStorage.removeItem('cras_user'); setUser(null); window.location.href='/' }} className="px-3 py-2 rounded bg-white/10">Sair</button>
            </div>
          )}
        </nav>
      )}
    </header>
  )
}
