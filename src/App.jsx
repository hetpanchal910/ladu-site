import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Products from './components/Products'
import StatsBar from './components/StatsBar'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <main>
        <Hero />
        <AboutUs />
        <Products />
        <StatsBar />
        <Services />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
