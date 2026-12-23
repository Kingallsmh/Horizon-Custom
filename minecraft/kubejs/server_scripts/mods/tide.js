let ServerPlayer = Java.loadClass("net.minecraft.server.level.ServerPlayer")

ItemEvents.rightClicked("tide:fishing_journal", event => {
    const { player, server } = event

    const offHand = player.getHeldItem("OFF_HAND").id

    if (offHand === "minecraft:air")
        return

    server.runCommandSilent(`execute as ${player.username} run journal unlock ${offHand}`)
    event.cancel()
})

ItemEvents.modifyTooltips(event => {
    event.modify("tide:fishing_journal", tooltip => {
	    tooltip.insert(1, Text.gray('Right click with a fish in off hand to discover'))
    })
})