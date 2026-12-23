RecipeViewerEvents.removeEntries('item', event => {
    const hideATMxMSDItems = [
        "atmxmsd:ancient_light_ball",
        "atmxmsd:binding_armor",
        "atmxmsd:corrupted_wish",
        "atmxmsd:costume_box_incineroar",
        "atmxmsd:costume_box_lucario",
        "atmxmsd:green_scarf",
        "atmxmsd:red_scarf",
        "atmxmsd:shadow_energy",
        "atmxmsd:shadow_mewtwonite_x",
        "atmxmsd:shadow_mewtwonite_y",
        "atmxmsd:slowbrogonite",
        "atmxmsd:timegear",
        "atmxmsd:water_shuriken",
        "atmxmsd:pledge_fragment",
        "kubejs:dummy",
        "kubejs:mega_stone"
    ]

    hideATMxMSDItems.forEach( (item) => event.remove(item) )
})