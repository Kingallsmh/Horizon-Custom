LootJS.modifiers(event => {
    event.addTableModifier("minecraft:entities/squid").removeLoot("culturaldelights:squid")
    event.addTableModifier("minecraft:entities/glow_squid").removeLoot("culturaldelights:glow_squid")
    event.removeGlobalModifiers(/rusticdelight:calamari_from_(glow_)?squid/)
    event.removeGlobalModifiers(/farmersdelight:cut_tentacles_(glow_)?squid/)
    event.removeGlobalModifiers("@doggytalents")

    event.addTableModifier(/.*/).removeLoot(ItemFilter.custom(item => item.id.startsWith("simpletms:")))
    
    global.lootTypes.forEach(lootType => {
        event.addTableModifier(lootType).replaceLoot("adorablehamsterpets:green_beans", "culturaldelights:bean_pod")
        event.addTableModifier(lootType).replaceLoot("adorablehamsterpets:green_bean_seeds", "culturaldelights:beans")
        
        event.addTableModifier(LootType.BLOCK).replaceLoot("expandeddelight:salt_rock", "culturaldelights:salt")
    })
})

LootJS.lootTables(event => {
    const beautifyBlocks = [
        "lamp_jar",
        "hanging_pot",
        "oak_trellis",
        "spruce_trellis",
        "birch_trellis",
        "jungle_trellis",
        "acacia_trellis",
        "dark_oak_trellis",
        "mangrove_trellis",
        "crimson_trellis",
        "warped_trellis"
    ]
    beautifyBlocks.forEach(beautifyBlock => {
        event.create("beautify:blocks/" + beautifyBlock).createPool(pools => {
            pools.addEntry(LootEntry.of("beautify:" + beautifyBlock))
        })
    })

    event.getLootTable("beautify:blocks/acacia_picture_frame").firstPool().modifyItemEntry(unused => {
        return LootEntry.of("beautify:acacia_picture_frame")
    })
    event.getLootTable("beautify:blocks/warped_picture_frame").firstPool().modifyItemEntry(unused => {
        return LootEntry.of("beautify:warped_picture_frame")
    })
    event.getLootTable("beautify:blocks/quartz_picture_frame").firstPool().modifyItemEntry(unused => {
        return LootEntry.of("beautify:quartz_picture_frame")
    })
})