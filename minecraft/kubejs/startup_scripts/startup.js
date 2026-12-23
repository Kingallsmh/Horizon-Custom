const $MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')

StartupEvents.registry('block', event => {
    Platform.mods.kubejs.name = "Horizon"

	numismaticExtractor(event, "numismatic_extractor")
	numismaticExtractor(event, "cobalt_numismatic_extractor")
	numismaticExtractor(event, "adamantite_numismatic_extractor")
	numismaticExtractor(event, "viridium_numismatic_extractor")
	numismaticExtractor(event, "facebook_marketplace")

    event.create("kubejs:furnace_engine", "custommachinery:custom_machine")
    event.create("kubejs:charging_station", "custommachinery:custom_machine")
    event.create("kubejs:electric_rolling_mill", "custommachinery:custom_machine")

    event.create("kubejs:spleef_block")
        .displayName("Spleef Block")
        .hardness(0)
        .soundType("snow")
        .tagBlock("ftbchunks:edit_whitelist")
})

function numismaticExtractor(event, name) {
    event.create(`kubejs:${name}`, "custommachinery:custom_machine")
        .tag("horizon:numismatic_extractors")
        // .tag("society_trading:opens_shop_selector")
}

StartupEvents.registry('item', event => {
    event.create('kubejs:music_disc_horizon')
        .displayName('Music Disc')
        .rarity("uncommon")
        .unstackable()
        .tag("c:music_discs")
        .jukeboxPlayable("kubejs:horizon", true)

    event.create("kubejs:baguette").food(food => {
        food.nutrition(15)
            .saturation(0.6)
            .eatSeconds(4.8)
    })

    event.create("kubejs:dummy")
    event.create("kubejs:mega_stone")

    event.create("incomplete_calculation_processor", "create:sequenced_assembly")
    event.create("incomplete_engineering_processor", "create:sequenced_assembly")
    event.create("incomplete_logic_processor", "create:sequenced_assembly")

    global.types.forEach(type => 
        event.create(`${type}_badge`)
            .tag("badgebox:badges")
    )

    event.create("pigeon_cage")
        .maxStackSize(1)
        .use((level, player, hand) => true)
        .useAnimation("bow")
        .useDuration(itemStack => 20)
        .finishUsing((itemStack, level, entity) => {
            if (entity.isLiving()) {
                const pigeon = level.createEntity("envelope:pigeon")

                pigeon.x = entity.x
                pigeon.y = entity.y
                pigeon.z = entity.z

                pigeon.spawn()

                level.runCommandSilent(`playsound minecraft:entity.item.break player @a ${entity.getX()} ${entity.getY()} ${entity.getZ()} 1 1`)
                itemStack.shrink(1)
            }

            return itemStack
        })
})

StartupEvents.modifyCreativeTab("kubejs:tab", event => {
    event.remove("kubejs:incomplete_calculation_processor")
    event.remove("kubejs:incomplete_engineering_processor")
    event.remove("kubejs:incomplete_logic_processor")
})

StartupEvents.modifyCreativeTab("festive_delight:festive_delight", event => {
    event.addAfter("festive_delight:salmon_verrines", "festive_delight:longevity_noodle")
    event.addAfter("festive_delight:longevity_noodle", "festive_delight:spring_rolls")
})

ItemEvents.modification(event => {
    event.modify("doggytalents:golden_a_five_wagyu", item => {
        item.setFood({
            nutrition: 8,
            saturation: 12.5,
            eatSeconds: 1.6
        })
    })
    event.modify("artifacts:eternal_steak", item => {
        item.setFood({
            nutrition: 20,
            saturation: 20,
            eatSeconds: 1.6
        })
    })
    event.modify("artifacts:everlasting_beef", item => {
        item.setFood({
            nutrition: 10,
            saturation: 10,
            eatSeconds: 1.6
        })
    })
    event.modify("brewinandchewin:flaxen_cheese_wedge", item => {
        item.setFood({
            nutrition: 4,
            saturation: 8,
            eatSeconds: 1.6,
            effects: [
                {
                    probability: 1,
                    effectSupplier: () => new $MobEffectInstance(
                        "culturaldelights:cheesy",
                        200,
                        1
                    )
                }
            ]
        })
    })
    event.modify("culturaldelights:fish_and_chips", item => {
        item.setFood({
            nutrition: 6,
            saturation: 6,
            eatSeconds: 1.6
        })
    })
})