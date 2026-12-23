ServerEvents.recipes(event => {
    const blacklist = [
        "cobblemon:sinister_tea", 
        "cobblemon:candied_apple", 
        "cobblemon:medicinal_brew",
        "cobblemon:aprijuice_red",
        "cobblemon:aprijuice_yellow",
        "cobblemon:aprijuice_green",
        "cobblemon:aprijuice_blue",
        "cobblemon:aprijuice_pink",
        "cobblemon:aprijuice_black",
        "cobblemon:aprijuice_white",
        "cobblemon:ponigiri",
        "cobblemon:poke_bait"
    ]

    const containers = [
        "minecraft:bowl",
        "minecraft:glass_bottle",
        "minecraft:stick"
    ]

    event.forEachRecipe(
        { type: "cobblemon:cooking_pot_shapeless", not: { output: /minecraft:*/ } }, 
        recipe => {
            if (blacklist.includes(recipe.getOriginalRecipeResult().id))
                return

            let container;
            const ingredientsJson = []
            recipe.getOriginalRecipeIngredients().forEach(i => {
                let contained = false

                if (container === undefined && recipe.getOriginalRecipeResult().count == 1) {
                    containers.forEach(c => {
                        if (i.test(c)) {
                            container = c
                            contained = true
                        }
                    })
                }
                
                if (!contained)
                    ingredientsJson.push(i.toJson())
            })

            if (ingredientsJson.length > 6)
                return

            const recipeJson = {
                "type": "farmersdelight:cooking",
                "ingredients": ingredientsJson,
                "recipe_book_tab": "misc",
                "result": {
                    "count": recipe.getOriginalRecipeResult().count,
                    "id": recipe.getOriginalRecipeResult().id
                },
                "cookingtime": 100
            }

            if (container !== undefined)
                recipeJson.container = {"id":container}

            event.custom(recipeJson)
        }
    )

    const apples = [
        "minecraft:apple",
        "#cobblemon:apples"
    ]
    apples.forEach(apple => {
        event.recipes.farmersdelight.cooking(
            "misc",
            [
                apple,
                "minecraft:sugar"
            ],
            "cobblemon:candied_apple",
            0,
            100,
            "minecraft:stick"
        )
    })
    
    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "cobblemon:medicinal_leek"
        ],
        "cobblemon:medicinal_brew",
        0,
        100,
        "minecraft:glass_bottle"
    )
    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "minecraft:potion",
            "cobblemon:medicinal_leek"
        ],
        "cobblemon:medicinal_brew",
        0,
        100
    )

    const teaCups = [
        ["minecraft:bowl", "cobblemon:food_colour=[]"],
        ["cobblemon:masterpiece_teacup", 'food={can_always_eat:1b,nutrition:0,saturation:0.0f,using_converts_to:{id:"cobblemon:masterpiece_teacup"}},custom_model_data=2,cobblemon:food_colour=[]'],
        ["cobblemon:unremarkable_teacup", 'food={can_always_eat:1b,nutrition:0,saturation:0.0f,using_converts_to:{id:"cobblemon:unremarkable_teacup"}},custom_model_data=3,cobblemon:food_colour=[]']
    ]
    const buckets = [
        "minecraft:water_bucket",
        "minecraft:milk_bucket"
    ]
    teaCups.forEach(teaCup => {
        buckets.forEach(bucket => {
            event.recipes.farmersdelight.cooking(
                "misc",
                [
                    teaCup[0],
                    teaCup[0],
                    teaCup[0],
                    bucket
                ],
                `3x cobblemon:sinister_tea[${teaCup[1]}]`,
                0,
                100
            )
        })
    })

    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "cobblemon:hearty_grains",
            "cobblemon:hearty_grains",
            "cobblemon:hearty_grains",
            "minecraft:dried_kelp"
        ],
        "3x cobblemon:ponigiri[cobblemon:food_colour=[],cobblemon:food={hunger:2,saturation:2.2f}]",
        0,
        100
    )

    const apricorns = [
        ["red", "ACCELERATION:2,STAMINA:-1"],
        ["yellow", "SKILL:-1,STAMINA:2"],
        ["green", "JUMP:2,SPEED:-1"],
        ["blue", "JUMP:-1,SKILL:2"],
        ["pink", "ACCELERATION:-1,SPEED:2"],
        ["black", ""],
        ["white", "ACCELERATION:-2,JUMP:-2,SKILL:-2,SPEED:-2,STAMINA:-2"]
    ]
    apricorns.forEach(apricorn => {
        event.recipes.farmersdelight.cooking(
            "misc",
            [
                "cobblemon:pep_up_flower",
                "cobblemon:energy_root"
            ],
            `cobblemon:aprijuice_${apricorn[0]}[cobblemon:ride_boosts={boosts:{${apricorn[1]}}}]`,
            0,
            100,
            `cobblemon:${apricorn[0]}_apricorn`
        )
    })

    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "minecraft:honey_bottle",
            "#c:mushrooms",
            "minecraft:wheat"
        ],
        "4x cobblemon:poke_bait[cobblemon:bait_effects=[],cobblemon:food_colour=[]]",
        0,
        100
    )
})