import React, { useEffect } from 'react';
import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { getOnePokemon } from '../../services/pokemonServices.js';
import { pokemonsTypes } from '../../components/pokemonsTypes.js';

import './PokemonDescription.css'

import Header from './components/Header/Header.jsx';
import PokemonImage from './components/PokemonImage/pokemonImage.jsx';

const PokemonDescription = () => {
    const params = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const pokemon = location.state?.pokemon

    console.log(pokemon)
    const pokemonType1 = pokemon.types[0].type.name
    const pokemonType2 = pokemon.types[1]?.type.name

    const handleBackButtonClick = () => {
        navigate(-1)
    }

    return ( 
        <div 
            className="pokemon-details"
            style={
                pokemon.types.length > 1? 
                {
                    backgroundImage: `linear-gradient(135deg, ${pokemonsTypes[pokemonType1].color}, ${pokemonsTypes[pokemonType2].color})`
                }
                :
                {
                    backgroundColor: `${pokemonsTypes[pokemonType1].color}`
                }
            }
        >
            <Header onClick={handleBackButtonClick}/>
            <PokemonImage pokemon={pokemon} />
        </div>
    );
}
 
export default PokemonDescription;