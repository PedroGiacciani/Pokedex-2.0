import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'

import Header from './components/Header/Header'
import CardsList from './components/CardsList/CardsList'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <div className="separador">
        <Header/>
        <CardsList/>
      </div>
      <Footer/>
    </>
  )
}

export default App