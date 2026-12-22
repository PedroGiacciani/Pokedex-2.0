import React, { useEffect } from 'react';
import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { pokemonsTypes } from '../../utils/pokemonsTypes.js';

import './PokemonDescription.css'

import Header from './components/Header/Header.jsx';
import PokemonImage from './components/PokemonImage/pokemonImage.jsx';
import PokemonDetailsCard from './components/PokemonDetailsCard/PokemonDetailsCard.jsx';

import { getPokemonSpecies } from '../../services/speciesService.js';
import { getTypes } from '../../services/typesServices.js';
import { getOnePokemon } from '../../services/pokemonServices.js';

const PokemonDescription = () => {
    const params = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const [species, setSpecies] = useState(null)
    const [types, setTypes] = useState([])
    const [error, setError] = useState('')
    const [pokemonData, setPokemonData] = useState(location.state?.pokemon ||  null)

    useEffect(() => {
        const fetchSpecies = async() => {
            try{
                const data = await getPokemonSpecies(params.id)
                setSpecies(data)
            } catch(error){
                setError(error)
            }
        }

        const fetchTypes = async() => {
            try{
                const type1 = await getTypes(pokemonData.types[0].type.name)
                const type2 = await getTypes(pokemonData.types[1]?.type.name)
                if(type2 == ''){
                    setTypes([type1])
                }else{
                    setTypes([type1, type2])
                }
            } catch(error){
                setError(error)
            }
        }

        const fetchPokemon = async() => {
            if(!pokemonData){
                try{
                    const data = getOnePokemon(params.id)
                    setPokemonData(data)
                }catch(error){
                    setError(error)
                }
            }
        }

        fetchSpecies()
        fetchTypes()
        fetchPokemon()
    }, [params.id])

    const pokemonType1 = pokemonData?.types[0].type.name
    const pokemonType2 = pokemonData?.types[1]?.type.name

    const handleBackButtonClick = () => {
        navigate(-1)
    }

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
                            pokemonData.types.length > 1? 
                            {
                                backgroundImage: `linear-gradient(135deg, ${pokemonsTypes[pokemonType1].color}, ${pokemonsTypes[pokemonType2].backGround})`
                            }
                            :
                            {
                                backgroundColor: `${pokemonsTypes[pokemonType1].backGround}`
                            }
                        }
                    >
                        <Header className='header' onClick={handleBackButtonClick}/>
                        <PokemonImage pokemon={pokemonData} species={species} className='pokemon-image'/>
                        <PokemonDetailsCard pokemon={pokemonData} types={types} className='pokemon-details-card'/>
                    </div>
                )
            }     
        </>
    );
}
 
export default PokemonDescription;