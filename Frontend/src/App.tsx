import { MotionConfig } from 'framer-motion'
import Challenge from './components/Challenge/Challenge'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Solution from './components/Solution/Solution'
import CommunitySection from './components/Community/CommunitySection'
import ConsistencyLoop from './components/ConsistencyLoop/ConsistencyLoop'
import NetworkSection from './components/Network/NetworkSection'
import FinalSection from './components/FinalSection/FinalSection'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="pq-app">
        <div className="pq-first-fold">
          <Navbar />
          <Hero />
        </div>
        <Challenge />
        <Solution />
        <CommunitySection />
        <ConsistencyLoop />
        <NetworkSection />
        <FinalSection />
        <Footer />
      </main>
    </MotionConfig>
  )
}

export default App
