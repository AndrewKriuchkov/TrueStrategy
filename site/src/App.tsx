import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Situations from './pages/Situations'
import Solutions from './pages/Solutions'
import Diagnostics from './pages/Diagnostics'
import Methodology from './pages/Methodology'
import Cases from './pages/Cases'
import Analytics from './pages/Analytics'
import About from './pages/About'
import Contact from './pages/Contact'
import ThankYou from './pages/ThankYou'
import NotFound from './pages/NotFound'
import StrategicProject from './pages/solutions/StrategicProject'
import GroupStrategy from './pages/solutions/GroupStrategy'
import BusinessModel from './pages/solutions/BusinessModel'
import StrategicThinking from './pages/solutions/StrategicThinking'
import Implementation from './pages/solutions/Implementation'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/situations" element={<Situations />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/strategic-project" element={<StrategicProject />} />
          <Route path="/solutions/group-strategy" element={<GroupStrategy />} />
          <Route path="/solutions/business-model" element={<BusinessModel />} />
          <Route path="/solutions/strategic-thinking" element={<StrategicThinking />} />
          <Route path="/solutions/implementation-rhythm" element={<Implementation />} />
          <Route path="/diagnostics" element={<Diagnostics />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
