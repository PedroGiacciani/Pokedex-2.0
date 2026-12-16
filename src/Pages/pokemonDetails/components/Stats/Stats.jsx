import React, { useState } from 'react';

import './Stats.css'

const Stats = ({stats}) => {
    return ( 
        <div className="stats-info">
            <div className="stats-name">
                <p>{stats.stat.name}</p>
                <p className='value'>{stats.maxStat? stats.maxStat : stats.base_stat}</p>
            </div>
            <div className="stats-bar">
                <div 
                    className="stats-colored"
                    style={
                        {
                            width: `${stats.maxStat? stats.maxStat / 5 : stats.base_stat / 2}%`
                        }
                    }
                >
                </div>
            </div>
        </div>
    );
}
 
export default Stats;