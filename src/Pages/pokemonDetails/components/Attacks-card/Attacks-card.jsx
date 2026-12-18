import React from 'react';

import Attacks  from '../Attributes/Attacks'

const AttacksCard = ({pokemon, types}) => {
    return (
        <div className="attacks-card">
            <div className="strong-attacks">
                <h3>Strong attacks</h3>
                <p>Types {pokemon.name} is 'super effective' against </p>
                <Attacks types={types} stat={'strong'} />
            </div>
            <div className="weak-attacks">
                <h3>Weak Attacks</h3>
                <p>Types {pokemon.name} 'is not effective' against</p>
                <Attacks types={types} stat={'weak'} />
            </div>
        </div>
    );
}
 
export default AttacksCard;