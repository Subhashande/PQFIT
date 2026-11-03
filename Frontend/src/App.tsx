import Challenge from './components/Challenge/Challenge'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'

function App() {
  return (
    <main className="pq-app">
      <div className="pq-first-fold">
        <Navbar />
        <Hero />
      </div>
      <Challenge />
    </main>
  )
}

export default App
