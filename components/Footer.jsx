export default function Footer() {
  return (
    <footer className="bg-salinas-800 text-white py-6 mt-8">
      <div className="container mx-auto px-4 text-center text-sm space-y-1">
        <p className="font-semibold">Prefeitura Municipal de Salinas da Margarida</p>
        <p>Secretaria de Assistência Social</p>
        <p>Rua do Paraíso, Centro - Salinas da Margarida/BA</p>
        <p>© {new Date().getFullYear()} Todos os direitos reservados</p>
      </div>
    </footer>
  )
}
