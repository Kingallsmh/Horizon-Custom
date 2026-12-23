ItemEvents.modifyTooltips(event => {
    event.modify("maxrepel:repel", tooltip => {
	    tooltip.insert(1, Text.blue('Repel (30:00)'))
    })
    event.modify("maxrepel:super_repel", tooltip => {
	    tooltip.insert(1, Text.blue('Super Repel (01:00:00)'))
    })
    event.modify("maxrepel:max_repel", tooltip => {
	    tooltip.insert(1, Text.blue('Max Repel (02:00:00)'))
    })
    event.add("dailyshop:daily_shop", [
        Text.darkRed("This block is deprecated and will be removed in a future update."),
        Text.darkRed("Send this block to ").append(Text.gold("Horizon Quality Assurance")).append( " using the mail system to recycle.")
    ])
    event.add("@simpletms", [
        Text.darkRed("This item is deprecated and will be removed in a future update."),
        Text.darkRed("Send this item to ").append(Text.gold("Pokémon Laboratory")).append( " using the mail system to recycle.")
    ])
})