const $MailDropOffResult = Java.loadClass('io.github.mortuusars.envelope.world.mail.dropoff.MailDropOffResult')
const $Numismatics = Java.loadClass("dev.ithundxr.createnumismatics.Numismatics")
const $Rarity = Java.loadClass("com.wdiscute.starcatcher.fish.Rarity")

global.ddhDwarvesSellItems = new Map([ 
    ["minecraft:raw_iron", {spurs: 8, count: 64}],
    ["minecraft:raw_gold", {spurs: 8, count: 64}],
    ["ores:raw_cobalt", {spurs: 2, count: 1}],
    ["minecraft:diamond", {spurs: 1, count: 1}],
    ["ores:raw_magnite", {spurs: 4, count: 1}],
    ["ores:raw_mythril", {spurs: 6, count: 1}],
    ["ores:raw_orichalcum", {spurs: 512, count: 1}],
    ["ores:tectonic_shard", {spurs: 384, count: 1}],
    ["ores:raw_adamantite", {spurs: 320, count: 1}],
    ["ores:raw_celestium", {spurs: 320, count: 1}],
    ["ores:raw_viridium", {spurs: 128, count: 1}],
    ["ores:raw_morphite", {spurs: 384, count: 1}]
])

global.fishSellItems = new Map([ 
    [$Rarity.COMMON, 4],
    [$Rarity.UNCOMMON, 8], 
    [$Rarity.RARE, 16], 
    [$Rarity.EPIC, 32], 
    [$Rarity.LEGENDARY, 64], 
    [$Rarity.GOLDEN, 1024]
])

EnvelopeEvents.registerServiceDropOffHandlers(event => {
    event.register("horizon:ddh_dwarves", context => global.ddhDwarves(context))
    event.register("horizon:pokemon_laboratory", context => global.pokemonLaboratory(context))
    event.register("horizon:scale_catcher_trading", context => global.scaleCatcherTrading(context))
})

global.ddhDwarves = context => {
    const mail = context.getMail()
    console.info("[D.D.H. Dwarves Address] Received mail: " + mail)

    let packageContents = mail.get('envelope:package_contents')
    console.log(packageContents)
    if (packageContents != null) {
        let items = packageContents.getItems()

        let spurs = 0
        let returnedItems = []

        for (let index = 0; index < items.size(); index++) {
            let item = items[index]
            if (global.ddhDwarvesSellItems.has(item.getId())) {
                const sellItem = global.ddhDwarvesSellItems.get(item.getId())
                if (item.getCount() >= sellItem.count) {
                    spurs += sellItem.spurs * item.getCount() / sellItem.count
                    const leftover = item.getCount % sellItem.count
                    console.log(leftover)
                    if (leftover > 0)
                        returnedItems.push({id:item.getId(),count:leftover})
                } else {
                    returnedItems.push(item.toJson())
                }
            } else if (item.getId() != "minecraft:air") {
                returnedItems.push(item.toJson())
            }
        }
        console.log(returnedItems)

        const delivery = context.getDelivery()
        const level = context.getLevel();
        const sender = delivery.getSender();

        if (spurs > 0) {
            console.info("[D.D.H. Dwarves Address] Sending a reply.")
            let replyLetter = Item.of(`envelope:sealed_service_letter[minecraft:item_name='{"translate":"letter.horizon.scale_catcher_trading.payment_confirmation.name"}',envelope:letter_content={text:{translate:"letter.horizon.ddh_dwarves.payment_confirmation.message",with:[{text:"${spurs}",color:"gold",bold:true,extra:[{text:"¤",bold:false}]}]}},envelope:seal={impression:"horizon:dwarf_pickaxe",material:"horizon:diamond",signature:{translate:"address.horizon.ddh_dwarves"}}]`)

            context.getService().of(level).getDeliveryManager()
                .startService(delivery.draft()
                    .deliver(replyLetter)
                    .from(context.getTarget())
                    .to(sender))

            $Numismatics.BANK.getAccount(delivery.getOwner().get()).deposit(spurs)
        }

        if (returnedItems.length > 0) {
            const mailboxId = sender.getString()
            const timestamp = level.getServer().overworld().getTime() - delivery.getRoute().getSenderToHubDuration().ticks()
            return $MailDropOffResult.returned(`envelope:package[envelope:package_contents=${returnedItems},envelope:mail_address_tag={definition:"horizon:ddh_dwarves",type:"service"},envelope:mail_delivery_info={log:[{address:{id:"${mailboxId}",type:"block"},timestamp:${timestamp},type:"sent"}]}]`, Component.literal("Unprocessed Items").color(0xE48174))
        }

        return $MailDropOffResult.CONSUME
    }

    console.info("[D.D.H. Dwarves Address] Passing. Mail will be returned to sender.")
    return $MailDropOffResult.PASS
}

