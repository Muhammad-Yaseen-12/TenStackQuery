import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Recipe from './Recipe'

function AppRoutes() {
  return (
<BrowserRouter>
<Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/:id' element={<Recipe/>}/>
</Routes>
</BrowserRouter>    
  )
}

export default AppRoutes