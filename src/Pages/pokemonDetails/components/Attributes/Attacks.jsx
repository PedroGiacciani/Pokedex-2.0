import React, { useState } from 'react';

import { calculateAttacks } from '../../../../utils/calculateAttributes';

import './Attributes.css'

import { pokemonsTypes } from '../../../../utils/pokemonsTypes';

const Attacks = ({types, stat}) => {
    const attacks = calculateAttacks(types)
    var attacksFiltered = []
    console.log(attacks)

    if(stat === 'strong'){
        attacksFiltered = Object.entries(attacks).filter(([types, value]) => value > 1)
    }else if(stat === 'weak'){
        attacksFiltered = Object.entries(attacks).filter(([types, value]) => value < 1)
    }
    
    console.log(attacksFiltered)

    return ( 
        <div className="attribute-stats">
            {
                attacksFiltered.length === 0?
                (
                    <p>{`No ${stat} attacks`}</p>
                )
                :
                attacksFiltered.map((item) => (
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
 
export default Attacks;