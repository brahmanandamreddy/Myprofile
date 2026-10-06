import Hero from './components/Hero'
import Summary from './components/Summary'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import ResumeTailor from './components/ResumeTailor'
import Nav from './components/Nav'

function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Summary />
        <Skills />
        <Experience />
        <Projects />
        <ResumeTailor />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

export default App
