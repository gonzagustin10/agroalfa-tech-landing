import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductSpecs } from './components/ProductSpecs'
import { LocationLogistics } from './components/LocationLogistics'
import { Gallery } from './components/Gallery'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/ui/WhatsAppButton'

function App() {
  return (
    <div className="font-sans text-alfalfa-950">
      <Header />
      <main>
        <Hero />
        <ProductSpecs />
        <LocationLogistics />
        <Gallery />
      </main>
      <Footer />
      <WhatsAppButton variant="floating" />
    </div>
  )
}

export default App
