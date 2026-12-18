import React, {useState} from 'react';

import Stats from '../Stats/Stats';
import { calculateMaxStats } from '../../../../utils/calculateMaxStats';

import DefensesCard from '../Defenses-card/Defenses-card';
import AttacksCard from '../Attacks-card/Attacks-card';

import './PokemonDetailsCard.css'

const PokemonDetailsCard = ({pokemon, className, types}) => {
    const [activeTab, setActiveTab] = useState('defense')

    const stats = pokemon.stats

    const totalValue = stats.reduce((total, item) => {
        return total + item.base_stat
    }, 0)

    const valueCalculated = calculateMaxStats(stats)

    const handleMenuTitleClick = (stat) => {
        setActiveTab(stat)
    }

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
            <div className="options">
                <h2 
                    className={activeTab == 'defense'? 'title-active' : ''}
                    onClick={() => handleMenuTitleClick('defense')}
                >
                    Defense
                </h2>
                <h2 
                    className={activeTab == 'attack'? 'title-active' : ''}
                    onClick={() => handleMenuTitleClick('attack')}
                >
                    Attack
                </h2>
            </div>
            <div className="options-card">
                {
                    activeTab == 'defense'? 
                    (
                        <DefensesCard pokemon={pokemon} types={types}/>
                    )
                    :
                    (
                        <AttacksCard pokemon={pokemon} types={types}/>
                    )
                }
            </div>
        </div>
    );
}
 
export default PokemonDetailsCard;