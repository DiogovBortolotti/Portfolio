import { I18nProvider } from './i18n/I18nProvider.jsx'
import Background from './components/Background.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Stack from './components/Stack.jsx'
import Projects from './components/Projects.jsx'
import GitHubStats from './components/GitHubStats.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <I18nProvider>
      <Background />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Stack />
        <Projects />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  )
}