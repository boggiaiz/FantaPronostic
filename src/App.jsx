import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar   from './components/Navbar.jsx'
import Home     from './pages/Home.jsx'
import Optimizer from './pages/Optimizer.jsx'
import SerieA   from './pages/SerieA.jsx'
import Rosa     from './pages/Rosa.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* Padding for fixed navbar */}
      <div style={{ paddingTop: 56, paddingBottom: 60 }}>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/optimizer" element={<Optimizer />} />
          <Route path="/serie-a"   element={<SerieA />} />
          <Route path="/rosa"      element={<Rosa />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
