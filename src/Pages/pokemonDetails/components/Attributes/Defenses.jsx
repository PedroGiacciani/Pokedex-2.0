import React, { useState } from 'react';

import { calculateDefenses } from '../../../../utils/calculateAttributes';

import './Attributes.css'

import { pokemonsTypes } from '../../../../utils/pokemonsTypes';

const Defenses = ({types, stat}) => {
    const defenses = calculateDefenses(types)
    var defensesFiltered = []

    if(stat === 'strong'){
        defensesFiltered = Object.entries(defenses).filter(([types, value]) => value < 1)
    }else if(stat === 'weak'){
        defensesFiltered = Object.entries(defenses).filter(([types, value]) => value > 1)
    }
    
    return ( 
        <div className="attribute-stats">
            {
                defensesFiltered.length === 0? 
                (
                    <p>{`No ${stat} defenses`}</p>
                )
                :
                defensesFiltered.map((item) => (
                    <div className="attributes" key={item[0]}>
                        <p className='attribute-value'>{item[1]}x</p>
                        <p 
                            className='attribute-name'
                            style={                            
                                {
                                    backgroundColor: `${pokemonsTypes[item[0]].badge}`
                                }                           
                            }
                        >
                            {item[0]}
                        </p>
                    </div>
                ))
            }
        </div>
    );
}
 
export default Defenses;