import React, {useState} from 'react';

import Stats from '../Stats/Stats';
import { calculateMaxStats } from '../../../../utils/calculateMaxStats';

import './PokemonDetailsCard.css'

const PokemonDetailsCard = ({pokemon, species, className}) => {
    const stats = pokemon.stats

    const totalValue = stats.reduce((total, item) => {
        return total + item.base_stat
    }, 0)

    const valueCalculated = calculateMaxStats(stats)
    console.log(valueCalculated)
    console.log(stats)

    return ( 
        <div className="pokemon-details-card">
            <div className="stats-bars">
                <div className="base-stats">
                    <h2>Base stats</h2>
                    <p>Total ({totalValue})</p>
                    <div className="stats-items">
                        {stats.map(item => (
                            <Stats stats={item} key={item.stat.name}/>
                        ))}
                    </div>
                </div>
                <div className="max-stats">
                    <h2>Max stats</h2>
                    <p>Beneficial nature lvl 100</p>
                    <div className="stats-items">
                        {valueCalculated.map(item => (
                            <Stats stats={item} key={item.stat.name}/>
                        ))}
                    </div>
                </div>
            </div>
            
        </div>
    );
}
 
export default PokemonDetailsCard;