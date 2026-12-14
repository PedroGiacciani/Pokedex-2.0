import axios from 'axios';
import React, { useEffect, useEffectEvent, useState } from 'react';

import PokemonCard from '../Cards/Card';
import PaginationButtons from '../PaginationButtons/PaginationButtons';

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
                    const {data} = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offSet}`)
                    console.log(data)
                    setPokemons(data.results)
                    setTotalPages(Math.ceil(data.count / limit))
                }else{
                    const {data} = await axios.get(`https://pokeapi.co/api/v2/type/${typeFilter}/`)
                    console.log(data)

                    const start = (currentPage - 1) * limit
                    const pokemons = data.pokemon.slice(start, start + limit)

                    setTotalPages(Math.ceil(data.pokemon.length / limit))
                    setPokemons(pokemons.map(item => item.pokemon))  
                    console.log(currentPage, totalPages)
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

    return (  
        <>
            <div className="cards">
                {loading? (
                    <p>Loading...</p>
                ): (
                    pokemons.map(e => <PokemonCard 
                        pokemonName={e.name} 
                        key={e.name}  
                    />)
                )
            }
            </div>
            <PaginationButtons currentPage={currentPage} onClick={handlePageButtonClick} totalPages={totalPages}/>
        </>
    );
}
 
export default CardsList;