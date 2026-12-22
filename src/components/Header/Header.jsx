import React from 'react'
import { useNavigate } from 'react-router-dom'

import Button from "../Buttons/Button"
import { pokemonsTypesList } from '../../utils/pokemonsTypes'

import './Header.css'

const Header = ({handleTypeFilterClick, typeFilter, handleSearchInputChange}) => {
    const navigate = useNavigate()

    const handleSurpriseButtonClick = () =>{
        navigate('/surprise')
    }

    const handleBattleButtonClick = () => {
        navigate('/battle')
    }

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
                <Button variant='special surprise' onClick={handleSurpriseButtonClick} >SURPRISE ME! &#x1F3B2;</Button>
                {/* <Button variant='special versus' onClick={handleBattleButtonClick}>VS BATTLE &#x2694;</Button> */}
            </div>
        </header>
    )
}

export default Header