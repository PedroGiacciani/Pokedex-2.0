import React from 'react'

import Button from "../Buttons/Button"

import './Header.css'

const Header = () => {
    return(
        <header className="menu">
            <h1>Pokédex</h1>
            <div className="filters">
                <Button>ALL</Button>
                <Button>KANTO</Button>
                <Button>JOHTO</Button>
                <Button>HOENN</Button>
                <Button>SINNOH</Button>
                <Button>UNOVA</Button>
                <Button>KALOS</Button>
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