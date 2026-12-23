ServerEvents.recipes(event => {
    event.replaceInput(
        { output: "hooked:redstone_hook" },
        "minecraft:redstone",
        "ores:adamantite_ingot"
    )
    event.replaceInput(
        { output: "hooked:redstone_hook" },
        "minecraft:redstone_block",
        "ores:viridium_ingot"
    )
    
    event.replaceInput(
        { output: "shrink:shrinking_device" },
        "minecraft:iron_ingot",
        "ores:magnite_ingot"
    )
    event.replaceInput(
        { output: "shrink:shrinking_device" },
        "#c:ender_pearls",
        "artifacts:charm_of_shrinking"
    )
    event.replaceInput(
        { output: "shrink:shrinking_device" },
        "minecraft:stone_button",
        "mega_showdown:max_mushroom"
    )
    
    event.recipes.create.crushing(
        [
            CreateItem.of("create:crushed_raw_gold", 0.2),
            CreateItem.of("minecraft:gold_nugget", 0.2),
            CreateItem.of("oreganized:electrum_nugget", 0.05)
        ],
        Ingredient.of("#create:stone_types/ochrum")
    ).processingTime(250).id("create:crushing/ochrum_recycling")
    
    event.recipes.create.crushing(
        [
            CreateItem.of("minecraft:flint", 0.25),
            CreateItem.of("minecraft:gold_nugget", 0.1),
            CreateItem.of("create:copper_nugget", 0.1),
            CreateItem.of("create:zinc_nugget", 0.1),
            CreateItem.of("minecraft:iron_nugget", 0.1),
            CreateItem.of("oreganized:electrum_nugget", 0.05)
        ],
        Ingredient.of("#create:stone_types/tuff")
    ).processingTime(350).id("create:crushing/tuff_recycling")

    event.recipes.farmersdelight.cutting(
        "adorablehamsterpets:cucumber",
        "#c:tools/knife",
        [
            "2x culturaldelights:cut_cucumber"
        ]
    )

    event.replaceInput(
        { output: "ae2:quartz_glass" },
        "#c:glass_blocks",
        "#horizon:glass_except_quartz"
    )

    event.replaceInput(
        { output: "minecraft:dark_prismarine" },
        "minecraft:ink_sac",
        "minecraft:black_dye"
    )

    event.shaped(
        "cobblemon_secret_base_trainer:battle_clone",
        [
            "EME",
            "PSP",
            "EPE"
        ],
        {
            E: "ores:mythril_ingot",
            M: "cobblemon:mirror_herb",
            P: "ores:adamantite_ingot",
            S: "strawstatues:straw_statue"
        }
    ).id("cobblemon_secret_base_trainer:battle_clone")

    event.replaceInput(
        { id: "create:haunting/soul_soil" },
        "#minecraft:dirt",
        "#horizon:dirt_except_grass"
    )

    event.replaceInput(
        { id: "mechtrowel:ae2_template" },
        "ae2:sky_dust",
        "ae2:charged_certus_quartz_crystal"
    )

    event.forEachRecipe(
        { mod: "rusticdelight", type: "crafting_shapeless", input: /^rusticdelight:(.*_)?coffee$/, output: /^rusticdelight:.*_coffee$/ },
        recipe => {
            const ingredientJson = [];
            recipe.getOriginalRecipeIngredients().forEach(ingredient => {
                ingredientJson.push(ingredient.toJson())
            })

            const recipeJson = {
                "type": "farmersdelight:cooking",
                "ingredients": ingredientJson,
                "recipe_book_tab": "drinks",
                "result": {
                    "count": recipe.originalRecipeResult.count,
                    "id": recipe.originalRecipeResult.id
                }
            }

            event.custom(recipeJson).id(recipe.getId())
        }
    )

    event.shapeless(
        Item.of("7x adorablehamsterpets:cheese"),
        [
            "natures_spirit:cheese_bucket"
        ]
    ).id("adorablehamsterpets:cheese")

    event.shapeless(
        Item.of("starcatcher:letter"),
        [
            "envelope:letter_and_quill"
        ]
    ).id("starcatcher:letter")

    event.shapeless(
        "companions:croissant_dragon_chocolate_armor",
        [
            "horizondelight:chocolate_cake",
            "horizondelight:chocolate_cake",
            "knightlib:filled_grail"
        ]
    ).id("companions:croissant_dragon_chocolate_armor")
    event.shapeless(
        "companions:croissant_dragon_chocolate_armor",
        [
            "neapolitan:chocolate_cake",
            "neapolitan:chocolate_cake",
            "knightlib:filled_grail"
        ]
    )
    event.shapeless(
        "companions:croissant_dragon_vanilla_armor",
        [
            "neapolitan:vanilla_cake",
            "neapolitan:vanilla_cake",
            "knightlib:filled_grail"
        ]
    ).id("companions:croissant_dragon_vanilla_armor")
    event.shapeless(
        "companions:croissant_dragon_strawberry_armor",
        [
            "neapolitan:strawberry_cake",
            "neapolitan:strawberry_cake",
            "knightlib:filled_grail"
        ]
    ).id("companions:croissant_dragon_stawberry_armor")

    event.recipes.farmersdelight.cutting(
        "minersdelight:squid",
        "#c:tools/knife",
        [
            "3x minersdelight:tentacles",
            ChanceResult.of("minersdelight:tentacles", 0.5),
            "2x minecraft:ink_sac",
            "2x culturaldelights:raw_calamari"
        ]
    ).id("minersdelight:cutting/squid")
    event.recipes.farmersdelight.cutting(
        "minersdelight:glow_squid",
        "#c:tools/knife",
        [
            "3x minersdelight:tentacles",
            ChanceResult.of("minersdelight:tentacles", 0.5),
            "2x minecraft:ink_sac",
            "2x culturaldelights:raw_calamari"
        ]
    ).id("minersdelight:cutting/glow_squid")

    event.shaped(
        "5x handcrafted:wood_cup",
        [
            "X X",
            "XXX"
        ],
        {
            X: "#minecraft:wooden_slabs"
        }
    ).id("handcrafted:wood_cup")

    event.custom({
        "type": "expandeddelight:juicing",
        "container": {
            "count": 1,
            "id": "minecraft:glass_bottle"
        },
        "experience": 1.0,
        "ingredients": [
            {
            "item": "pineapple_delight:pineapple_side"
            },
            {
            "item": "minecraft:sugar"
            }
        ],
        "recipe_book_tab": "drinks",
        "result": {
            "count": 1,
            "id": "pineapple_delight:pineapple_juice"
        }
    }).id("pineapple_delight:cooking/pineapple_juice")
    event.custom({
        "type": "expandeddelight:juicing",
        "container": {
            "count": 1,
            "id": "minecraft:glass_bottle"
        },
        "experience": 1.0,
        "ingredients": [
            {
            "item": "upgrade_aquatic:pickerelweed"
            },
            {
            "item": "minecraft:sugar"
            }
        ],
        "recipe_book_tab": "drinks",
        "result": {
            "count": 1,
            "id": "abnormals_delight:pickerelweed_juice"
        }
    }).id("abnormals_delight:cooking/pickerelweed_juice")
    event.custom({
        "type": "expandeddelight:juicing",
        "container": {
            "count": 1,
            "id": "minecraft:glass_bottle"
        },
        "experience": 1.0,
        "ingredients": [
            {
            "item": "minecraft:chorus_fruit"
            },
            {
            "item": "minecraft:sugar"
            }
        ],
        "recipe_book_tab": "drinks",
        "result": {
            "count": 1,
            "id": "endersdelight:chorus_juice"
        }
    }).id("endersdelight:chorus_juice")

    event.shaped(
        "culturaldelights:cheese_block",
        [
            "XX",
            "XX"
        ],
        {
            X: "brewinandchewin:flaxen_cheese_wheel"
        }
    ).id("culturaldelights:cheese_block")
    event.shaped(
        "6x culturaldelights:cheese_wheel",
        [
            "XXX"
        ],
        {
            X: "culturaldelights:cheese_block"
        }
    ).id("culturaldelights:aging/fermenting/cheese_wheel")
    event.recipes.farmersdelight.cutting(
        "culturaldelights:cheese_block",
        "#c:tools/knife",
        [
            "4x brewinandchewin:flaxen_cheese_wheel"
        ]
    ).id("culturaldelights:cutting/cheese_wedge_block")
    event.recipes.farmersdelight.cutting(
        "culturaldelights:cheese_wheel",
        "#c:tools/knife",
        [
            "2x brewinandchewin:flaxen_cheese_wheel"
        ]
    ).id("culturaldelights:cutting/cheese_wedge")

    event.recipes.farmersdelight.cooking(
        "meals",
        [
            "ratatouille_fried_delights:french_fries",
            "#c:foods/cooked_fish",
            "farmersdelight:onion"
        ],
        "1x culturaldelights:fish_and_chips",
        1,
        400,
        "minecraft:bowl"
    ).id("cooksrecipes:fish_and_chips")
    global.fishRarities.forEach(fishRarity => 
        event.recipes.farmersdelight.cooking(
            "meals",
            [
                "ratatouille_fried_delights:french_fries",
                `starcatcher_delight:starcaught_fillet_${fishRarity}`,
                "farmersdelight:onion"
            ],
            `1x starcatcher_delight:fish_and_chips_${fishRarity}`,
            1,
            400,
            "minecraft:bowl"
        ).id(`starcatcher_delight:farmers_delight/fish_and_chips_${fishRarity}`)
    )

    event.replaceInput(
        { input: "createdeco:netherite_nugget" },
        "createdeco:netherite_nugget",
        "oreganized:netherite_nugget"
    )
})