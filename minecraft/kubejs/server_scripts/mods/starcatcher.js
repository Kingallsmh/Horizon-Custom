ServerEvents.tags('item', event => {
    event.add("starcatcher:baits", [
        "minecraft:golden_carrot",
        "minecraft:tnt"
    ])

    event.add("minecraft:fishes", [
        "le_fishe_au_chocolat:le_fishe_au_chocolat",
        "le_fishe_au_chocolat:le_fishe_au_chocolat_grille",
        "le_fishe_au_chocolat:le_saumon_au_chocolat",
        "le_fishe_au_chocolat:le_saumon_au_chocolat_grille",
        "le_fishe_au_chocolat:le_fishe_exotique_au_chocolat"
    ])

    const fishes = event.get("minecraft:fishes").getObjectIds()
    fishes.forEach(fish => {
        if (!Ingredient.of("#tide:fish").test(fish) && !Ingredient.of(/.*cooked.*/).test(fish) && !Ingredient.of(/.*grille/).test(fish))
            event.add("tide:fish", fish)
    })

    event.add("starcatcher:common_fishes", [
        "le_fishe_au_chocolat:le_fishe_au_chocolat",
        "upgrade_aquatic:perch",
        "upgrade_aquatic:pike",
        "minersdelight:glow_squid"
    ])
    event.add("starcatcher:uncommon_fishes", [
        "le_fishe_au_chocolat:le_saumon_au_chocolat",
        "environmental:koi",
        "upgrade_aquatic:lionfish",
        "minersdelight:squid"
    ])
    event.add("starcatcher:rare_fishes", [
        "le_fishe_au_chocolat:le_fishe_exotique_au_chocolat"
    ])

    event.add("starcatcher:fishable", [
        "le_fishe_au_chocolat:le_fishe_au_chocolat",
        "le_fishe_au_chocolat:le_saumon_au_chocolat",
        "le_fishe_au_chocolat:le_fishe_exotique_au_chocolat",
        "upgrade_aquatic:perch",
        "upgrade_aquatic:pike",
        "upgrade_aquatic:lionfish",
        "environmental:koi",
        "minersdelight:squid",
        "minersdelight:glow_squid"
    ])

    event.add("starcatcher:placeable_in_tackle_box", [
        "tide:fishing_journal",
        "tide:fish_satchel",
        "tide:pocket_watch",
        "tide:lunar_calendar",
        "tide:climate_gauge",
        "tide:depth_meter",
        "tide:weather_radio",
        "tide:fish_finder"
    ])
})