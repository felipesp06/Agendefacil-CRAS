import PageContainer from '../components/PageContainer'
import ServiceCard from '../components/ServiceCard'
import Button from '../components/Button'
import { FaUsers, FaHandsHelping, FaIdCard } from 'react-icons/fa'

export default function Home() {
  const services = [
    { title: 'PAIF', description: 'Serviço de Proteção e Atendimento Integral à Família', icon: <FaUsers /> },
    { title: 'SCFV', description: 'Serviço de Convivência e Fortalecimento de Vínculos', icon: <FaHandsHelping /> },
    { title: 'Cadastro Único', description: 'Cadastramento para programas sociais', icon: <FaIdCard /> }
  ]

  return (
    <PageContainer>
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-salinas-800">Portal Social - CRAS</h1>
        <p className="mt-3 text-gray-200 max-w-2xl mx-auto">Agende atendimento, consulte serviços e acompanhe as ações da Secretaria de Assistência Social de Salinas da Margarida.</p>
        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <Button href="/login" variant="primary">Entrar / Agendar</Button>
          <Button href="/cadastro" variant="secondary">Criar Conta</Button>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-salinas-800 mb-6 text-center">Serviços Oferecidos</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={i} title={s.title} description={s.description} icon={s.icon} />)}
        </div>
      </section>

      <section className="mt-12 bg-salinas-50 p-6 rounded-lg shadow-salinas">
        <h3 className="font-bold text-salinas-800 mb-4">Documentos necessários para atendimento:</h3>
        <ul className="list-disc ml-5 text-gray-700 space-y-1">
          <li>Documento de identificação (CNH ou RG).</li>
          <li>Título de Eleitor.</li>
          <li>CPF.</li>
          <li>Carteira de Trabalho.</li>
          <li>Comprovante de residência atualizado.</li>
        </ul>
      </section>
    </PageContainer>
  )
}
