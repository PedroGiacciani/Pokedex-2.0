import React, { useEffect, useState } from 'react';

import { pokemonsTypes } from '../../../../utils/pokemonsTypes.js';

import './PokemonImage.css'

const PokemonImage = ({pokemon, species, className}) => {
    const summary = species?.flavor_text_entries?.find(item => item.language.name === 'en')
    const cleanSummary = summary?.flavor_text
    .replace(/[\n\f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

    return ( 
        <div className="pokemon-details-img">
            <div className="pokemon-img-details">
                <img src={`${pokemon.sprites.other['official-artwork'].front_default}`} alt={`${pokemon.name}`}/>
            </div>
            <div className="details">
                <div className='name'>
                    <h1 className='num'>{String(pokemon.id).padStart(3, '0')}</h1> <h1>{pokemon.name}</h1>
                </div>
                <div className="pokemons-types">
                    <h3>Type:</h3>
                    <div className="types">
                        {pokemon.types.map((item) => (
                            <div
                                className='pokemon-type'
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
                <div className="pokemon-height">
                    <h3>Height: </h3>
                    <p>{pokemon.height / 10}m</p>
                </div>
                <div className="pokemon-weight">
                    <h3>Weight:</h3>
                    <p>{pokemon.weight / 10}kg</p>
                </div>
                <div className="summary">
                    <h3>Summary:</h3>
                    {summary && (
                        <p>{cleanSummary}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
 
export default PokemonImage;