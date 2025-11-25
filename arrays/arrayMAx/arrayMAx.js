"use strict";

let numbers = [+prompt("Number 1"), +prompt("Numbner 2"), +prompt("Number 3")];


function numberMax(numbers) {

    const MAX = Math.max(...numbers);

    return MAX;
}

alert(numberMax(numbers));