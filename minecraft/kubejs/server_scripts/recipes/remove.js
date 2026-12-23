const removeOutputItems = [
    "maxrepel:repel",
    "maxrepel:super_repel",
    "maxrepel:max_repel"
]

ServerEvents.recipes(event => {
    event.remove({ id: "create:crushing/ochrum" })
    event.remove({ id: "create:crushing/tuff" })
    event.remove({ id: /createaddition:charging\/electrify_gold_.*/ })
    event.remove({ id: /chalk:chalk_from_.*_dye/ })
    event.remove({ mod: "le_fishe_au_chocolat" })
    event.remove({ id: "create:emptying/compat/neapolitan/milk_bottle" })
    event.remove({ id: /culturalrecipes:cutting\/raw_calamari(_from_glowsquid)?/ })
    event.remove({ id: "envelope:paper_box" })
    event.remove({ id: "envelope:mailing/automated_supply_service/tuff" })
    event.remove({ mod: "simpletms" })
    event.remove({ id: "culturaldelights:butter" })
    event.remove({ id: "culturaldelights:cheese_block_alt" })
    event.remove({ id: "culturaldelights:cutting/jungle_log_cinnamon" })
    event.remove({ id: "culturaldelights:cutting/jungle_wood_cinnamon" })
    event.remove({ id: "cooksrecipes:sunflower_oil" })
    event.remove({ id: "ratatouille:mixing/mince_meat" })
    event.remove({ id: /minecraft:.*_shipping_container(_from_dyeing_vaults)?/ })
    event.remove({ id: /create_vibrant_vaults:stonecutting\/.*_item_vault_from_.*_horizontal_vaults/ })
    event.remove({ id: /create_vibrant_vaults:stonecutting\/.*_shipping_container_from_.*_horizontal_vaults/ })
    event.remove({ id: /dndecor:crafting\/.*_container_dyed(_to_solid)?/ })
    event.remove({ id: /dndecor:crafting\/solid_.*_container_dyed/ })
    event.remove({ id: "createdeco:netherite_ingot" })

    removeOutputItems.forEach(item => event.remove({ output: item }))
})