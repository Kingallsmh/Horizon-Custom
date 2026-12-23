ServerEvents.recipes(event => {
    event.remove({ id: "storagedrawers:add_detached_upgrade" })
    event.remove({ id: "storagedrawers:add_upgrade" })
})