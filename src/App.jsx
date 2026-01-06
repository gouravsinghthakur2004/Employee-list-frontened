import React from 'react'
import Empadd from './Components/Empadd'
import GetEmployee from './Components/GetEmployee'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Empadd />} />
        <Route path='/get-employee' element={<GetEmployee />} />
      </Routes>
    </div>
  )
}

export default App