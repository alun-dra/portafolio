import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import NotFound from './pages/NotFound'
import { findRoute } from './routes'

function App({ path }) {
  const route = findRoute(path)
  const Page = route?.page ?? NotFound

  return (
    <>
      <Header currentPath={route?.path} />
      <main className="bg-slate-950 text-white">
        <Page route={route} />
      </main>
      <Footer />
      <WhatsAppButton topic={route?.whatsappTopic} />
    </>
  )
}

export default App
