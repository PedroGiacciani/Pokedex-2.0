import React, { useEffect } from 'react';
import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { pokemonsTypes } from '../../utils/pokemonsTypes.js';

import './PokemonDescription.css'

import Header from './components/Header/Header.jsx';
import PokemonImage from './components/PokemonImage/pokemonImage.jsx';
import PokemonDetailsCard from './components/PokemonDetailsCard/PokemonDetailsCard.jsx';

import { getPokemonSpecies } from '../../services/speciesService.js';
import { getOnePokemon } from '../../services/pokemonServices.js';
import {getTypes} from '../../services/typesServices.js'


const PokemonDescription = () => {
    const params = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const [pokemon, setPokemon] = useState(location.state?.pokemon || null)
    const [species, setSpecies] = useState(null)
    const [types, setTypes] = useState([])
    const [error, setError] = useState('')  

    useEffect(() => {
        const fetchData = async() => {
            try{
                let pokemonAtual = pokemon

                if(!pokemonAtual){
                    pokemonAtual = await getOnePokemon(params.id)
                    setPokemon(pokemonAtual)
                }   

                const type1 = await getTypes(pokemonAtual.types[0].type.name)
                const type2 = pokemonAtual.types[1]? await getTypes(pokemonAtual.types[1].type.name) : null
                setTypes(type2? [type1, type2] : [type1])

                const species = await getPokemonSpecies(params.id)
                setSpecies(species)
            }catch(error){
                setError(error)
            }
        }

        fetchData()
    }, [params.id])

    const handleBackButtonClick = () => {
        navigate('/')
    }

    useEffect(() => {
        console.log(types)
    }, [types])


    if(!pokemon){
        return  <div className='loading-message'>
            <h3>We're Sorry! An error ocurred</h3>
            <p>Wait a few minutes while we try to fix it!</p>
            <p>{error.message}</p>
        </div> 
    }

    const pokemonType1 = pokemon.types[0]?.type.name
    const pokemonType2 = pokemon.types[1]?.type.name

    return ( 
        <>
            {
                error? 
                (
                    <div className='loading-message'>
                        <h3>We're Sorry! An error ocurred</h3>
                        <p>Wait a few minutes while we try to fix it!</p>
                        <p>{error.message}</p>
                    </div>   
                )
                :
                (
                    <div 
                        className="pokemon-details"
                        style={
                            pokemon.types.length > 1? 
                            {
                                backgroundImage: `linear-gradient(135deg, ${pokemonsTypes[pokemonType1].backGround}, ${pokemonsTypes[pokemonType2].backGround})`
                            }
                            :
                            {
                                backgroundColor: `${pokemonsTypes[pokemonType1].backGround}`
                            }
                        }
                    >
                        <Header className='header' onClick={handleBackButtonClick}/>
                        <PokemonImage pokemon={pokemon} species={species} className='pokemon-image'/>
                        <PokemonDetailsCard pokemon={pokemon} types={types} className='pokemon-details-card'/>
                    </div>
                )
            }     
        </>
    );
}
 
export default PokemonDescription;