const $Rarity = Java.loadClass("com.wdiscute.starcatcher.fish.Rarity")

RecipeViewerEvents.addInformation('item', event => {
    global.ddhDwarvesSellItems.forEach((sellItem, ore) => 
        event.add(ore, [
            Text.of(`Can be sold for §6${sellItem.spurs}¤§r${sellItem.count > 1 ? " per " + sellItem.count : ""} to `)
                .append(Text.aqua(Text.translate("address.horizon.ddh_dwarves")))
        ])
    )

    event.add("#starcatcher:common_fishes", [
        Text.of(`<sccommon>Common fishes</sccommon> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.COMMON)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading")))
            .append("§r if starcaught")
    ])
    event.add("#starcatcher:uncommon_fishes", [
        Text.of(`<scuncommon>Uncommon fishes</scuncommon> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.UNCOMMON)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading")))
            .append("§r if starcaught")
    ])
    event.add("#starcatcher:rare_fishes", [
        Text.of(`<scrare>Rare fishes</scrare> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.RARE)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading")))
            .append("§r if starcaught")
    ])
    event.add("#starcatcher:epic_fishes", [
        Text.of(`<scepic>Epic fishes</scepic> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.EPIC)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading")))
            .append("§r if starcaught")
    ])
    event.add("#starcatcher:legendary_fishes", [
        Text.of(`<sclegendary>Legendary fishes</sclegendary> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.LEGENDARY)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading")))
            .append("§r if starcaught")
    ])
    event.add("#starcatcher:fishable", [
        Text.of(`<scgolden>Golden fishes</scgolden> can be sold for <color col=#FFAA00>${global.fishSellItems.get($Rarity.GOLDEN)}¤§r</color> base value to §1`)
            .append(Text.darkBlue(Text.translate("address.horizon.scale_catcher_trading"))).append("§r")
    ])
})

ServerEvents.tags('item', event => {
    global.ddhDwarvesSellItems.forEach((spurs, ore) => {
        event.add("horizon:sellable_minerals", ore)
        event.add("horizon:sellables", ore)
    })
})