ServerEvents.tags('item', event => {
    event.add("c:stripped_logs", [
        "upgrade_aquatic:stripped_driftwood_log",
        "upgrade_aquatic:stripped_river_log",
        "phantasm:stripped_pream_log",
        "ratatouille_fried_delights:stripped_cola_log"
    ])
    
    event.add("c:stripped_woods", [
        "minecraft:stripped_pale_oak_wood",
        "upgrade_aquatic:stripped_driftwood",
        "upgrade_aquatic:stripped_river_wood",
        "natures_spirit:stripped_redwood_log",
        "natures_spirit:stripped_redwood_wood",
        "natures_spirit:stripped_sugi_wood",
        "natures_spirit:stripped_wisteria_wood",
        "natures_spirit:stripped_fir_wood",
        "natures_spirit:stripped_willow_wood",
        "natures_spirit:stripped_aspen_wood",
        "natures_spirit:stripped_maple_wood",
        "natures_spirit:stripped_cypress_wood",
        "natures_spirit:stripped_olive_wood",
        "natures_spirit:stripped_ghaf_wood",
        "natures_spirit:stripped_palo_verde_wood",
        "natures_spirit:stripped_coconut_wood",
        "natures_spirit:stripped_cedar_wood",
        "natures_spirit:stripped_larch_wood",
        "natures_spirit:stripped_mahogany_wood",
        "natures_spirit:stripped_saxaul_wood",
        "phantasm:stripped_pream_wood",
        "ratatouille_fried_delights:stripped_cola_wood"
    ])

    const allLogs = event.get("minecraft:logs").getObjectIds()
    allLogs.forEach(log => {
        if (log !== "upgrade_aquatic:driftwood" && log !== "upgrade_aquatic:driftwood_log" && log !== "upgrade_aquatic:stripped_driftwood" && log !== "upgrade_aquatic:stripped_driftwood_log") 
            event.add("horizon:logs_except_driftwood", log)
    })
})