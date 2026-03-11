// import { Home } from 'lucide-react'
import Home from "./pages/Home.jsx"
import { Route, Routes ,useLocation } from 'react-router-dom'
import Agence from './pages/Agence.jsx'
import Project from './pages/Project.jsx'
import  Nav  from "./components/navigation/Nav.jsx"
import  FullScreenNav  from "./components/navigation/FullScreenNav.jsx"





const App = () => {
  const location = useLocation()

  return (
    <div>
      <Nav/>
      <FullScreenNav/>
      <Routes location={location}>
        <Route path='/' element={<Home/>}/>
        <Route path='/nav' element={<Nav/>}/>
        <Route path='/agence' element={<Agence/>}/>
        <Route path='/project' element={<Project/>}/>
      </Routes>
    </div>
  )
}

export default App
