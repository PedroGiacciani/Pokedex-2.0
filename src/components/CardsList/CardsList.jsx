import axios from 'axios';
import React, { useEffect, useState } from 'react';


const CardsList = () => {
    const [currentPage, setCurrentePage] = useState(1)
    const [pokemons, setPokemons] = useState([])

    const limit = 20

    const offSet = (currentPage - 1) * limit

    useEffect(() => {
        const fetchPokemons = async() => {
            const {data} = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offSet}`)
            setPokemons(data.results)
        }
        fetchPokemons()
    }, [currentPage])

    useEffect(() => {
        console.log(pokemons)
    }, [pokemons])

    return (  
        <div className="cards">
            
        </div>
    );
}
 
export default CardsList;