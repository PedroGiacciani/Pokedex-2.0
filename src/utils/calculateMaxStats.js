export const calculateMaxStats = (stats) => {
    return stats.map(item => {
        const baseStat = item.base_stat

        if(baseStat.name === 'hp'){
            return {
                ...item,
                maxStat: 2 * baseStat + 204
            }
        }
        return {
            ...item,
            maxStat: Math.floor((2 * baseStat + 99) * 1.1)
        } 
    })
}