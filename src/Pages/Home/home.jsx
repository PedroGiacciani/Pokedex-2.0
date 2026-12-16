import React from 'react';
import { useState } from 'react';

import Header from '../../components/Header/Header'
import CardsList from '../../components/CardsList/CardsList'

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
            <Header handleTypeFilterClick={handleTypeFilterClick} typeFilter={typeFilter} handleSearchInputChange={handleSearchInputChange}/>
            <CardsList typeFilter={typeFilter} searchValue={searchValue}/>   
        </>
    )
}

export default HomePage