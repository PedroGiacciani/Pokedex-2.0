import axios from "axios";

const url = 'https://pokeapi.co/api/v2/'

export const getPokemonSpecies = async(id) => {
    try{
        const {data} = await axios.get(`${url}pokemon-species/${id}`)

        return data
    }catch(error){
        console.log(error.message)
    }
}