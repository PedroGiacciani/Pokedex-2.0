import axios from 'axios';
import React, { useEffect, useState } from 'react';

import PokemonCard from '../Cards/Card';

const CardsList = () => {
    const [currentPage, setCurrentePage] = useState(1)
    const [pokemons, setPokemons] = useState([])

    const limit = 20

    const offSet = (currentPage - 1) * limit

    useEffect(() => {
        const fetchPokemons = async() => {
            const {data} = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offSet}`)
            setPokemons(data.results)
        }
        fetchPokemons()
    }, [currentPage])

    return (  
        <div className="cards">
            {pokemons.map(e => <PokemonCard url={e.url} key={e.name}/>)}
        </div>
    );
}
 
export default CardsList;