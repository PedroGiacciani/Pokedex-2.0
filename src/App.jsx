import { useEffect, useState } from 'react'

import './App.css'

import Header from './components/Header/Header'
import CardsList from './components/CardsList/CardsList'
import Footer from './components/Footer/Footer'
import axios from 'axios'

function App() {
  const [typeFilter, setTypeFilter] = useState('pokemon')
  const [searchValue, setSearchValue] = useState("")

  const handleTypeFilterClick = (filterValue) => {
    setTypeFilter(filterValue)
  }

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value)
  }

  return (
    <>
      <div className="separador">
        <Header handleTypeFilterClick={handleTypeFilterClick} typeFilter={typeFilter} handleSearchInputChange={handleSearchInputChange}/>
        <CardsList typeFilter={typeFilter} searchValue={searchValue}/>
      </div>
      <Footer/>
    </>
  )
}

export default App