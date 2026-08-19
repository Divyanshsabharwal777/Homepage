import { useState} from 'react'
import Home from './components/home'
import Login from "./components/login"
import About from "./components/about"
import './App.css'


function App() {
const [isLogged ,setIsLogged] = useState(false)

  return (
    <>
    {isLogged?
    <>
    <Home setIslogged={setIsLogged}/>
    <About/>
    </>:<Login setIsLogged={setIsLogged}/>}
    
    </>
  )
}

export default App
