radio.onReceivedString(function (cmd) {
    if (cmd == "F") {
        cuteBot.motors(30, 30)
    } else if (cmd == "B") {
        cuteBot.motors(-30, -30)
    } else if (cmd == "L") {
        cuteBot.motors(0, 30)
    } else if (cmd == "R") {
        cuteBot.motors(30, 0)
    } else if (cmd == "S") {
        cuteBot.motors(0, 0)
    }
})
radio.setGroup(7)
