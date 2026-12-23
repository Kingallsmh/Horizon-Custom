/*
    These tags are used to group items together in EMI++, 
    so I don't have to make several lists of items to add
    to a group.
*/
ServerEvents.tags('item', event => {
    event.add("storagedrawers:full_drawers_1x1", Ingredient.of(/^storagedrawers:.*_full_drawers_1$/).getItemIds())
    event.add("storagedrawers:full_drawers_2x2", Ingredient.of(/^storagedrawers:.*_full_drawers_2$/).getItemIds())
    event.add("storagedrawers:full_drawers_4x4", Ingredient.of(/^storagedrawers:.*_full_drawers_4$/).getItemIds())
    event.add("storagedrawers:half_drawers_1x1", Ingredient.of(/^storagedrawers:.*_half_drawers_1$/).getItemIds())
    event.add("storagedrawers:half_drawers_2x2", Ingredient.of(/^storagedrawers:.*_half_drawers_2$/).except(/^storagedrawers:(.*_)?compacting_half_drawers_2$/).getItemIds())
    event.add("storagedrawers:half_drawers_4x4", Ingredient.of(/^storagedrawers:.*_half_drawers_4$/).getItemIds())
    event.add("storagedrawers:compacting_drawers", Ingredient.of(/^storagedrawers:compacting_.*$/).getItemIds())
    event.add("storagedrawers:trims", Ingredient.of(/^storagedrawers:.*_trim$/).getItemIds())

    event.add("c:buckets/entity_water", [
        Ingredient.of(/^tide:.*_bucket$/).getItemIds(),
        "starcatcher:starcaught_bucket"
    ])

    event.add("horizon:boats", 
        Ingredient.of(/^.*:.*_boat/)
            .except(/^.*:.*_(chest|furnace|tackle_box)_boat/)
            .except("#supplementaries:cannon_boats")
        .getItemIds()
    )
    event.add("horizon:boats", "minecraft:bamboo_raft")

    event.add("oreganized:waxed_concrete_powders", Ingredient.of(/^oreganized:waxed_.*_concrete_powder$/).getItemIds())

    event.add("minecraft:stained_glasses", Ingredient.of(/^minecraft:.*_stained_glass$/).getItemIds())
    event.add("minecraft:stained_glass_panes", Ingredient.of(/^minecraft:.*_stained_glass_pane$/).getItemIds())

    event.add("natures_spirit:paper_lanterns", Ingredient.of(/^natures_spirit:.*_paper_lantern$/).getItemIds())

    event.add("waystones:portstones", Ingredient.of(/^waystones:.*_portstone$/).getItemIds())

    const copperBlocks = [
        "minecraft:copper_block",
        "minecraft:chiseled_copper",
        "minecraft:copper_grate",
        "minecraft:cut_copper",
        "minecraft:cut_copper_stairs",
        "minecraft:cut_copper_slab",
        "minecraft:copper_door",
        "minecraft:copper_trapdoor",
        "minecraft:copper_bulb",
        "create:copper_shingles",
        "create:copper_shingle_slab",
        "create:copper_shingle_stairs",
        "create:copper_tiles",
        "create:copper_tile_slab",
        "create:copper_tile_stairs",
        "friendsandfoes:copper_button",
        "minecraft:lightning_rod",
        "dndecor:copper_floor"
    ]
    event.add("horizon:pure_copper_blocks", copperBlocks)
    event.add("horizon:exposed_copper_blocks", 
        Ingredient.of([/^.*:exposed_(.*_)?copper(_.*$)?/, "friendsandfoes:exposed_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:weathered_copper_blocks", 
        Ingredient.of([/^.*:weathered_(.*_)?copper(_.*$)?/, "friendsandfoes:weathered_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:oxidized_copper_blocks", 
        Ingredient.of([/^.*:oxidized_(.*_)?copper(_.*$)?/, "friendsandfoes:oxidized_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:waxed_pure_copper_blocks", 
        Ingredient.of([/^.*:waxed_(.*_)?copper(_.*)?$/, "friendsandfoes:waxed_lightning_rod"])
        .except([/^.*:waxed_(exposed|weathered|oxidized)_(.*_)?copper(_.*$)?/, "@animal_pen", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:waxed_exposed_copper_blocks", 
        Ingredient.of([/^.*:waxed_exposed_(.*_)?copper(_.*$)?/, "friendsandfoes:waxed_exposed_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:waxed_weathered_copper_blocks", 
        Ingredient.of([/^.*:waxed_weathered_(.*_)?copper(_.*$)?/, "friendsandfoes:waxed_weathered_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    event.add("horizon:waxed_oxidized_copper_blocks", 
        Ingredient.of([/^.*:waxed_oxidized_(.*_)?copper(_.*$)?/, "friendsandfoes:waxed_oxidized_lightning_rod"])
        .except(["@animal_pen", "@starcatcher", "@abnormals_delight"])
        .getItemIds()
    )
    copperBlocks.forEach(copperBlock => {
        if (copperBlock === "minecraft:copper_block") {
            event.add(`horizon:copper_blocks`, [
                "minecraft:copper_block", 
                "minecraft:exposed_copper", 
                "minecraft:weathered_copper", 
                "minecraft:oxidized_copper"
            ])
            event.add(`horizon:waxed_copper_blocks`, [
                "minecraft:waxed_copper_block", 
                "minecraft:waxed_exposed_copper", 
                "minecraft:waxed_weathered_copper", 
                "minecraft:waxed_oxidized_copper"
            ])
        } else if (copperBlock === "minecraft:lightning_rod") {
            event.add(`horizon:lightning_rods`, [
                "minecraft:lightning_rod", 
                "friendsandfoes:exposed_lightning_rod", 
                "friendsandfoes:weathered_lightning_rod", 
                "friendsandfoes:oxidized_lightning_rod"
            ])
            event.add(`horizon:waxed_lightning_rods`, [
                "friendsandfoes:waxed_lightning_rod", 
                "friendsandfoes:waxed_exposed_lightning_rod", 
                "friendsandfoes:waxed_weathered_lightning_rod", 
                "friendsandfoes:waxed_oxidized_lightning_rod"
            ])
        } else {
            event.add(`horizon:${copperBlock.replace(/^.*:/, "")}${!copperBlock.endsWith("s") ? "s" : ""}`, [
                copperBlock,
                copperBlock.replace(":", ":exposed_"),
                copperBlock.replace(":", ":weathered_"),
                copperBlock.replace(":", ":oxidized_")
            ])
            event.add(`horizon:waxed_${copperBlock.replace(/^.*:/, "")}${!copperBlock.endsWith("s") ? "s" : ""}`, [
                copperBlock.replace(":", ":waxed_"),
                copperBlock.replace(":", ":waxed_exposed_"),
                copperBlock.replace(":", ":waxed_weathered_"),
                copperBlock.replace(":", ":waxed_oxidized_")
            ])
        }
    })

    event.add("upgrade_aquatic:coralstones", Ingredient.of(/^upgrade_aquatic:(.*_)?coralstone$/).except(/^upgrade_aquatic:chiseled_(.*_)?coralstone$/).getItemIds())
    event.add("upgrade_aquatic:coralstone_stairs", Ingredient.of(/^upgrade_aquatic:(.*_)?coralstone_stairs$/).getItemIds())
    event.add("upgrade_aquatic:coralstone_slabs", Ingredient.of(/^upgrade_aquatic:(.*_)?coralstone_slab$/).getItemIds())
    event.add("upgrade_aquatic:coralstone_walls", Ingredient.of(/^upgrade_aquatic:(.*_)?coralstone_wall$/).getItemIds())
    event.add("upgrade_aquatic:chiseled_coralstones", Ingredient.of(/^upgrade_aquatic:chiseled_(.*_)?coralstone$/).getItemIds())

    event.add("horizon:coral_blocks", Ingredient.of(/^(minecraft|upgrade_aquatic):.*_coral_block$/).except(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral_block$/).getItemIds())
    event.add("horizon:dead_coral_blocks", Ingredient.of(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral_block$/).getItemIds())
    event.add("horizon:corals", Ingredient.of(/^(minecraft|upgrade_aquatic):.*_coral$/).except(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral$/).getItemIds())
    event.add("horizon:dead_corals", Ingredient.of(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral$/).getItemIds())
    event.add("horizon:coral_fans", Ingredient.of(/^(minecraft|upgrade_aquatic):.*_coral_fan$/).except(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral_fan$/).getItemIds())
    event.add("horizon:dead_coral_fans", Ingredient.of(/^(minecraft|upgrade_aquatic):(dead|elder)_.*_coral_fan$/).getItemIds())

    event.add("simplyswords:longswords", Ingredient.of(/^simplyswords:.*_longsword/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:twinblades", Ingredient.of(/^simplyswords:.*twinblade/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:rapiers", Ingredient.of(/^simplyswords:.*_rapier/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:katanas", Ingredient.of(/^simplyswords:.*_katana/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:sais", Ingredient.of(/^simplyswords:.*_sai/).except("#simplyswords:uniques").getItemIds())
    event.add("horizon:spears", Ingredient.of(/^simplyswords:.*_spear/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:glaives", Ingredient.of(/^simplyswords:.*_glaive/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:warglaives", Ingredient.of(/^simplyswords:.*_warglaive/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:cutlasses", Ingredient.of(/^simplyswords:.*_cutlass/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:claymores", Ingredient.of(/^simplyswords:.*_claymore/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:greathammers", Ingredient.of(/^simplyswords:.*_greathammer/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:greataxes", Ingredient.of(/^simplyswords:.*_greataxe/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:chakrams", Ingredient.of(/^simplyswords:.*_chakram/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:scythes", Ingredient.of(/^simplyswords:.*_scythe/).except("#simplyswords:uniques").getItemIds())
    event.add("simplyswords:halberds", Ingredient.of(/^simplyswords:.*_halberd/).except("#simplyswords:uniques").getItemIds())

    event.add("mega_showdown:mega_stone", [
        "mega_showdown:abomasite",
        "mega_showdown:raichunite_x",
        "mega_showdown:raichunite_y",
        "kubejs:mega_stone"
    ])
    event.add("mega_showdown:mega_stone", Ingredient.of(/^mega_showdown:.*ite(_(x|y))?$/).except(/^mega_showdown:(deoxys_meteorite|tera_pouch_white)$/).getItemIds())
    event.add("mega_showdown:tera_pouches", Ingredient.of(/^mega_showdown:tera_pouch_.*$/).getItemIds())
    event.add("mega_showdown:memories", Ingredient.of(/^mega_showdown:.*_memory$/).getItemIds())

    event.add("beautify:lattices", Ingredient.of(/^beautify:.*_trellis$/).getItemIds())
    event.add("beautify:blinds", Ingredient.of(/^beautify:.*blinds$/).getItemIds())
    event.add("beautify:picture_frames", Ingredient.of(/^beautify:.*picture_frame$/).getItemIds())

    event.add("displaydelight:farmers_delight", Ingredient.of("@displaydelight").except([/^displaydelight:(small_)?food_plate$/, /^displaydelight:(cd|ed|df|pd|od|ad|ctd|lm|fd|bnc|acd|erd|edd|crd|mnd|nd|abd|fr|md)_.*$/]).getItemIds())
    event.add("displaydelight:corn_delight", Ingredient.of(/^displaydelight:cd_.*$/).getItemIds())
    event.add("displaydelight:expanded_delight", Ingredient.of(/^displaydelight:ed_.*$/).getItemIds())
    event.add("displaydelight:delightful", Ingredient.of(/^displaydelight:df_.*$/).getItemIds())
    event.add("displaydelight:pineapple_delight", Ingredient.of(/^displaydelight:pd_.*$/).getItemIds())
    event.add("displaydelight:oceans_delight", Ingredient.of(/^displaydelight:od_.*$/).getItemIds())
    event.add("displaydelight:alexs_delight", Ingredient.of(/^displaydelight:ad_.*$/).getItemIds())
    event.add("displaydelight:cultural_delights", Ingredient.of(/^displaydelight:ctd_.*$/).getItemIds())
    event.add("displaydelight:large_meals", Ingredient.of(/^displaydelight:lm_.*$/).getItemIds())
    event.add("displaydelight:festive_delight", Ingredient.of(/^displaydelight:fd_.*$/).getItemIds())
    event.add("displaydelight:brewin_and_chewin", Ingredient.of(/^displaydelight:bnc_.*$/).getItemIds())
    event.add("displaydelight:aquaculture_delight", Ingredient.of(/^displaydelight:acd_.*$/).getItemIds())
    event.add("displaydelight:enders_delight", Ingredient.of(/^displaydelight:erd_.*$/).getItemIds())
    event.add("displaydelight:ends_delight", Ingredient.of(/^displaydelight:edd_.*$/).getItemIds())
    event.add("displaydelight:crabbers_delight", Ingredient.of(/^displaydelight:crd_.*$/).getItemIds())
    event.add("displaydelight:my_nethers_delight", Ingredient.of(/^displaydelight:mnd_.*$/).getItemIds())
    event.add("displaydelight:nethers_delight", Ingredient.of(/^displaydelight:nd_.*$/).getItemIds())
    event.add("displaydelight:abnormals_delight", Ingredient.of(/^displaydelight:abd_.*$/).getItemIds())
    event.add("displaydelight:farmers_respite", Ingredient.of(/^displaydelight:fr_.*$/).getItemIds())
    event.add("displaydelight:miners_delight", Ingredient.of(/^displaydelight:md_.*$/).getItemIds())

    event.add("cobblemon:mulches", Ingredient.of(/^cobblemon:.*_mulch$/).getItemIds())
    event.add("cobblemon:berries/mutation_result", "cobblemon:eggant_berry")

    event.add("kaleidoscope_tavern:string_lights", Ingredient.of(/^kaleidoscope_tavern:string_lights_.*$/).getItemIds())
    event.add("kaleidoscope_tavern:sofas", Ingredient.of(/^kaleidoscope_tavern:.*_sofa$/).getItemIds())
    event.add("kaleidoscope_tavern:bar_stools", Ingredient.of(/^kaleidoscope_tavern:.*_bar_stool$/).getItemIds())
    event.add("kaleidoscope_tavern:sandwich_boards", Ingredient.of(/^kaleidoscope_tavern:.*_sandwich_board$/).getItemIds())
    event.add("kaleidoscope_tavern:paintings", Ingredient.of(/^kaleidoscope_tavern:.*_painting$/).getItemIds())

    event.add("bettercampfirepot:copper_campfire_pots", Ingredient.of(/^bettercampfirepot:copper_.*_campfire_pot$/).getItemIds())
    event.add("bettercampfirepot:iron_campfire_pots", Ingredient.of(/^bettercampfirepot:iron_.*_campfire_pot$/).getItemIds())
    event.add("bettercampfirepot:gold_campfire_pots", Ingredient.of(/^bettercampfirepot:gold_.*_campfire_pot$/).getItemIds())
    event.add("bettercampfirepot:diamond_campfire_pots", Ingredient.of(/^bettercampfirepot:diamond_.*_campfire_pot$/).getItemIds())
    event.add("bettercampfirepot:emerald_campfire_pots", Ingredient.of(/^bettercampfirepot:emerald_.*_campfire_pot$/).getItemIds())
    event.add("bettercampfirepot:netherite_campfire_pots", Ingredient.of(/^bettercampfirepot:netherite_.*_campfire_pot$/).getItemIds())

    event.add("bettercampfirepot:vanilla_upgrades", Ingredient.of(/^bettercampfirepot:vanilla_to_.*_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:copper_upgrades", Ingredient.of(/^bettercampfirepot:copper_to_.*_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:iron_upgrades", Ingredient.of(/^bettercampfirepot:iron_to_.*_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:gold_upgrades", Ingredient.of(/^bettercampfirepot:gold_to_.*_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:diamond_upgrades", Ingredient.of(/^bettercampfirepot:diamond_to_.*_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:emerald_upgrades", Ingredient.of(/^bettercampfirepot:emerald_to_.*_tier_upgrade$/).getItemIds())

    event.add("bettercampfirepot:to_iron_upgrades", Ingredient.of(/^bettercampfirepot:.*_to_iron_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:to_gold_upgrades", Ingredient.of(/^bettercampfirepot:.*_to_gold_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:to_diamond_upgrades", Ingredient.of(/^bettercampfirepot:.*_to_diamond_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:to_emerald_upgrades", Ingredient.of(/^bettercampfirepot:.*_to_emerald_tier_upgrade$/).getItemIds())
    event.add("bettercampfirepot:to_netherite_upgrades", Ingredient.of(/^bettercampfirepot:.*_to_netherite_tier_upgrade$/).getItemIds())

    event.add("horizon:logs", Ingredient.of(/^.*:.*_log$/).except(/^.*:stripped_.*_log$/).getItemIds())
    event.add("horizon:woods", Ingredient.of(/^.*:.*_wood$/).except(/^(.*:stripped_.*_wood|mcwholidays:pile_of_.*_wood|ubesdelight:rolling_pin_wood|farm_and_charm:silo_wood)$/).getItemIds())
    event.add("horizon:woods", [
        "atmospheric:rosewood",
        "atmospheric:grimwood",
        "upgrade_aquatic:driftwood"
    ])
})

ServerEvents.tags('fluid', event => {
    event.add("brewinandchewin:fermented_drinks", [
        "brewinandchewin:beer",
        "brewinandchewin:vodka",
        "brewinandchewin:mead",
        "brewinandchewin:rice_wine",
        "brewinandchewin:egg_grog",
        "brewinandchewin:strongroot_ale",
        "brewinandchewin:saccharine_rum",
        "brewinandchewin:pale_jane",
        "brewinandchewin:salty_folly",
        "brewinandchewin:steel_toe_stout",
        "brewinandchewin:glittering_grenadine",
        "brewinandchewin:bloody_mary",
        "brewinandchewin:red_rum",
        "brewinandchewin:withering_dross",
        "brewinandchewin:kombucha",
        "brewinandchewin:dread_nog"
    ])
    event.add("kaleidoscope_tavern:juices", [
        "kaleidoscope_tavern:grape_juice",
        "kaleidoscope_tavern:ice_grape_juice",
        "kaleidoscope_tavern:gold_grape_juice",
        "kaleidoscope_tavern:green_grape_juice",
        "kaleidoscope_tavern:sweet_berries_juice",
        "kaleidoscope_tavern:glow_berries_juice"
    ])
})