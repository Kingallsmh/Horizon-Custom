// priority: -10

const replacementItems = [
    ["adorablehamsterpets:cucumber_seeds", "culturaldelights:cucumber_seeds"],
    ["adorablehamsterpets:cucumber", "culturaldelights:cucumber"],
    ["adorablehamsterpets:sliced_cucumber", "culturaldelights:cut_cucumber"],
    ["adorablehamsterpets:wild_cucumber_bush", "culturaldelights:wild_cucumbers"],
    ["createaddition:electrum_block", "oreganized:electrum_block"],
    ["createaddition:electrum_ingot", "oreganized:electrum_ingot"],
    ["createaddition:electrum_nugget", "oreganized:electrum_nugget"],
    ["endersdelight:ender_shard", "ends_delight:ender_pearl_grain"],
    ["rusticdelight:calamari_roll", "culturaldelights:calamari_roll"],
    ["rusticdelight:calamari", "culturaldelights:raw_calamari"],
    ["rusticdelight:cooked_calamari", "culturaldelights:cooked_calamari"],
    ["rusticdelight:syrup_cookie", "abnormals_delight:maple_cookie"],
    ["neapolitan:milk_bottle", "farmersdelight:milk_bottle"],
    ["ratatouille_fried_delights:ice_cubes", "neapolitan:ice_cubes"],
    ["ratatouille_fried_delights:sunflower_seeds", "adorablehamsterpets:sunflower_seeds"],
    ["createaddition:cake_base", "ratatouille:cake_base"],
    ["createaddition:cake_base_baked", "ratatouille:cake_base"],
    ["createaddition:chocolate_cake", "horizondelight:chocolate_cake"],
    ["autumnity:syrup_bottle", "rusticdelight:syrup"],
    ["culturaldelights:squid", "minersdelight:squid"],
    ["culturaldelights:glow_squid", "minersdelight:glow_squid"],
    ["culturaldelights:cooked_squid", "minersdelight:baked_squid"],
    ["oceansdelight:tentacles", "minersdelight:tentacles"],
    ["oceansdelight:tentacle_on_a_stick", "minersdelight:tentacles"],
    ["oceansdelight:baked_tentacle_on_a_stick", "minersdelight:tentacles_on_a_stick"],
    ["create_wrapped:gingerbread", "brewery:gingerbread"],
    ["mcwholidays:candy_cane", "festive_delight:sugar_cane"],
    ["festive_delight:cinnamon_sticks", "expandeddelight:cinnamon_stick"],
    ["festive_delight:cinnamon_powder", "expandeddelight:cinnamon"],
    ["large_meals:potato_soup", "farm_and_charm:potato_soup"],
    ["expandeddelight:salt", "culturaldelights:salt"],
    ["brewery:potato_salad", "rusticdelight:potato_salad"],
    ["create_wrapped:barley_sugar", "festive_delight:sugar_cane"],
    ["farm_and_charm:corn", "culturaldelights:corn_cob"],
    ["farm_and_charm:dough", "create:dough"],
    ["farm_and_charm:raw_pasta", "farmersdelight:raw_pasta"],
    ["farm_and_charm:flour", "create:wheat_flour"],
    ["farm_and_charm:strawberry", "neapolitan:strawberries"],
    ["farm_and_charm:tomato", "farmersdelight:tomato"],
    ["farm_and_charm:kernels", "culturaldelights:corn_kernels"],
    ["farm_and_charm:onion", "farmersdelight:onion"],
    ["farm_and_charm:tomato_seeds", "farmersdelight:tomato_seeds"],
    ["farm_and_charm:rotten_tomato", "farmersdelight:rotten_tomato"],
    ["farm_and_charm:minced_beef", "farmersdelight:minced_beef"],
    ["farm_and_charm:chicken_parts", "farmersdelight:chicken_cuts"],
    ["farm_and_charm:bacon", "farmersdelight:bacon"],
    ["farm_and_charm:strawberry_seeds", "neapolitan:strawberry_pips"],
    ["farm_and_charm:butter", "culturaldelights:butter"],
    ["ratatouille_fried_delights:butter", "culturaldelights:butter"],
    ["adorablehamsterpets:green_beans", "culturaldelights:bean_pod"],
    ["adorablehamsterpets:green_bean_seeds", "culturaldelights:beans"],
    ["ratatouille:raw_sausage", "culturaldelights:raw_sausage"],
    ["ratatouille:sausage", "culturaldelights:cooked_sausage"],
    ["ratatouille_fried_delights:hot_dog", "culturaldelights:hot_dog"],
    ["culturaldelights:cheese_wedge", "brewinandchewin:flaxen_cheese_wedge"],
    ["culturaldelights:cinnamon", "expandeddelight:cinnamon_stick"],
    ["expandeddelight:salt_rock", "culturaldelights:salt"],
    ["ratatouille:salt", "culturaldelights:salt"],
    ["culturaldelights:cooking_oil", "rusticdelight:cooking_oil"],
    ["culturaldelights:fried_potato", "ratatouille_fried_delights:french_fries"],
    ["createaddition:zinc_sheet", "createdeco:zinc_sheet"],
    ["createdeco:netherite_nugget", "oreganized:netherite_nugget"]
]

ServerEvents.recipes(event => {
    replacementItems.forEach(replacementItem => {
        event.custom({
            "type": "envelope:mail_crafting",
            "address": "horizon:horizon_quality_assurance",
            "ingredients": [
                {
                    "item": `${replacementItem[0]}`
                }
            ],
            "result": {
                "count": 1,
                "id": `${replacementItem[1]}`
            }
        })
    })

    event.custom({
        "type": "envelope:mail_crafting",
        "address": "horizon:horizon_quality_assurance",
        "ingredients": [
            {
                "item": "dailyshop:daily_shop"
            }
        ],
        "result": {
            "count": 1,
            "id": "envelope:package",
            "components": {
                "minecraft:item_name": "\"Daily Shop Refund Materials\"",
                "minecraft:container_loot": {
                    "loot_table": "daily_shop:packages/daily_shop_refund"
                },
            }
        }
    })
})

ItemEvents.modifyTooltips(event => {
    replacementItems.forEach(replacementItem => {
        event.add(
            `${replacementItem[0]}`, 
            Text.red("This item can be turned into something more useful.")
        )
        event.add(
            `${replacementItem[0]}`, 
            Text.red("Send this item to ").append(Text.gold("Horizon Quality Assurance")).append(" using the mail system.")
        )
    })
})

ServerEvents.tags("item", event => {
    replacementItems.forEach((replacedItem) => event.add("horizon:faulty_items", `${replacedItem[0]}`))
})