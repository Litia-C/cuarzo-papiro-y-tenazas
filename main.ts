let manita = 0
input.onGesture(Gesture.Shake, function () {
    manita = randint(0, 2)
    if (manita == 0) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (manita == 1) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
basic.forever(function () {
	
})
