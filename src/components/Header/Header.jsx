import React from 'react'

import Button from "../Buttons/Button"
import { pokemonsTypesList } from '../../utils/pokemonsTypes'

import './Header.css'

const Header = ({handleTypeFilterClick, typeFilter, handleSearchInputChange}) => {
    return(
        <header className="menu">
            <h1>Pokédex</h1>
            <div className="filters">
                <Button
                    key={'all'}
                    variant={typeFilter === 'pokemon'? 'active' : ''}
                    onClick={() => handleTypeFilterClick('pokemon')}
                >
                    ALL
                </Button>
                {pokemonsTypesList.map(type => (    
                    <Button
                        key={type}
                        variant={typeFilter === type? 'active' : ''}
                        onClick={() => handleTypeFilterClick(type)}
                    >
                        {type.toUpperCase()}
                    </Button>
                ))}
            </div>
            <div className="search">
                <input type="text" placeholder='Search by name or id...' onChange={handleSearchInputChange}/>
                <Button variant='special surprise'>SURPRISE ME! &#x1F3B2;</Button>
                <Button variant='special versus'>VS BATTLE &#x2694;</Button>
            </div>
        </header>
    )
}

export default Header