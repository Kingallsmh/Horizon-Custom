MoreJS.updateOffer(event => {
    if (event.isProfession("minecraft:fisherman")) {
        if (event.getOffer().getFirstCost().getId() == "rusticdelight:calamari") {
            event.getOffer().setFirstCost(Item.of("culturaldelights:raw_calamari", event.getOffer().getFirstCost().count));
        }

        if (event.getOffer().getSecondCost().getId() == "rusticdelight:calamari") {
            event.getOffer().setSecondCost(Item.of("culturaldelights:raw_calamari", event.getOffer().getSecondCost().count));
        }

        if (event.getOffer().getOutput().getId() == "rusticdelight:cooked_calamari") {
            event.getOffer().setOutput(Item.of("culturaldelights:cooked_calamari", event.getOffer().getOutput().count));
        }
    }
})