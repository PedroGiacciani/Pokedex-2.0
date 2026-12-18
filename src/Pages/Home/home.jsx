import React from 'react';
import { useState } from 'react';

import Header from '../../components/Header/Header'
import CardsList from '../../components/CardsList/CardsList'
import Footer from '../../components/Footer/Footer';

import './home.css'

const HomePage = () => {
  const [searchValue, setSearchValue] = useState("")
  const [typeFilter, setTypeFilter] = useState('pokemon')

  const handleTypeFilterClick = (filterValue) => {
    setTypeFilter(filterValue)
  }

  const handleSearchInputChange = (e) => {
    setTypeFilter('pokemon')
    setSearchValue(e.target.value)
  }

    return(
        <>
            <div className="separador">
              <Header handleTypeFilterClick={handleTypeFilterClick} typeFilter={typeFilter} handleSearchInputChange={handleSearchInputChange}/>
              <CardsList typeFilter={typeFilter} searchValue={searchValue}/>
            </div>
            <Footer/> 
        </>
    )
}

export default HomePage