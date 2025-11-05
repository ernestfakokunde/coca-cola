import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Topbar from './components/Topbar.jsx'
import Home from './pages/Home.jsx'

const App = () => {
  return (
    <div className="gradient-overlay min-h-screen">
      <div className="">
        <Topbar />
        <Home/>
      </div>
    </div>
  )
}

export default App