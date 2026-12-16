import React from 'react';

import { pokemonsTypes } from '../../../../components/pokemonsTypes.js';

import './PokemonImage.css'

const PokemonImage = ({pokemon}) => {

    console.log(pokemonsTypes[pokemon.types[0].type.name].badge)
    return ( 
        <div className="pokemon-details">
            <div className="pokemon-img-details">
                <img src={`${pokemon.sprites.other['official-artwork'].front_default}`} alt={`${pokemon.name}`}/>
            </div>
            <div className="details">
                <div className='name'>
                    <h1 className='num'>{String(pokemon.id).padStart(3, '0')}</h1> <h1>{pokemon.name}</h1>
                </div>
                <div className="pokemon-types">
                    <h3>Type:</h3>
                    <div className="types">
                        {pokemon.types.map((item) => {
                             <div
                                className="pokemon-type"
                                key={item.slot}
                                style={{
                                    backgroundColor: pokemonsTypes[item.type.name].badge
                                }}
                            >
                                {item.type.name.toUpperCase()}
                            </div>
                        })}
                    </div>
                </div>
                <div className="pokemon-height">
                    <h3>Height: </h3>
                    <p>{pokemon.height}</p>
                </div>
                <div className="pokemon-weight">
                    <h3>Weight:</h3>
                    <p>{pokemon.weight}</p>
                </div>
            </div>
        </div>
    );
}
 
export default PokemonImage;