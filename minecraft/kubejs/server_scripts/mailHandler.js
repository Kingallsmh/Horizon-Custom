EnvelopeEvents.handleMailDropOff(event => {
    const context = event.getContext()
    const delivery = context.getDelivery()
    const server = context.getLevel().getServer()
    
    const owner = delivery.getOwner()
    if (!owner.isPresent())
        return
    
    const player = server.getPlayerList().getPlayer(delivery.getOwner().get());
    const questData = FTBQuests.getServerDataFromPlayer(player);
    if (questData.getTaskProgress("5A5B0A1A9C4255DE") == 0 && delivery.getRecipient().getString() == "Cloud Depository") {
        questData.addProgress("5A5B0A1A9C4255DE", 1)
    }
})