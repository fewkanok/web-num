import React from 'react'
import Navbar from './components/layouts/Navbar'
import { Routes, Route } from 'react-router-dom';
import Bisection from './Routers/Root of equation/Bisection/Bisection';
import FalsePosition from './Routers/Root of equation/FalsePosition/FalsePosition';


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/bisection" element={<Bisection />} />
        <Route path="/falseposition" element={<FalsePosition />} />

      </Routes>
    </>
  )
}

export default App
