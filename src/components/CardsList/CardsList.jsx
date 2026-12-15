import axios from 'axios';
import React, { useEffect, useEffectEvent, useState } from 'react';

import PokemonCard from '../Cards/Card';
import PaginationButtons from '../PaginationButtons/PaginationButtons';

import { getPokemons, getOnePokemon } from '../../services/pokemonServices.js';
import { getTypes } from '../../services/typesServices.js';

import "./CardsList.css"

const CardsList = ({typeFilter}) => {
    const [currentPage, setCurrentePage] = useState(1)
    const [pokemons, setPokemons] = useState([])
    const [loading, setLoading] = useState(true)
    const [totalPages, setTotalPages] = useState(0)

    const limit = 20

    const offSet = (currentPage - 1) * limit

    useEffect(() => {
        const fetchPokemons = async() => {
            setLoading(true)

            try {
                if(typeFilter == 'pokemon'){
                    const data = await getPokemons(limit, offSet)
                    const pokemons = await Promise.all(
                        data.results.map((pokemon) => getOnePokemon(pokemon.name))
                    )
                    setPokemons(pokemons)
                    setTotalPages(Math.ceil(data.count / limit))
                }else{
                    const data = await getTypes(typeFilter)
                    const start = (currentPage - 1) * limit
                    const pokemonsList = data.pokemon.slice(start, start + limit)
                    
                    const pokemons = await Promise.all(
                        pokemonsList.map((item) => getOnePokemon(item.pokemon.name))
                    )
                    setPokemons(pokemons)
                    setTotalPages(Math.ceil(data.pokemon.length / limit))                
                }
            } catch (error) {
                console.log(error)
            } finally{
                setLoading(false)
            }
        }
        fetchPokemons()

    }, [currentPage, typeFilter])

    const handlePageButtonClick = (btnValue) =>{
        if(currentPage > totalPages){
            setCurrentePage(totalPages)
        }else{
            setCurrentePage(btnValue)
        }
    }

    useEffect(() => {
        setCurrentePage(1)
    }, [typeFilter])

    return (  
        <>
            <div className="cards">
                {loading? (
                    <div className='loading-message'>
                        <h3>Hunting pokémons...</h3>
                        <p>Gotta Load 'em All!</p>
                    </div>                    
                ): (
                    pokemons.map(e => <PokemonCard 
                        pokemon={e} 
                        key={e.id}  
                    />)
                )
            }
            </div>
            <PaginationButtons currentPage={currentPage} onClick={handlePageButtonClick} totalPages={totalPages}/>
        </>
    );
}
 
export default CardsList;