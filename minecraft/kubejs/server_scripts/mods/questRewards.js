FTBQuestsEvents.customReward("7C9B57D650D97310", event => {
    const playerName = event.entity.profile.name
    event.server.runCommandSilent(`/envelope mail send envelope:package[envelope:package_contents=[{count:1,id:"kubejs:pigeon_cage"}],envelope:mail_address_tag={id:"${playerName}",type:"block"}] {definition:"envelope:mail_service",type:"service"}`)
})