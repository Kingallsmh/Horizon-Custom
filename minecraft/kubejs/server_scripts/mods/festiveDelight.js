ServerEvents.recipes(event => {
    event.shapeless(
        "festive_delight:festive_chicken_block",
        [
            "minecraft:sweet_berries",
            "minecraft:honey_bottle",
            "minecraft:sweet_berries",
            "minecraft:sweet_berries",
            "minecraft:cooked_chicken",
            "minecraft:sweet_berries",
            "farmersdelight:cooked_rice",
            "minecraft:bowl",
            "farmersdelight:cooked_rice"
        ]
    )
    
    event.shaped(
        "4x festive_delight:gingerbread_bricks",
        [
            "XX",
            "XX"
        ],
        {
            X: "#festive_delight:ginger_bread_base"
        }
    )

    event.recipes.farmersdelight.cooking(
        "meals",
        [
            "farmersdelight:chicken_cuts",
            "#c:foods/pasta",
            "farmersdelight:cabbage_leaf",
            "minecraft:brown_mushroom"
        ],
        "festive_delight:longevity_noodle",
        1,
        200,
        "minecraft:bowl"
    )

    event.recipes.farmersdelight.cooking(
        "drinks",
        [
            "farmersdelight:salmon_slice",
            "#c:drinks/milk",
            "minecraft:fern"
        ],
        "festive_delight:salmon_verrines",
        1,
        200,
        "minecraft:glass_bottle"
    )

    event.recipes.farmersdelight.cooking(
        "meals",
        [
            "farmersdelight:rice",
            "minecraft:porkchop",
            "farmersdelight:cabbage_leaf",
            "#c:foods/dough"
        ],
        "festive_delight:spring_rolls",
        1,
        200
    )

    event.recipes.farmersdelight.cooking(
        "drinks",
        [
            "minecraft:honey_bottle",
            "minecraft:sweet_berries",
            "expandeddelight:cinnamon",
            "expandeddelight:cinnamon"
        ],
        "festive_delight:christmas_tea",
        0.35,
        200,
        "minecraft:glass_bottle"
    )
    
    event.shaped(
        "festive_delight:sugar_icing_block",
        [
            "XX",
            "XX"
        ],
        {
            X: "festive_delight:sugar_icing"
        }
    )

    event.shapeless(
        "4x festive_delight:sugar_icing",
        [
            "festive_delight:sugar_icing_block"
        ]
    )
})