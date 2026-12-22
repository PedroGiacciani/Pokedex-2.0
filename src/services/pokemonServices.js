import axios from 'axios'

const url = 'https://pokeapi.co/api/v2/'

export const getPokemons = async (limit, offset) => {
    try{
        const {data} = await axios.get(`${url}pokemon?limit=${limit}&offset=${offset}`)

        return data
    } catch(error){
        console.log(`It was not possible to make the requisition: ${error.message}`)
    }
}

export const getOnePokemon = async (pokemonName) => {
    try{
        const {data} = await axios.get(`${url}pokemon/${pokemonName}`)

        return data
    }catch(error){
        console.log(`It was not possible to make the requisition: ${error.message}`)
    }
}