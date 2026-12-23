global.beers = [
    ["beer_wheat", "Wheat Beer", 0xFCFC9A],
    ["beer_barley", "Barley Beer", 0xFCDF83],
    ["beer_hops", "Hops Beer", 0xFAF6F2],
    ["beer_nettle", "Nettle Beer", 0xEACD8E],
    ["beer_oat", "Oat Beer", 0xFCCE69],
    ["beer_haley", "Haley Beer", 0xDF64CF],
    ["whiskey_jojannik", "JoJannik Select", 0xCA4528],
    ["whiskey_lilitusinglemalt", "Lilitu Single Malt", 0xBE0E22],
    ["whiskey_cristelwalker", "CristelWalker Original", 0xB84600],
    ["whiskey_maggoallan", "MaggoAllan, Aged", 0xFCCE3B],
    ["whiskey_carrasconlabel", "Carrasconlabel Heritage", 0xCE3B5B],
    ["whiskey_ak", "§cAK Reserve", 0xF8EA79],
    ["whiskey_highland_hearth", "Highland Hearth Signature", 0xDD7814],
    ["whiskey_smokey_reverie", "Smokey Reverie, Barrel-Aged", 0xD44C00],
    ["whiskey_jamesons_malt", "Jameson Malt Whiskey", 0xE5872A]
]

StartupEvents.registry('fluid', event => {
    global.beers.forEach(beer => {
        let fluid = event.create(`brewery:${beer[0]}`, "thin")
            .displayName(beer[1])
            .tint(beer[2])
            .noBlock()
            .noBucket()

        fluid.fluidType.displayName(beer[1])
        fluid.flowingFluid.displayName(beer[1])
        if (beer[0].startsWith("whiskey"))
            fluid.tag("brewery:whiskeys")
        else
            fluid.tag("brewery:beers")
    })
})