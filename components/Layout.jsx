import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6 page-content">
        {children}
      </main>
      <Footer />
    </div>
  )
}
