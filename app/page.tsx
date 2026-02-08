import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'
import BackgroundScene from '@/components/BackgroundScene'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <BackgroundScene />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Contact />
    </main>
  )
}
