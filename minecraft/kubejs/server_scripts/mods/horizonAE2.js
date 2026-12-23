const itemOutputs = [
    "ae2:silicon",
    "ae2:meteorite_compass",
    "ae2:calculation_processor_press",
    "ae2:certus_quartz_dust",
    "ae2:ender_dust",
    "ae2:engineering_processor_press",
    "ae2:fluix_dust",
    "ae2:logic_processor_press",
    "ae2:silicon_press",
    "ae2:sky_dust",
    "ae2:inscriber",
    "ae2:spatial_anchor",
    "ae2:certus_quartz_crystal",
    "ae2:chipped_budding_quartz",
    "ae2:damaged_budding_quartz",
    "ae2:flawed_budding_quartz",
    "ae2:flawless_budding_quartz",
    "ae2:small_quartz_bud",
    "ae2:medium_quartz_bud",
    "ae2:large_quartz_bud",
    "ae2:quartz_cluster"
]

ServerEvents.recipes(event => {
    const recipeIds = [
        "ae2:blasting/sky_stone_block",
        "ae2:transform/fluix_crystal",
        "ae2:transform/entangled_singularity"
    ]

    itemOutputs.forEach( (item) => event.remove({ output: item }) )
    recipeIds.forEach( (recipeId) => event.remove({ id: recipeId }) )

    event.replaceInput(
        { input: "#c:gems/certus_quartz" },
        "#c:gems/certus_quartz",
        "ae2:charged_certus_quartz_crystal"
    )
})

RecipeViewerEvents.removeEntries('item', event => {
    itemOutputs.forEach( (item) => event.remove(item) )
    event.remove("ae2:name_press")
})