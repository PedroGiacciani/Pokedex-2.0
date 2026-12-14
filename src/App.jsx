import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'

import Header from './components/Header/Header'
import CardsList from './components/CardsList/CardsList'
import Footer from './components/Footer/Footer'
import axios from 'axios'

function App() {
  const [typeFilter, setTypeFilter] = useState('pokemon')
  const [searchValue, setSearchValue] = useState(" ")

  const handleTypeFilterClick = (filterValue) => {
    setTypeFilter(filterValue)
  }

  return (
    <>
      <div className="separador">
        <Header handleTypeFilterClick={handleTypeFilterClick} typeFilter={typeFilter}/>
        <CardsList typeFilter={typeFilter}/>
      </div>
      <Footer/>
    </>
  )
}

export default App