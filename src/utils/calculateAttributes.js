export const calculateDefenses = (type) => {
    const defenses = {}

    type.forEach(item => {
        const relations = item.damage_relations

        relations.no_damage_from.forEach(type => {
            defenses[type.name] = 0             
        })

        relations.half_damage_from.forEach(type => {
            defenses[type.name] = (defenses[type.name] ?? 1) * 0.5
        })

        relations.double_damage_from.forEach(type => {
            defenses[type.name] = (defenses[type.name] ?? 1) * 2
        })
    });

    return defenses
}

export const calculateAttacks = (type) => {
    const attacks = {}

    type.forEach(item => {
        const relations = item.damage_relations

        relations.no_damage_to.forEach(type => {
            attacks[type.name] = 0             
        })

        relations.half_damage_to.forEach(type => {
            attacks[type.name] = (attacks[type.name] ?? 1) * 0.5
        })

        relations.double_damage_to.forEach(type => {
            attacks[type.name] = (attacks[type.name] ?? 1) * 2
        })
    });

    return attacks
}