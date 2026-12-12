import axios from 'axios';
import React, { useEffect, useState } from 'react';

import PokemonCard from '../Cards/Card';

import "./CardsList.css"

const CardsList = () => {
    const [currentPage, setCurrentePage] = useState(1)
    const [pokemons, setPokemons] = useState([])
    const [loading, setLoading] = useState(true)

    const limit = 20

    const offSet = (currentPage - 1) * limit

    useEffect(() => {
        const fetchPokemons = async() => {
            setLoading(true)

            try {
                const {data} = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offSet}`)
                setPokemons(data.results)
            } catch (error) {
                console.log(error)
            } finally{
                setLoading(false)
            }
        }
        fetchPokemons()
    }, [currentPage])

    return (  
        <div className="cards">
            {loading? (
                <p>Loading...</p>
            ): (
                pokemons.map(e => <PokemonCard url={e.url} key={e.name}/>)
            )}
        </div>
    );
}
 
export default CardsList;