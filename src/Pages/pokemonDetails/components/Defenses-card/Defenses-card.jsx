import React from 'react';

import Defenses from '../Attributes/Defenses';

const DefensesCard = ({pokemon, types}) => {
    return ( 
        <div className="defenses-card">
            <div className="strong-defenses">
                <h3>Strong defenses</h3>
                <p>Types 'not very' effective against {pokemon.name}</p>
                <Defenses types={types} stat={'strong'} />
            </div>
            <div className="weak-defenses">
                <h3>Weak defenses</h3>
                <p>Types 'super effective' against {pokemon.name}</p>
                <Defenses types={types} stat={'weak'} />
            </div>
        </div>
    );
}
 
export default DefensesCard;