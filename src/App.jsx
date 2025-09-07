import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './views/Home'
import BuildResume from './views/BuildResume'
import SignIn from './views/SignIn'
import Login from './views/Login'


const App = () => {
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/BuildResume' element={<BuildResume/>}/>
          <Route path='/SignIn' element={<SignIn/>}/>
          <Route path='/Login' element={<Login/>}/>

        </Routes>
    </BrowserRouter>
  )
}

export default App
