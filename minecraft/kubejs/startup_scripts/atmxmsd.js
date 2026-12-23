let ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation");

StartupEvents.registry('item', event => {
    event.create("atmxmsd:ancient_light_ball")
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A rare relic from a distant time\n"),
            Text.gray("it has a strange effect on Pichu.")
        ])

    event.create("atmxmsd:binding_armor")
        .component("mega_showdown:registry_type_component", "form_change_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "binding_armor"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("Focuses and restrains Mewtwo's Powers")
        ])

    event.create("atmxmsd:corrupted_wish")
        .component("mega_showdown:registry_type_component", "form_change_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "corrupted_wish"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A wish tag granted by Jirachi, tainted by the evil\n"),
            Text.gray("intentions of a blind human who sought to summon Groudon,\n"),
            Text.gray("twisted the mighty creature into a being of pure darkness")
        ])

    event.create("atmxmsd:costume_box_incineroar")
        .component("mega_showdown:registry_type_component", "form_change_toggle_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "costume_box_incineroar"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A Box full of Incineroars favorite costumes")
        ])

    event.create("atmxmsd:costume_box_lucario")
        .component("mega_showdown:registry_type_component", "form_change_toggle_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "costume_box_lucario"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A Box full of Lucarios favorite costumes")
        ])

    event.create("atmxmsd:green_scarf")
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A scarf typically worn by the Mystery Dungeon Team")
        ])

    event.create("atmxmsd:red_scarf")
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A scarf typically worn by the Mystery Dungeon Team")
        ])

    event.create("atmxmsd:shadow_energy")
        .component("mega_showdown:registry_type_component", "form_change_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "shadow_energy"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("Corrupts Pokémon with its strange Aura")
        ])

    event.create("atmxmsd:shadow_mewtwonite_x")
        .component("mega_showdown:registry_type_component", "mega")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "shadowmewtwonitex"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("This corrupted Megastone allows Mewtwo\n"),
            Text.gray("to Mega Evolve into Shadow Mega X")
        ])

    event.create("atmxmsd:shadow_mewtwonite_y")
        .component("mega_showdown:registry_type_component", "mega")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "shadowmewtwonitey"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("This corrupted Megastone allows Mewtwo\n"),
            Text.gray("to Mega Evolve into Shadow Mega Y")
        ])

    event.create("atmxmsd:slowbrogonite")
        .component("mega_showdown:registry_type_component", "mega")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "slowbrogonite"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("Allows Galarian Slowbro to Mega\n"),
            Text.gray("Evolve into Galarian Mega Slowbro")
        ])

    event.create("atmxmsd:timegear")
        .component("mega_showdown:registry_type_component", "form_change_interact")
        .component("mega_showdown:registry_location_component", new ResourceLocation("atmxmsd", "time_gear"))
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("When resonating with Dialga,\n"),
            Text.gray("it unshackles its primal instincts")
        ])

    event.create("atmxmsd:water_shuriken")
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A rare shuriken that allows you to\n"),
            Text.gray("change the appearance of Greninja.")
        ])

    event.create("atmxmsd:pledge_fragment")
        .rarity("epic")
        .tooltip([
            Text.blue("Form Changes\n"),
            Text.gray("A piece of a rock where pledges are made\n"),
            Text.gray("It has a strange effect on Keldeo.")
        ])
})