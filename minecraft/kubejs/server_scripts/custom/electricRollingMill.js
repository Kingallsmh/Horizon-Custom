ServerEvents.recipes(event => {
    event.forEachRecipe(
        { type: "createaddition:rolling" }, 
        recipe => {
            const customMachine = event.recipes.custommachinery.custom_machine("kubejs:electric_rolling_mill", 100)
                .requireEnergyPerTick(20)
                .resetOnError()
                .id(recipe.getId().replace("rolling", "electric_rolling"))

            recipe.getOriginalRecipeIngredients().forEach(ingredient => {
                if (ingredient.getTagKey() != null)
                    customMachine.requireItemOnEnd("#" + ingredient.getTagKey().location())
                else
                    customMachine.requireItemOnEnd(ingredient.getFirst().getId())
            })

            customMachine.produceItem(recipe.getOriginalRecipeResult().getCount() + "x " + recipe.getOriginalRecipeResult().getId())
        }
    )
    
    event.shaped(
        "kubejs:electric_rolling_mill",
        [
            "BSB",
            "CSC",
            "BBB"
        ],
        {
            B: "ores:cobalt_ingot",
            S: "create:shaft",
            C: "minecraft:copper_block"
        }
    )
})