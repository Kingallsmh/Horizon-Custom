ServerEvents.recipes(event => {
    event.recipes.custommachinery.custom_machine("kubejs:furnace_engine", 1)
        .requireFuel(10)
        .produceEnergyPerTick(50)
        .resetOnError()

    event.recipes.custommachinery.custom_machine("kubejs:furnace_engine", 1)
        .requireFuel()
        .produceEnergyPerTick(5)
        .resetOnError()
        
    event.shaped(
        "kubejs:furnace_engine",
        [
            "III",
            "IFI",
            "BBB"
        ],
        {
            I: "minecraft:copper_ingot",
            F: "minecraft:furnace",
            B: "minecraft:copper_block"
        }
    )
})