"use strict";

let numbers = [
    +prompt("Number 1"),
    +prompt("Numbner2"),
    +prompt("Number 3"),
    +prompt("Number 4"),
    +prompt("Number 5"),
    +prompt("Number 6"),
    +prompt("Number 7"),
    +prompt("Number 8"),
    +prompt("Number 9")
];


function arrayNumberSum(numbers) {
    const initialValue = 0
    const SUM = numbers.reduce((accumulator, currentValue) => accumulator + currentValue,
        initialValue,
    );
    return SUM;
}
alert(arrayNumberSum(numbers));