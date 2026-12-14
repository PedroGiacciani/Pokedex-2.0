import React from 'react'

import Button from "../Buttons/Button"
import { pokemonsTypesList } from '../pokemonsTypes.js'

import './Header.css'

const Header = ({handleRegionFilterClick}) => {
    return(
        <header className="menu">
            <h1>Pokédex</h1>
            <div className="filters">
                <Button
                    className='btn-filters'
                    onClick={() => handleRegionFilterClick('pokemon')}
                >
                    ALL
                </Button>
                {pokemonsTypesList.map(type => (
                    <Button
                        className='btn-filters'
                        onClick={() => handleRegionFilterClick({type})}
                    >
                        {type.toUpperCase()}
                    </Button>
                ))}
            </div>
            <div className="search">
                <input type="text" placeholder='Search by name or id...'/>
                <Button variant='special surprise'>SURPRISE ME! &#x1F3B2;</Button>
                <Button variant='special versus'>VS BATTLE &#x2694;</Button>
            </div>
        </header>
    )
}

export default Header