global.pokemonLaboratory = context => {
    const mail = context.getMail()
    console.info("[Pokémon Laboratory Address] Received mail: " + mail)

    let packageContents = mail.get('envelope:package_contents')
    console.log(packageContents)
    if (packageContents != null) {
        let items = packageContents.getItems()

        let processed = false;
        let processedItems = []
        let tmPackages = []

        for (let index = 0; index < items.size(); index++) {
            let item = items[index]
            if (Ingredient.of(["#simpletms:tm_items", "#simpletms:tr_items"]).test(item)) {
                let move = item.getId().replaceAll("^simpletms:t(m|r)_", "")
                processedItems.push(Item.of(`${item.getCount()}x cobblemon:technical_machine[cobblemon:tm_move={move:"${move}"}]`).toJson())
                processed = true;
            } else if (item.getId() === "simpletms:tr_blank") {
                processedItems.push(Item.of(`${item.getCount()}x cobblemon:blank_tm`).toJson())
                processed = true;
            } else if (item.getId() === "simpletms:tm_blank") {
                tmPackages.push(Item.of(`${item.getCount()}x envelope:package[container_loot={loot_table:"simpletms:packages/tm_blank_refund"}]`).toJson())
            } else if (item.getId() != "minecraft:air") {
                processedItems.push(item.toJson())
                processed = true;
            }
        }

        let delivery = context.getDelivery()
        let level = context.getLevel()
        let sender = delivery.getSender()

        let mailboxId = sender.getString()
        let timestamp = level.getServer().overworld().getTime() - delivery.getRoute().getSenderToHubDuration().ticks()

        if (tmPackages.length > 0) {
            tmPackages.forEach(tmPackage => {
                context.getService().of(level).getDeliveryManager()
                    .startService(delivery.draft()
                        .deliver(tmPackage)
                        .from(context.getTarget())
                        .to(sender))
            })

            if (!processed)
                return $MailDropOffResult.CONSUME
        }

        if (processed) {
            console.info("[Pokémon Laboratory Address] Sending a reply.")
            let replyPackage = Item.of(`envelope:package[envelope:package_contents=${processedItems},envelope:mail_address_tag={definition:"horizon:pokemon_laboratory",type:"service"},envelope:mail_delivery_info={log:[{address:{id:"${mailboxId}",type:"block"},timestamp:${timestamp},type:"sent"}]}]`)

            return $MailDropOffResult.reply(replyPackage)
        }
    }

    console.info("[Pokémon Laboratory Address] Passing. Mail will be returned to sender.")
    return $MailDropOffResult.PASS
}

global.scaleCatcherTrading = context => {
    const mail = context.getMail()
    console.info("[Fishing Association Address] Received mail: " + mail)

    let packageContents = mail.get('envelope:package_contents')
    console.log(packageContents)
    if (packageContents != null) {
        let items = packageContents.getItems()

        let spurs = 0
        let returnedItems = []
        
        const delivery = context.getDelivery()
        const level = context.getLevel()
        const server = level.getServer()

        for (let index = 0; index < items.size(); index++) {
            let item = items[index]
            let fishInfo = item.get("starcatcher:caught_fish_info")
            if (fishInfo != null) {
                let baseSpurs = 0;
                
                if (fishInfo.rarity() == "GOLDEN") {
                    const player = server.getPlayerList().getPlayer(delivery.getOwner().get());
                    const questData = FTBQuests.getServerDataFromPlayer(player);
                    if (questData.getTaskProgress("3AFD2F0B65D314B1") == 0) {
                        questData.addProgress("3AFD2F0B65D314B1", 1)
                        returnedItems.push(item.toJson())
                        continue;
                    }
                }
                
                baseSpurs = global.fishSellItems.get(fishInfo.rarity()) ?? 1

                if (fishInfo.percentile() <= 40 && fishInfo.percentile() > 30)
                    baseSpurs *= 1.2
                else if (fishInfo.percentile() <= 30 && fishInfo.percentile() > 20)
                    baseSpurs *= 1.4
                else if (fishInfo.percentile() <= 20 && fishInfo.percentile() > 10)
                    baseSpurs *= 1.6
                else if (fishInfo.percentile() <= 10 && fishInfo.percentile() > 1)
                    baseSpurs *= 1.8
                else if (fishInfo.percentile() <= 1)
                    baseSpurs *= 3.0

                if (Ingredient.of("#cobblemon:shiny_fishes").test(item))
                    baseSpurs *= 4.0

                spurs += Math.round(baseSpurs * item.getCount())
            } else if (item.getId() != "minecraft:air") {
                returnedItems.push(item.toJson())
            }
        }

        const sender = delivery.getSender()

        if (spurs > 0) {
            console.info("[Fishing Association Address] Sending a reply.")
            let replyLetter = Item.of(`envelope:sealed_service_letter[minecraft:item_name='{"translate":"letter.horizon.scale_catcher_trading.payment_confirmation.name"}',envelope:letter_content={text:{translate:"letter.horizon.scale_catcher_trading.payment_confirmation.message",with:[{text:"${spurs}",color:"gold",bold:true,extra:[{text:"¤",bold:false}]}]}},envelope:seal={impression:"horizon:fishing_rod",material:"horizon:blue",signature:{translate:"address.horizon.scale_catcher_trading"}}]`)

            context.getService().of(level).getDeliveryManager()
                .startService(delivery.draft()
                    .deliver(replyLetter)
                    .from(context.getTarget())
                    .to(sender))

            $Numismatics.BANK.getAccount(delivery.getOwner().get()).deposit(spurs)
        }

        if (returnedItems.length > 0) {
            const mailboxId = sender.getString()
            const timestamp = server.overworld().getTime() - delivery.getRoute().getSenderToHubDuration().ticks()
            return $MailDropOffResult.returned(`envelope:package[envelope:package_contents=${returnedItems},envelope:mail_address_tag={definition:"horizon:scale_catcher_trading",type:"service"},envelope:mail_delivery_info={log:[{address:{id:"${mailboxId}",type:"block"},timestamp:${timestamp},type:"sent"}]}]`, Component.literal("Unprocessed Items").color(0xE48174))
        }

        return $MailDropOffResult.CONSUME
    }

    console.info("[Fishing Association Address] Passing. Mail will be returned to sender.")
    return $MailDropOffResult.PASS
}