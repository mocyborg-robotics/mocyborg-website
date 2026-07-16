import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Research from './pages/Research'
import Stories from './pages/Stories'
import AboutUs from './pages/AboutUs'
import Services from './pages/Services'
import Industries from './pages/Industries'
import MoGx100 from './pages/MoGx100'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/products/mo-gx100" element={<MoGx100 />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
