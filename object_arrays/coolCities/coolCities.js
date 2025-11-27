"use strict";

const CITIES = [
    { name: "Los Angeles", temperature: 60.0 }, // temps are in f
    { name: "Atlanta", temperature: 52.0 },
    { name: "Detroit", temperature: 48.0 },
    { name: "New York", temperature: 80.0 }
];

function coolCities(CITIES) {
    return CITIES.filter(CITIES => CITIES.temperature < 70);
}

console.log(coolCities(CITIES));