import React, { use, useEffect, useState } from 'react';
import axios from 'axios';

import "./Card.css"

import { pokemonsTypes } from '../pokemonsTypes.js';

const PokemonCard = ({pokemonName}) => {
    const [pokemon, setPokemon] = useState(null)

    useEffect(() => {
        const fetchPokemons = async() =>{
            const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}/`)
            setPokemon(data)
        }
        fetchPokemons()
    }, [pokemonName], )

    if(!pokemon){
        return(
            <p>Loading...</p>
        )
    }
    
    const pokemonType1 = pokemon.types[0].type.name
    const pokemonType2 = pokemon.types[1]?.type.name

    return (  
        <div className="pokemon-card">
            <div 
                className="card-background" 
                style={
                    pokemon.types.length > 1 ? 
                        {
                            backgroundImage: `linear-gradient(135deg, ${pokemonsTypes[pokemonType1].color}, ${pokemonsTypes[pokemonType2].color})`   
                        } 
                        :   
                        {
                            backgroundColor: pokemonsTypes[pokemonType1].color
                        }
                }                
            ></div>
            <div className="pokemon-img">
                <img src={pokemon.sprites.front_default} alt={`${pokemon.name}`} />
            </div>
            <h2 className="pokemon-name">
                {pokemon.name}
            </h2>
            <p className='pokemon-num'>#{String(pokemon.id).padStart(3, '0')}</p>
            <div className="pokemons-types">
                {pokemon.types.map((item) => (
                    <div
                        className="pokemon-type" 
                        key={item.slot}
                        style={{
                            backgroundColor: pokemonsTypes[item.type.name].badge
                        }}
                    >
                        {item.type.name.toUpperCase()}
                    </div>
                ))}
            </div>
        </div>
    );
}
 
export default PokemonCard;