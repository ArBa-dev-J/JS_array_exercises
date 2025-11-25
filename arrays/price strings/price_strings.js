"use strict";

let initial = [5, 4.23, 6.4, 8.09, 3.20, '' ];



function toPriceArray(initial) {
    const STRINGPRICE = initial.map(String);
    const PRICEINDOLLARS = STRINGPRICE.join("$ ");
    return PRICEINDOLLARS;
}

console.log(toPriceArray(initial));