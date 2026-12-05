
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Articles from './Articles'
import ArticleDetail from './ArticleDetail'
import NavBar from './NavBar'
import NotFound from './NotFound'

function App() {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/articles" element={<Articles />}>
          <Route path=":id" element={<ArticleDetail />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
