ServerEvents.recipes(event => {
    event.custom({
        "type": "ratatouille:squeezing",
        "ingredients": [
            {
                "item": "ratatouille:salty_dough"
            }
        ],
        "results": [
            {
                "id": "farmersdelight:raw_pasta",
                "count": 2
            }
        ]
    }).id("ratatouille:squeezing/raw_pasta")

    event.recipes.createEmptying([Fluid.of("ratatouille_fried_delights:sunflower_oil", 125), "minecraft:glass_bottle"], "ratatouille_fried_delights:sunflower_seed_oil_bottle")

    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "#c:drinks/milk",
            "#c:eggs",
            "minecraft:wheat",
            "minecraft:wheat",
            "minecraft:sugar"
        ],
        "rusticdelight:batter",
        0.35,
        100,
        "minecraft:bowl"
    ).id("rusticdelight:cooking/batter")

    event.recipes.createFilling("rusticdelight:batter", [Fluid.of("ratatouille:cake_batter", 500), "minecraft:bowl"])

    event.remove({ id: "ratatouille:filling/cake" })
    event.remove({ id: "ratatouille:filling/honey_cake" })
    event.remove({ id: "ratatouille_fried_delights:cutting/ice_cubes_cut" })
    event.remove({ input: "createaddition:cake_base" })
})