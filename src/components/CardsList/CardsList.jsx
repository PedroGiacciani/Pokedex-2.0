import axios from 'axios';
import React, { useEffect, useEffectEvent, useState } from 'react';

import PokemonCard from '../Cards/Card';
import PaginationButtons from '../PaginationButtons/PaginationButtons';

import { getPokemons, getOnePokemon } from '../../services/pokemonServices.js';
import { getTypes } from '../../services/typesServices.js';

import "./CardsList.css"

const CardsList = ({typeFilter, searchValue}) => {
    const [currentPage, setCurrentePage] = useState(1)
    const [pokemons, setPokemons] = useState([])
    const [loading, setLoading] = useState(true)
    const [totalPages, setTotalPages] = useState(0)
    const [search, setSearch] = useState([])
    const [error, setError] = useState('')

    const limit = 20

    const offSet = (currentPage - 1) * limit

    useEffect(() => {
        const fetchPokemons = async() => {
            setLoading(true)

            try {
                if(typeFilter == 'pokemon'){
                    if(searchValue.length == 0){
                        const data = await getPokemons(limit, offSet)
                        const pokemons = await Promise.all(
                            data.results.map((pokemon) => getOnePokemon(pokemon.name))
                        )
                        setPokemons(pokemons)
                        setTotalPages(Math.ceil(data.count / limit))                        
                    }else{
                        const data = await getPokemons(1500, 0)
                        const filteredPokemons = data.results.filter(pokemon => pokemon.name.includes(searchValue.toLowerCase()))
                        setSearch(filteredPokemons)
                        const pokemons = await Promise.all(
                            filteredPokemons.map(pokemon => getOnePokemon(pokemon.name))
                        )
                        setPokemons(pokemons)
                        setTotalPages(1)                      
                    }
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
                setError(error)
            } finally{
                setLoading(false)
            }
        }
        fetchPokemons()

    }, [currentPage, typeFilter, searchValue])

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
            <div className="cards">{
                error? 
                (
                    <div className='loading-message'>
                        <h3>We're Sorry! An error ocurred</h3>
                        <p>Wait a few minutes while we try to fix it!</p>
                        <p>{error.message}</p>
                    </div>                    
                ) 
                :
                loading? (
                    <div className='loading-message'>
                        <h3>Hunting pokémons...</h3>
                        <p>Gotta Load 'em All!</p>
                    </div>                    
                ): searchValue.length === 0? (
                    pokemons.map(e => <PokemonCard 
                        pokemon={e} 
                        key={e.id}  
                    />) 
                ) :
                (
                    search.length === 0? (
                        <div className='loading-message'>
                            <h3>Oops, no Pokémon Found</h3>
                            <p>Looks like this pokémon is hiding!</p>
                            <p>Check the spelling and try again</p>
                        </div>
                    ) : (
                        pokemons.map(e => <PokemonCard 
                            pokemon={e} 
                            key={e.id}  
                        />) 
                    )   
                )
            }
            </div>
            {
                totalPages === 1 || loading || pokemons.length == 0? (
                    ''
                ) : (
                    <PaginationButtons currentPage={currentPage} onClick={handlePageButtonClick} totalPages={totalPages}/>
                )
            }
        </>
    );
}
 
export default CardsList;