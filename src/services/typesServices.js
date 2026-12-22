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
        console.log(`It was not possible to make the requisition: ${error.message}`)
    }
}