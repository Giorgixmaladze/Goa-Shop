import { useContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SignUp from './pages/SignUp'
import { AuthContext } from './context/AuthContext'
import { Route,Routes, useNavigate } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Home from './pages/Home'

function App() {
  const {currUser} = useContext(AuthContext)
  const navigate = useNavigate()
  useEffect(() =>{
    if(currUser){
      navigate("/")
    }else{
      navigate("/signin")
    }
  },[])


  return (
    <Routes >
      <Route path='/' element={<Home />} />
      <Route path="/register" element={<SignUp />}/>
      <Route path='/signin' element={<SignIn />} />
    </Routes>
  

  )
}

export default App
