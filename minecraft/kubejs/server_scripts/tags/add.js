ServerEvents.tags('item', event => {
    event.add("c:foods/dough", "create:dough")

    event.add("horizon:fungi", [
        "minecraft:brown_mushroom",
        "minecraft:red_mushroom",
        "natures_spirit:shiitake_mushroom",
        "minecraft:crimson_fungus",
        "minecraft:warped_fungus"
    ])

    event.add("endersdelight:enderman_loot", "ends_delight:ender_pearl_grain")

    const glassBlocks = event.get("c:glass_blocks").getObjectIds()
    glassBlocks.forEach(glassBlock => {
        if (glassBlock !== "ae2:quartz_glass" && glassBlock !== "ae2:quartz_vibrant_glass") 
            event.add("horizon:glass_except_quartz", glassBlock)
    })

    const animalPens = [
        "pen",
        "aquarium",
        "aviary"
    ]
    animalPens.forEach(animalPen => {
        event.add(`animal_pen:can_attack_${animalPen}`, "#simplyswords:swords")
    })

    const dirtBlocks = event.get("minecraft:dirt").getObjectIds()
    dirtBlocks.forEach(dirtBlock => {
        if (dirtBlock !== "minecraft:grass_block") 
            event.add("horizon:dirt_except_grass", dirtBlock)
    })

    event.add("cobblemon:held/leaves_leftovers", "create:honeyed_apple")

    event.add("cobblemon:sandwich_veggies", [
        "farmersdelight:onion",
        "farmersdelight:tomato",
        "#c:foods/leafy_green",
        "natures_spirit:olives"
    ])

    event.add("cobblemon:pokedex_screen", [
        "#c:gems/prismarine",
        "#c:gems/amethyst"
    ])

    event.add("envelope:cannot_be_packaged", "#minecraft:bundles")

    event.add("c:seeds", "culturaldelights:corn_kernels")

    event.add("starcatcher:tackle_skins", [
        "starcatcher:kimbe_smithing_template",
        "starcatcher:valley_smithing_template",
        "starcatcher:survivor_smithing_template"
    ])
    event.add("starcatcher:trash", [
        "starcatcher:lava_crab_claw",
        "starcatcher:clam",
        "starcatcher:conch",
        "starcatcher:boot",
        "starcatcher:mossy_boot",
        "starcatcher:dried_seaweed"
    ])

    event.add("c:foods/leafy_green", "farm_and_charm:lettuce")

    event.add("horizon:numismatic_extractors", [
        "kubejs:numismatic_extractor",
        "kubejs:cobalt_numismatic_extractor",
        "kubejs:adamantite_numismatic_extractor",
        "kubejs:viridium_numismatic_extractor",
        "kubejs:facebook_marketplace"
    ])

    event.add("createdeco:shipping_containers", Ingredient.of(/^createdeco:.*_shipping_container$/).getItemIds())
})

ServerEvents.tags('block', event => {
    event.add("oreganized:mineable/scribe", [
        "phantasm:crystal_glass",
        "phantasm:crystal_glass_pane",
        "phantasm:void_crystal_glass",
        "phantasm:void_crystal_glass_pane",
        "mcwwindows:white_mosaic_glass",
        "mcwwindows:orange_mosaic_glass",
        "mcwwindows:magenta_mosaic_glass",
        "mcwwindows:light_blue_mosaic_glass",
        "mcwwindows:yellow_mosaic_glass",
        "mcwwindows:lime_mosaic_glass",
        "mcwwindows:pink_mosaic_glass",
        "mcwwindows:gray_mosaic_glass",
        "mcwwindows:light_gray_mosaic_glass",
        "mcwwindows:cyan_mosaic_glass",
        "mcwwindows:purple_mosaic_glass",
        "mcwwindows:blue_mosaic_glass",
        "mcwwindows:brown_mosaic_glass",
        "mcwwindows:green_mosaic_glass",
        "mcwwindows:red_mosaic_glass",
        "mcwwindows:black_mosaic_glass",
        "mcwwindows:white_mosaic_glass_pane",
        "mcwwindows:orange_mosaic_glass_pane",
        "mcwwindows:magenta_mosaic_glass_pane",
        "mcwwindows:light_blue_mosaic_glass_pane",
        "mcwwindows:yellow_mosaic_glass_pane",
        "mcwwindows:lime_mosaic_glass_pane",
        "mcwwindows:pink_mosaic_glass_pane",
        "mcwwindows:gray_mosaic_glass_pane",
        "mcwwindows:light_gray_mosaic_glass_pane",
        "mcwwindows:cyan_mosaic_glass_pane",
        "mcwwindows:purple_mosaic_glass_pane",
        "mcwwindows:blue_mosaic_glass_pane",
        "mcwwindows:brown_mosaic_glass_pane",
        "mcwwindows:green_mosaic_glass_pane",
        "mcwwindows:red_mosaic_glass_pane",
        "mcwwindows:black_mosaic_glass_pane",
        "mcwwindows:one_way_glass",
        "mcwwindows:one_way_glass_pane",
        "create:oak_window",
        "create:spruce_window",
        "create:birch_window",
        "create:jungle_window",
        "create:acacia_window",
        "create:dark_oak_window",
        "create:mangrove_window",
        "create:crimson_window",
        "create:warped_window",
        "create:cherry_window",
        "create:bamboo_window",
        "create:ornate_iron_window",
        "create:industrial_iron_window",
        "create:weathered_iron_window"
    ])
    
    event.add("minecraft:mineable/axe", "dailyshop:daily_shop")

    event.add("cobblemon:berry_soil", [
        "mynethersdelight:resurgent_soil_farmland",
        "farm_and_charm:fertilized_farmland"
    ])
    event.add("cobblemon:galarica_nut_may_place_on", [
        "farmersdelight:rich_soil_farmland",
        "farm_and_charm:fertilized_farmland"
    ])
    event.add("cobblemon:hearty_grains_land_plantable", [
        "farmersdelight:rich_soil_farmland",
        "mynethersdelight:resurgent_soil_farmland",
        "farm_and_charm:fertilized_farmland"
    ])
    event.add("cobblemon:hearty_grains_water_plantable", [
        "farmersdelight:rich_soil_farmland",
        "farm_and_charm:fertilized_farmland"
    ])
})

ServerEvents.tags('worldgen/biome', event => {
    event.add("minecraft:is_overworld", [
        "terralith:deep_warm_ocean",
        "atmospheric:hot_springs",
        "natures_spirit:snowy_redwood_forest",
        "terralith:skylands_autumn",
        "terralith:skylands_spring",
        "terralith:skylands_summer",
        "terralith:skylands_winter"
    ])
    event.add("minecraft:is_end", [
        "phantasm:acidburnt_abysses",
        "phantasm:dreaming_den"
    ])
})