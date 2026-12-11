import React, { useEffect, useState } from 'react';
import axios from 'axios';

import "./Card.css"

const PokemonCard = ({url}) => {
    const [pokemon, setPokemon] = useState(null)

    useEffect(() => {
        const fetchPokemons = async() =>{
            const { data } = await axios.get(url)
            setPokemon(data)
        }
        fetchPokemons()
    }, [url])

    useEffect(() => {
        console.log(pokemon)
    }, [pokemon])

    if(!pokemon){
        return(
            <p>Carregando...</p>
        )
    }

    return (  
        <div className="pokemon-card">
            <div className="card-background"></div>
            <div className="pokemon-img">
                <img src={pokemon.sprites.front_default} alt={`${pokemon.name}`} />
            </div>
            <h2 className="pokemon-name">
                {pokemon.name}
            </h2>
            <p className='pokemon-num'>#{String(pokemon.id).padStart(3, '0')}</p>
            <div className="pokemons-types">

            </div>
        </div>
    );
}
 
export default PokemonCard;