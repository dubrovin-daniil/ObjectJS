// 1
let car = {
    manufacturer: "Toyota",
    model: "Camry",
    year: 2020,
    avgSpeed: 60
}

function carInfo(car) {
    console.log(`Manufacturer: ${car.manufacturer}`);
    console.log(`Model: ${car.model}`);
    console.log(`Year: ${car.year}`);
    console.log(`Average Speed: ${car.avgSpeed} km/h`);
}
function travelTime(distance, car) {
    let time = distance / car.avgSpeed;
    let restTime = Math.floor(time / 4);
    let totalTime = time + restTime;
    console.log(`Total travel time: ${totalTime.toFixed(2)} hours`);
}

carInfo(car);
travelTime(300, car);

// 2
function Fraction(numerator, denominator) {
    this.numerator = numerator;
    this.denominator = denominator;
}
function addFractions(f1, f2) {
    let denominatorSum = f1.denominator * f2.denominator;
    let numeratorSum = (f1.numerator * f2.denominator) + (f2.numerator * f1.denominator);
    return new Fraction(numeratorSum, denominatorSum);
}
function subtractFractions(f1, f2) {
    let denominatorDiff = f1.denominator * f2.denominator;
    let numeratorDiff = (f1.numerator * f2.denominator) - (f2.numerator * f1.denominator);
    return new Fraction(numeratorDiff, denominatorDiff);
}
function multiplyFractions(f1, f2) {
    let numeratorProduct = f1.numerator * f2.numerator;
    let denominatorProduct = f1.denominator * f2.denominator;
    return new Fraction(numeratorProduct, denominatorProduct);
}
function divideFractions(f1, f2) {
    let numeratorQuotient = f1.numerator * f2.denominator;
    let denominatorQuotient = f1.denominator * f2.numerator;
    return new Fraction(numeratorQuotient, denominatorQuotient);
}
function reduceFraction(f) {
    let gcd = function(a, b) {
        if (b === 0) return a;
        return gcd(b, a % b);
    };
    let divisor = gcd(f.numerator, f.denominator);
    return new Fraction(f.numerator / divisor, f.denominator / divisor);
}

let fraction1 = new Fraction(5, 25);
let fraction2 = new Fraction(8, 12);

console.log("Sum:", reduceFraction(addFractions(fraction1, fraction2)));
console.log("Difference:", reduceFraction(subtractFractions(fraction1, fraction2)));
console.log("Product:", reduceFraction(multiplyFractions(fraction1, fraction2)));
console.log("Quotient:", reduceFraction(divideFractions(fraction1, fraction2)));

// 3
function Time(hours, minutes, seconds) {
    this.hours = hours;
    this.minutes = minutes;
    this.seconds = seconds;
}

function timeInfo(time) {
    console.log(`Time: ${time.hours}:${time.minutes}:${time.seconds}`);
}

function addTimeSeconds(time, seconds) {
    let totalSeconds = time.seconds + seconds;
    time.seconds = totalSeconds % 60;
    let totalMinutes = time.minutes + Math.floor(totalSeconds / 60);
    time.minutes = totalMinutes % 60;
    let totalHours = time.hours + Math.floor(totalMinutes / 60);
    time.hours = totalHours % 24;
}

function addTimeMinutes(time, minutes) {
    let totalMinutes = time.minutes + minutes;
    time.minutes = totalMinutes % 60;
    let totalHours = time.hours + Math.floor(totalMinutes / 60);
    time.hours = totalHours % 24;
}

function addTimeHours(time, hours) {
    let totalHours = time.hours + hours;
    time.hours = totalHours % 24;
}

let time = new Time(21, 45, 12);

console.log("TIME:");
timeInfo(time);

console.log("Add 50 seconds:");
addTimeSeconds(time, 50);
timeInfo(time);

console.log("Add 18 minutes:");
addTimeMinutes(time, 18);
timeInfo(time);

console.log("Add 5 hours:");
addTimeHours(time, 5);
timeInfo(time);
