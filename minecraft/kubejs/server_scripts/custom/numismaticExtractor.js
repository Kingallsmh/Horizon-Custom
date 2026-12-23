const $GeneralUtils = Java.loadClass("io.github.chakyl.societytrading.util.GeneralUtils")

const extractors = [
    ["kubejs:numismatic_extractor", false],
    ["kubejs:cobalt_numismatic_extractor", false],
    ["kubejs:adamantite_numismatic_extractor", false],
    ["kubejs:viridium_numismatic_extractor", false],
    ["kubejs:facebook_marketplace", true]
]

ServerEvents.recipes(event => {
    event.shaped(
        "kubejs:numismatic_extractor",
        [
            "IEI",
            "ICI",
            "III"
        ],
        {
            I: "minecraft:iron_ingot",
            E: "#c:ender_pearls",
            C: "mayview:diamond_coin"
        }
    )

    event.shaped(
        "kubejs:cobalt_numismatic_extractor",
        [
            "IEI",
            "ICI",
            "III"
        ],
        {
            I: "ores:cobalt_ingot",
            E: "#c:ender_pearls",
            C: "mayview:diamond_coin"
        }
    )

    event.shaped(
        "kubejs:adamantite_numismatic_extractor",
        [
            "IEI",
            "ICI",
            "III"
        ],
        {
            I: "ores:adamantite_ingot",
            E: "#c:ender_pearls",
            C: "mayview:diamond_coin"
        }
    )

    event.shaped(
        "kubejs:viridium_numismatic_extractor",
        [
            "IEI",
            "ICI",
            "III"
        ],
        {
            I: "ores:viridium_ingot",
            E: "#c:ender_pearls",
            C: "mayview:diamond_coin"
        }
    )

    event.shapeless(
        "kubejs:facebook_marketplace",
        [
            "minecraft:player_head",
            "minecraft:book",
            "kubejs:adamantite_numismatic_extractor"
        ]
    ).id("horizon:facebook_marketplace")
})

RecipeViewerEvents.removeEntries('item', event => {
    event.remove("kubejs:facebook_marketplace")
})

extractors.forEach(extractor => {
    BlockEvents.rightClicked(extractor, event => {
        const { player, item } = event

        if (Ingredient.of("#cobblemon:held/leaves_leftovers").test(item)) {
            const blockPos = event.getBlock().getPos()
            event.level.runCommandSilent(`playsound minecraft:entity.generic.eat block @a ${blockPos.getX()} ${blockPos.getY()} ${blockPos.getZ()} 1 1`)
            item.shrink(1)
            if (Math.random() < 0.05) player.give("cobblemon:leftovers")

            const questData = FTBQuests.getServerDataFromPlayer(player);
            if (questData.getTaskProgress("4634D17CD9F6AED4") == 0)
                questData.addProgress("4634D17CD9F6AED4", 1)
        } else {
            /*
                I know I can just use the #society_trading:opens_shop_selector tag,
                but I also want to keep the apple eating mechanic, hence why this custom implementation.
            */
            $GeneralUtils.openSelectorMenu(player, "")
        }
        
        event.cancel()
    })
})