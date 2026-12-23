global.fishRarities = Object.freeze([
    "common",
    "uncommon",
    "rare",
    "epic",
    "legendary"
])

const pokemonFishes = [
    ["magikarp", 0, 2, 0.1],
    ["remoraid", 0, 1, 0.1],
    ["octillery", 0, 3, 0.15],
    ["wishiwashi", 0, 1, 0.1],
    ["qwilfish", 1, 1, 0.1],
    ["hisuian_qwilfish", 1, 1, 0.1],
    ["corphish", 0, 3, 0.15],
    ["curly_tatsugiri", 2, 4, 0],
    ["droopy_tatsugiri", 2, 4, 0],
    ["stretchy_tatsugiri", 2, 4, 0]
]

StartupEvents.registry('item', event => {
    event.create("kubejs:stewpid_fish")
        .tag("minecraft:fishes")
        .tag("starcatcher:legendary_fishes")
        .tag("starcatcher:fishable")
        .food(food => {
            food.nutrition(6)
            .saturation(1.2)
        })

    event.create("kubejs:flitch")
        .displayName("<glitch>Flitch</glitch>")
        .tag("minecraft:fishes")
        .tag("starcatcher:rare_fishes")
        .tag("starcatcher:fishable")
        .food(food => {
            food.nutrition(2)
            .saturation(0.1)
            .effect("minecraft:levitation", 100, 9, 1)
        })

    event.create("kubejs:stingray")
        .tag("minecraft:fishes")
        .tag("starcatcher:rare_fishes")
        .tag("starcatcher:fishable")
        .food(food => {
            food.nutrition(6)
            .saturation(0.1)
            .alwaysEdible()
        })

    pokemonFishes.forEach(pokemonFish => {
        let pokeFish = event.create(`kubejs:${pokemonFish[0]}`)
            .tag("minecraft:fishes")
            .tag(`starcatcher:${global.fishRarities[pokemonFish[1]]}_fishes`)
            .tag("starcatcher:fishable")
            .tag("cobblemon:fishes")
            .food(food => {
                food.nutrition(pokemonFish[2])
                .saturation(pokemonFish[3])
        
                if (pokemonFish[0] == "qwilfish" || pokemonFish[0] == "hisuian_qwilfish"){
                    food.effect("minecraft:hunger", 300, 2, 1)
                    .effect("minecraft:poison", 1200, 1, 1)
                    .effect("minecraft:nausea", 300, 0, 1)
                }
            })
        let shinyFish = event.create(`kubejs:shiny_${pokemonFish[0]}`)
            .tag("minecraft:fishes")
            .tag(`starcatcher:${global.fishRarities[pokemonFish[1]+1]}_fishes`)
            .tag("starcatcher:fishable")
            .tag("cobblemon:fishes")
            .tag("cobblemon:shiny_fishes")
            .food(food => {
                food.nutrition(pokemonFish[2])
                .saturation(pokemonFish[3])
        
                if (pokemonFish[0] == "qwilfish" || pokemonFish[0] == "hisuian_qwilfish"){
                    food.effect("minecraft:hunger", 300, 2, 1)
                    .effect("minecraft:poison", 1200, 1, 1)
                    .effect("minecraft:nausea", 300, 0, 1)
                }
            })
    })
})