"use strict";


const CITIES = [
    { name: "Los Angeles", temperature: 60.0 },
    { name: "Atlanta", temperature: 52.0 },
    { name: "Detroit", temperature: 48.0 },
    { name: "New York", temperature: 80.0 }
];

const NEWARRAY = CITIES.map(function (item) {
    delete item.temperature;
    return item;
});

console.log(NEWARRAY);