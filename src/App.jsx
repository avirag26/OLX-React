import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Pages/Home'
import Details from './components/Details/Detailes'
import EditItem from './components/EditItem';
const App = () => {
  return (
     <>
   
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/details' element={<Details/>}/>
  <Route path='/edit/:id' element={<EditItem/>}/> 
</Routes>
   </>
  )
}

export default App
