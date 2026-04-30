import { useState } from 'react'
import {BrowserRouter} from 'react-router-dom'
import './App.css'
import Header from './components/header'
import Home from './pages/home'

function App() {

  return (
    <>
      <Header />
      <Home></Home>
    </>
  )
}

export default App
