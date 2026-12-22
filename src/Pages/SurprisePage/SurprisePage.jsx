import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { getOnePokemon } from '../../services/pokemonServices.js';

import Header from '../pokemonDetails/components/Header/Header';

import './SurprisePage.css'

const SurprisePage = () => {
    const navigate = useNavigate()

    const [pokemon, setPokemon] = useState(null)
    const [isOpening, setIsOpening] = useState(false)
    const [isRevealed, setIsRevealed] = useState(false)

    const handleBackButtonClick = () => {
        navigate(-1)
    }

    const getRandomPokemon = async() => {
        const randomId = Math.floor((Math.random() * 1025) + 1)
        const pokemon = await getOnePokemon(randomId)

        return pokemon
    }

    const handlePokeballDoubleClick = async() => {
        setIsOpening(true)
        const pokemon = await getRandomPokemon()
        setPokemon(pokemon)
    }

    useEffect(() => {
        if(isRevealed && pokemon){
            navigate(`/pokemon/${pokemon.id}`, {
                state: { pokemon }
            })
        }
    }, [isRevealed, pokemon, navigate])

    return ( 
        <div className="surprise-page">
            <Header className='header' onClick={handleBackButtonClick}/>
            <div className="surprise-body">
                <h1>Who's that pokemon?</h1>
                <p>Are you ready to your next discovery?</p>
                <p>Double click the pokeball to reveal a random pokemon!</p>  
                <div className="pokeball">
                    <img 
                        src="../../../public/pokeball-img.png" 
                        alt="pokeball image"
                        className={`is-opening-${isOpening}`} 
                        onDoubleClick={handlePokeballDoubleClick}
                        onAnimationEnd={(event) => {
                            if(event.animationName === 'shake'){
                                setIsRevealed(true)
                            }
                        }}
                    />
                    <div className={`flash-${isOpening}`}></div>
                </div>   
            </div>
        </div>
    )
}
 
export default SurprisePage;