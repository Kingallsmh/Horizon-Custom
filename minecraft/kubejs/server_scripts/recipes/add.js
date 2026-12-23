ServerEvents.recipes(event => {
    event.recipes.createHaunting(
        [
            CreateItem.of("mega_showdown:stellar_tera_shard", 0.1)
        ],
        Ingredient.of("#cobblemon:type_gems")
    )
    global.types.forEach(type => {
        event.recipes.createHaunting(
            [
                CreateItem.of("4x mega_showdown:stellar_tera_shard", 0.1)
            ],
            `cobblemon:${type}_gem_block`
        )
    })
    event.recipes.createHaunting(
        [
            CreateItem.of("mega_showdown:stellar_tera_shard", 0.1)
        ],
        Ingredient.of("#mega_showdown:tera_shard")
    )

    const chalkColors = [
        ["light_gray", "12435390"],
        ["gray", "8487557"],
        ["black", "2895150"],
        ["brown", "12548931"],
        ["red", "16079433"],
        ["orange", "16751165"],
        ["yellow", "16767818"],
        ["lime", "11202632"],
        ["green", "7915324"],
        ["cyan", "3661010"],
        ["light_blue", "9823229"],
        ["blue", "5604344"],
        ["purple", "12607999"],
        ["magenta", "16277188"],
        ["pink", "16746409"]
    ]
    chalkColors.forEach(chalkColor => {
        event.shapeless(
            Item.of(`chalk:chalk[dyed_color={rgb:${chalkColor[1]}}]`),
            [
                `natures_spirit:${chalkColor[0]}_chalk`
            ]
        )
    })
    event.shapeless(
        Item.of("chalk:chalk"),
        [
            "natures_spirit:white_chalk"
        ]
    )

    event.recipes.createCompacting(
        'minecraft:deepslate',
        [
            'minecraft:stone',
            Fluid.of('minecraft:lava', 1000)
        ]
    )
    event.recipes.createCompacting(
        'minecraft:cobbled_deepslate',
        [
            'minecraft:cobblestone',
            Fluid.of('minecraft:lava', 1000)
        ]
    )

    event.shapeless(
        "cobblemon:apricorn_log",
        [
            "#cobblemon:apricorn_sprouts"
        ]
    )
    event.shapeless(
        "cobblemon:apricorn_log",
        [
            "#cobblemon:apricorns"
        ]
    )

    event.shaped(
        "minecraft:bundle",
        [
            "S",
            "L"
        ],
        {
            S: "minecraft:string",
            L: "minecraft:leather"
        }
    )

    event.shaped(
        Item.of("minecraft:chest", 4),
        [
            "LLL",
            "L L",
            "LLL"
        ],
        {
            L: "#minecraft:logs"
        }
    )

    event.shaped(
        "minecraft:dispenser",
        [
            " IS",
            "IDS",
            " IS"
        ],
        {
            S: "minecraft:string",
            I: "minecraft:stick",
            D: "minecraft:dropper"
        }
    )

    event.shaped(
        "minecraft:repeater",
        [
            "R R",
            "IRI",
            "SSS"
        ],
        {
            R: "minecraft:redstone",
            I: "minecraft:stick",
            S: "minecraft:stone"
        }
    )

    const minecarts = [
        ["minecraft:hopper", "minecraft:hopper_minecart"],
        ["minecraft:chest", "minecraft:chest_minecart"],
        ["minecraft:furnace", "minecraft:furnace_minecart"],
        ["minecraft:tnt", "minecraft:tnt_minecart"],
        ["oreganized:shrapnel_bomb", "oreganized:shrapnel_bomb_minecart"],
        ["minecraft:jukebox", "etched:jukebox_minecart"]
    ]
    minecarts.forEach(minecart => {
        event.shaped(
            minecart[1],
            [
                "IBI",
                "III"
            ],
            {
                I: "minecraft:iron_ingot",
                B: minecart[0]
            }
        )
    })

    event.shaped(
        "ribbits:swamp_lantern",
        [
            "CCC",
            "CTC",
            "CCC"
        ],
        {
            C: "create:copper_nugget",
            T: "minecraft:torch"
        }
    )

    const fungi = [
        "minecraft:brown_mushroom",
        "minecraft:red_mushroom",
        "natures_spirit:shiitake_mushroom",
        "minecraft:crimson_fungus",
        "minecraft:warped_fungus",
        "farmersdelight:brown_mushroom_colony",
        "farmersdelight:red_mushroom_colony",
        "mynethersdelight:crimson_fungus_colony",
        "mynethersdelight:warped_fungus_colony"
    ]
    fungi.forEach(fungus => 
        event.recipes.create.item_application("endersdelight:amberveil", [fungus, "endersdelight:amberveil"]).keepHeldItem()
    )

    event.recipes.farmersdelight.cutting(
        "endersdelight:ethereal_saffron",
        "#c:tools/knife",
        [
            "2x endersdelight:ethereal_saffron",
        ]
    )

    event.recipes.farmersdelight.cooking(
        "meals",
        [
            "#c:foods/shulker_meat",
            "ends_delight:dried_endermite_meat",
            "ends_delight:chorus_sauce",
            "#horizon:fungi",
            "#c:foods/pasta"
        ],
        "2x ends_delight:ender_noodle",
        1,
        200
    ).id("ends_delight:food/ender_noodle")

    event.shaped(
        "2x strawstatues:straw_statue",
        [
            'XXX',
            ' X ',
            'XSX'
        ],
        {
            X: "minecraft:stick",
            S: "farmersdelight:straw_bale"
        }
    )

    event.shaped(
        "dummmmmmy:target_dummy",
        [
            'S',
            'X'
        ],
        {
            X: "minecraft:armor_stand",
            S: "farmersdelight:straw_bale"
        }
    )

    event.recipes.createMilling(
        [
            "minecraft:dirt",
            CreateItem.of("minecraft:flint", 0.10)
        ],
        "minecraft:coarse_dirt"
    )

    event.recipes.createEmptying(
        [
            Fluid.of("minecraft:lava", 100),
            "endrem:nether_eye"
        ],
        "endrem:nether_eye"
    )

    event.recipes.createEmptying(
        [
            Fluid.of("minecraft:water"),
            "endrem:exotic_eye"
        ],
        "endrem:exotic_eye"
    )
    
    const minecraftCorals = [
        "tube",
        "brain",
        "bubble",
        "fire",
        "horn"
    ]

    const upgradeAquaticCorals = [
        "acan",
        "finger",
        "star",
        "moss",
        "petal",
        "branch",
        "rock",
        "pillow",
        "silk",
        "chrome"
    ]

    const coralBlocks = [
        "",
        "_block",
        "_fan"
    ]

    coralBlocks.forEach(coralBlock => {
        minecraftCorals.forEach(minecraftCoral => {
            event.recipes.create.item_application(
                `minecraft:${minecraftCoral}_coral${coralBlock}`,
                [
                    `minecraft:dead_${minecraftCoral}_coral${coralBlock}`,
                    "endrem:exotic_eye"
                ]
            ).keepHeldItem()
        })
        upgradeAquaticCorals.forEach(upgradeAquaticCoral => {
            event.recipes.create.item_application(
                `upgrade_aquatic:${upgradeAquaticCoral}_coral${coralBlock}`,
                [
                    `upgrade_aquatic:dead_${upgradeAquaticCoral}_coral${coralBlock}`,
                    "endrem:exotic_eye"
                ]
            ).keepHeldItem()
        })
        event.recipes.create.item_application(
            `upgrade_aquatic:prismarine_coral${coralBlock}`,
            [
                `upgrade_aquatic:elder_prismarine_coral${coralBlock}`,
                "endrem:exotic_eye"
            ]
        ).keepHeldItem()
    })

    event.recipes.createMilling(
        [
            CreateItem.of("minecraft:nether_star", 0.20)
        ],
        "endrem:wither_eye"
    )

    event.recipes.createSplashing(
        [
            "upgrade_aquatic:driftwood_log"
        ],
        Ingredient.of("#horizon:logs_except_driftwood")
    )

    event.recipes.stonecutting(
        "minecraft:sunflower",
        "adorablehamsterpets:sunflower_block"
    )

    event.recipes.stonecutting(
        "adorablehamsterpets:sunflower_block",
        "minecraft:sunflower"
    )

    event.recipes.createHaunting(
        [
            "minecraft:mycelium"
        ],
        "minecraft:grass_block"
    )

    event.recipes.createCompacting(
        "minecraft:red_mushroom_block",
        [
            "4x minecraft:red_mushroom"
        ]
    )

    event.recipes.createCompacting(
        "minecraft:brown_mushroom_block",
        [
            "4x minecraft:brown_mushroom"
        ]
    )

    event.recipes.createCompacting(
        "natures_spirit:shiitake_mushroom_block",
        [
            "4x natures_spirit:shiitake_mushroom"
        ]
    )

    event.recipes.createCompacting(
        "minecraft:mushroom_stem",
        [
            "2x minecraft:red_mushroom",
            "2x minecraft:brown_mushroom"
        ]
    )

    event.shaped(
        "kubejs:charging_station",
        [
            "QCQ",
            "I I",
            "QCQ"
        ],
        {
            C: "minecraft:copper_ingot",
            I: "minecraft:iron_ingot",
            Q: "minecraft:quartz_block"
        }
    )

    event.shaped(
        "4x kubejs:spleef_block",
        [
            "CS",
            "SC"
        ],
        {
            C: "minecraft:cobblestone",
            S: "minecraft:snow_block"
        }
    )

    event.recipes.farmersdelight.cooking(
        "misc",
        [
            "#create:pulpifiable",
            "#create:pulpifiable",
            "#create:pulpifiable",
            "#create:pulpifiable",
            "minecraft:potion"
        ],
        "create:pulp",
        0,
        100
    )

    event.recipes.farmersdelight.cutting(
        "create:pulp",
        "#c:tools/rolling_pin",
        [
            "create:cardboard"
        ],
        "ubesdelight:block_baking_mat_rolling_pin"
    )

    event.smelting("le_fishe_au_chocolat:le_fishe_au_chocolat_grille", "le_fishe_au_chocolat:le_fishe_au_chocolat")
    event.smelting("le_fishe_au_chocolat:le_saumon_au_chocolat_grille", "le_fishe_au_chocolat:le_saumon_au_chocolat")

    event.shapeless(
        "envelope:letter_and_quill",
        [
            "starcatcher:letter"
        ]
    )

    event.shapeless(
        "4x farmersdelight:milk_bottle",
        [
            "minecraft:milk_bucket",
            "minecraft:glass_bottle",
            "minecraft:glass_bottle",
            "minecraft:glass_bottle",
            "minecraft:glass_bottle"
        ]
    )

    event.shapeless(
        "minecraft:milk_bucket",
        [
            "minecraft:bucket",
            "farmersdelight:milk_bottle",
            "farmersdelight:milk_bottle",
            "farmersdelight:milk_bottle",
            "farmersdelight:milk_bottle"
        ]
    )

    function salvage(input, outputContainer, outputBlock) {
        event.custom({
            "type": "farmersdelight:cutting",
            "ingredients": [
                {
                    "item": input
                }
            ],
            "result": [
                {
                    "item": {
                        "count": 1,
                        "id": outputContainer
                    }
                },
                {
                    "item": {
                        "count": 1,
                        "id": outputBlock
                    }
                }
            ],
            "tool": [
                {
                    "type": "farmersdelight:item_ability",
                    "action": "hoe_dig"
                },
                {
                    "tag": "minecraft:hoes"
                }
            ]
        })
    }
    const salvageMinecarts = [
        ["oreganized:shrapnel_bomb_minecart", "minecraft:minecart", "oreganized:shrapnel_bomb"],
        ["etched:jukebox_minecart", "minecraft:minecart", "minecraft:jukebox"]
    ]
    salvageMinecarts.forEach(minecart => salvage(minecart[0], minecart[1], minecart[2]))
    const boats = [
        ["minecraft", "pale_oak"],
        ["atmospheric", "rosewood"],
        ["atmospheric", "morado"],
        ["atmospheric", "yucca"],
        ["atmospheric", "laurel"],
        ["atmospheric", "aspen"],
        ["atmospheric", "kousa"],
        ["atmospheric", "grimwood"],
        ["autumnity", "maple"],
        ["environmental", "willow"],
        ["environmental", "pine"],
        ["environmental", "plum"],
        ["environmental", "wisteria"],
        ["upgrade_aquatic", "driftwood"],
        ["upgrade_aquatic", "river"],
        ["natures_spirit", "redwood"],
        ["natures_spirit", "sugi"],
        ["natures_spirit", "wisteria"],
        ["natures_spirit", "fir"],
        ["natures_spirit", "willow"],
        ["natures_spirit", "aspen"],
        ["natures_spirit", "maple"],
        ["natures_spirit", "cypress"],
        ["natures_spirit", "olive"],
        ["natures_spirit", "joshua"],
        ["natures_spirit", "ghaf"],
        ["natures_spirit", "palo_verde"],
        ["natures_spirit", "coconut"],
        ["natures_spirit", "cedar"],
        ["natures_spirit", "larch"],
        ["natures_spirit", "mahogany"],
        ["natures_spirit", "saxaul"],
        ["cobblemon", "apricorn"],
        ["cobblemon", "saccharine"],
        ["ecologics", "coconut"],
        ["ecologics", "walnut"],
        ["ecologics", "azalea"],
        ["ecologics", "flowering_azalea"]
    ]
    boats.forEach(boat => salvage(`${boat[0]}:${boat[1]}_chest_boat`, `${boat[0]}:${boat[1]}_boat`, "minecraft:chest"))

    event.shaped(
        "minecraft:golden_apple",
        [
            "SSS",
            "SXS",
            "SSS"
        ],
        {
            S: "minecraft:gold_ingot",
            X: "#cobblemon:apples"
        }
    )

    event.recipes.createMilling(
        [
            "3x neapolitan:ice_cubes"
        ],
        "minecraft:ice"
    )

    event.shapeless(
        'patchouli:guide_book[patchouli:book="animal_pen:guide_book"]',
        [
            "minecraft:book",
            "animal_pen:animal_cage"
        ]
    )

    // TEMPORARY
    event.custom({
        "type": "envelope:mail_crafting",
        "address": "horizon:pokemon_laboratory",
        "ingredients": [
            {
                "item": "simpletms:case_tm"
            }
        ],
        "result": {
            "count": 1,
            "id": "envelope:package",
            "components": {
                "envelope:package_contents": [
                    {
                        "count": 4,
                        "id": "minecraft:chest"
                    },
                    {
                        "count": 2,
                        "id":  "minecraft:diamond"
                    },
                    {
                        "count": 2,
                        "id":  "minecraft:leather"
                    },
                    {
                        "count": 1,
                        "id":  "cobblemon:blank_tm"
                    }
                ]
            }
        }
    })

    // TEMPORARY
    event.custom({
        "type": "envelope:mail_crafting",
        "address": "horizon:pokemon_laboratory",
        "ingredients": [
            {
                "item": "simpletms:case_tr"
            }
        ],
        "result": {
            "count": 1,
            "id": "envelope:package",
            "components": {
                "envelope:package_contents": [
                    {
                        "count": 4,
                        "id": "minecraft:chest"
                    },
                    {
                        "count": 2,
                        "id":  "minecraft:iron_ingot"
                    },
                    {
                        "count": 2,
                        "id":  "minecraft:leather"
                    },
                    {
                        "count": 1,
                        "id":  "cobblemon:blank_tm"
                    }
                ]
            }
        }
    })

    // TEMPORARY
    event.custom({
        "type": "envelope:mail_crafting",
        "address": "horizon:pokemon_laboratory",
        "ingredients": [
            {
                "item": "simpletms:machine_tm"
            }
        ],
        "result": {
            "count": 1,
            "id": "envelope:package",
            "components": {
                "envelope:package_contents": [
                    {
                        "count": 1,
                        "id":  "simpletms:case_tm"
                    },
                    {
                        "count": 1,
                        "id":  "simpletms:case_tr"
                    },
                    {
                        "count": 1,
                        "id":  "cobblemon:pc"
                    }
                ]
            }
        }
    })
    
    event.custom({
        "type": "envelope:mail_crafting",
        "address": "envelope:mail_service",
        "ingredients": [
            {
                "item": "numismatics:crown"
            }
        ],
        "result": {
            "count": 1,
            "id": "kubejs:pigeon_cage"
        }
    })
    
    const containers = [
        ["createdeco:$_shipping_container", "#createdeco:shipping_containers"],
        ["dndecor:$_container", "#dndecor:non_solid_containers_decor"],
        ["dndecor:solid_$_container", "#dndecor:solid_containers_decor"],
        ["create_vibrant_vaults:$_item_vault"],
        ["create_vibrant_vaults:$_shipping_container"],
        ["create_vibrant_vaults:$_basic_shipping_container"]
    ]
    containers.forEach(container => {
        Color.DYE.forEach(color => {
            containers.forEach(container2 => {
                if (container[0] != container2[0]) {
                    event.recipes.stonecutting(
                        container[0].replace("$", color),
                        container2[0].replace("$", color)
                    )
                }
            })
            if (container.length > 1) {
                event.shapeless(
                    container[0].replace("$", color),
                    [
                        container[1],
                        `minecraft:${color}_dye`
                    ]
                )
            }
        })
    })
})