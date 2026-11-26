input.onButtonPressed(Button.A, function () {
    jugador = 0
})
input.onGesture(Gesture.Shake, function () {
    manita = randint(0, 2)
    if (manita == 0) {
        basic.showIcon(IconNames.SmallSquare)
        if (jugador == 0) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . . . . .
                `)
            music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        } else if (jugador == 1) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . # . # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
        } else {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # . # .
                . # # # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
        }
    } else if (manita == 1) {
        basic.showIcon(IconNames.Square)
        if (jugador == 0) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # . # .
                . # # # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
        } else if (jugador == 1) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . . . . .
                `)
            music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        } else {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . # . # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
        }
    } else {
        basic.showIcon(IconNames.Scissors)
        if (jugador == 0) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . # . # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
        } else if (jugador == 1) {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # . # .
                . # # # .
                `)
            music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
        } else {
            basic.showLeds(`
                . . . . .
                # . . . #
                . . . . .
                . # # # .
                . . . . .
                `)
            music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        }
    }
})
input.onButtonPressed(Button.AB, function () {
    jugador = 2
})
input.onButtonPressed(Button.B, function () {
    jugador = 1
})
let manita = 0
let jugador = 0
basic.showLeds(`
    . . . . .
    # . . . #
    . . . . .
    . # # # .
    . . . . .
    `)
