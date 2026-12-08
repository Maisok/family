import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Values from './pages/Values'
import Stories from './pages/Stories'
import StoryDetail from './pages/StoryDetail'
import Tips from './pages/Tips'
import Gallery from './pages/Gallery'
import Articles from './pages/Articles'
import FAQ from './pages/FAQ'
import About from './pages/About'
import Contacts from './pages/Contacts'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="values" element={<Values />} />
          <Route path="stories" element={<Stories />} />
          <Route path="stories/:id" element={<StoryDetail />} />
          <Route path="tips" element={<Tips />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="articles" element={<Articles />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App