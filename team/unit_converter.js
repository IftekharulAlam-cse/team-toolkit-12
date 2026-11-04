function metersToFeet(meters) {
    return meters * 3.28084;
}


function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function kgToPounds(kg) {
    return kg * 2.20462;
}

console.log("5 Meters in Feet:", metersToFeet(5));
console.log("25 Celsius in Fahrenheit:", celsiusToFahrenheit(25));
console.log("10 KG in Pounds:", kgToPounds(10));