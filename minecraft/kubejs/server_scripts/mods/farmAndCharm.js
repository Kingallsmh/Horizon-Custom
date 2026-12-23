const replacedItems = [
    "farm_and_charm:corn",
    "farm_and_charm:dough",
    "farm_and_charm:raw_pasta",
    "farm_and_charm:flour",
    "farm_and_charm:strawberry",
    "farm_and_charm:tomato",
    "farm_and_charm:kernels",
    "farm_and_charm:onion",
    "farm_and_charm:tomato_seeds",
    "farm_and_charm:rotten_tomato",
    "farm_and_charm:minced_beef",
    "farm_and_charm:chicken_parts",
    "farm_and_charm:bacon",
    "farm_and_charm:strawberry_seeds",
    "farm_and_charm:butter"
]

LootJS.modifiers(event => {
    global.lootTypes.forEach(lootType => {
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:kernels", "culturaldelights:corn_kernels")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:corn", "culturaldelights:corn_cob")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:onion", "farmersdelight:onion")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:tomato_seeds", "farmersdelight:tomato_seeds")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:tomato", "farmersdelight:tomato")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:rotten_tomato", "farmersdelight:rotten_tomato")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:strawberry", "neapolitan:strawberries")
        event.addTableModifier(lootType).replaceLoot("farm_and_charm:strawberry_seeds", "neapolitan:strawberry_pips")
    })
})

ServerEvents.recipes(event => {
    event.custom({
        "type": "farm_and_charm:mincer",
        "ingredient": {
            "item": "minecraft:copper_ingot"
        },
        "recipe_type": "METAL",
        "result": {
            "id": "create:copper_nugget",
            "count": 9
        }
    }).id("farm_and_charm:mincer/raw_copper_from_copper_ingot")

    event.custom({
        "type": "farm_and_charm:crafting_bowl",
        "ingredients": [
            {
                "tag": "farm_and_charm:milk",
            },
        ],
        "result": {
            "id": "culturaldelights:butter",
            "count": 2,
        },
    }).id("farm_and_charm:crafting_bowl/butter")

    event.custom({
        "type": "farm_and_charm:mincer",
        "ingredient": {
            "tag": "c:grains"
        },
        "recipe_type": "STONE",
        "result": {
            "id": "create:wheat_flour",
            "count": 1
        }
    }).id("farm_and_charm:mincer/flour")
    

    
    const bags = [
        ["farm_and_charm:tomato_bag", "farmersdelight:tomato_crate"],
        ["farm_and_charm:carrot_bag", "farmersdelight:carrot_crate"],
        ["farm_and_charm:potato_bag", "farmersdelight:potato_crate"],
        ["farm_and_charm:onion_bag", "farmersdelight:onion_crate"],
        ["farm_and_charm:beetroot_bag", "farmersdelight:beetroot_crate"],
        ["farm_and_charm:corn_bag", "culturaldelights:corn_cob_crate"],
        ["farm_and_charm:strawberry_bag", "neapolitan:strawberry_basket"]
    ]
    bags.forEach(bag => {
        event.stonecutting(bag[0], bag[1]).id(bag[0])
        event.stonecutting(bag[1], bag[0])
    })

    event.recipes.createMilling(
        [
            "create:wheat_flour",
            CreateItem.of("2x create:wheat_flour", 0.25),
            CreateItem.of("farm_and_charm:barley_seeds", 0.25)
        ],
        "farm_and_charm:barley"
    )

    event.recipes.createMilling(
        [
            "create:wheat_flour",
            CreateItem.of("2x create:wheat_flour", 0.25),
            CreateItem.of("farm_and_charm:oat_seeds", 0.25)
        ],
        "farm_and_charm:oat"
    )



    // Convert all of Farm & Charm's Cooking Pot recipes into Farmer's Delight's
    event.forEachRecipe(
        { type: "farm_and_charm:pot_cooking" }, 
        recipe => {
            if (recipe.getId().startsWith("starcatcher_delight:")) {
                recipe.remove()
                return
            }

            const ingredientJson = [];
            recipe.getOriginalRecipeIngredients().forEach(ingredient => {
                ingredientJson.push(ingredient.toJson())
            })

            const recipeJson = {
                "type": "farmersdelight:cooking",
                "ingredients": ingredientJson,
                "recipe_book_tab": "meals",
                "result": {
                    "count": recipe.originalRecipeResult.count,
                    "id": recipe.originalRecipeResult.id
                }
            };

            const parsedJson = JSON.parse(recipe.json);
            if (parsedJson.requireContainer)
                recipeJson.container = parsedJson.container

            event.custom(recipeJson).id(recipe.getId())
        }
    )



    global.beers.forEach(beer => {
        event.custom({
            "type": "brewinandchewin:keg_pouring",
            "container": {
                "id": "brewery:beer_mug"
            },
            "fluid": {
                "amount": 250,
                "id": `brewery:${beer[0]}`
            },
            "output": {
                "count": 1,
                "id": `brewery:${beer[0]}`
            },
            "unit": "millibuckets"
        })

        event.recipes.create.emptying(
            [
                Fluid.of(`brewery:${beer[0]}`, 250), 
                "brewery:beer_mug"
            ],
            Ingredient.of(`brewery:${beer[0]}`)
        )

        event.recipes.create.filling(
            CreateItem.of(`brewery:${beer[0]}`),
            [
                Fluid.of(`brewery:${beer[0]}`, 250), 
                "brewery:beer_mug"
            ]
        )
    })

    event.forEachRecipe(
        { type: "brewery:brewing" }, 
        recipe => {
            if (recipe.getOriginalRecipeResult().id === "brewery:dark_brew" || recipe.getOriginalRecipeResult().id.startsWith("horizondelight:"))
                return

            event.custom({
                "type": "brewinandchewin:fermenting",
                "base_fluid": {
                    "amount": 1000,
                    "ingredient": {
                        "tag": "#c:water"
                    },
                    "unit": "millibuckets"
                },
                "experience": 1.0,
                "ingredients": recipe.getOriginalRecipeIngredients(),
                "result": {
                    "amount": 1000,
                    "id": recipe.originalRecipeResult.id
                },
                "unit": "millibuckets"
            })
        }
    )
})

RecipeViewerEvents.removeEntries('item', event => {
    replacedItems.forEach((replacedItem) => event.remove(replacedItem))
})

ServerEvents.tags("item", event => {
    replacedItems.forEach((replacedItem) => event.removeAllTagsFrom(replacedItem))
})

ItemEvents.modifyTooltips(event => {
    event.add("farm_and_charm:cooking_pot", Text.red("No longer has any use"))
    event.add("farm_and_charm:cooking_pot", Text.red("Use ").append(Text.gold("Farmer's Delight's Cooking Pot")).append(Text.red(" instead")))
})