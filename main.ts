basic.forever(function () {
    basic.showLeds(`
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
    basic.showString("scuola ")
    Servo.Servo(0, 117)
    Servo.Servo(1, 84)
    Servo.Servo(2, 84)
    Servo.Servo(3, 89)
})
