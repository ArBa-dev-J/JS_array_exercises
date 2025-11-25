"use strict";

let numbers = [1, 2, 3, 5, -1];

function allPositive(numbers) {
    numbers.forEach(numbers => {
        if (numbers > 0) {
            console.log(true);
        } else console.log(false);
    });
}

allPositive(numbers);