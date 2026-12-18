import axios from "axios"

const url = 'https://pokeapi.co/api/v2/'

export const getTypes = async (type) => {
    try{
        if(!type){
            return ''
        }

        const {data} = await axios.get(`${url}type/${type}`)

        return data
    }catch(error){
        console.log(`Não foi possível fazer a requisição: ${error.message}`)
    }
}