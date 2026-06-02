// Create a function called ‘multiply’ that will take in 3 parameter and
// multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(a, b, c) {
  return a * b * c;
}
let result = multiply(2, 5, 6);
console.log(result);

// Create a function called ‘convertToSeconds’ that will take in a parameter representing minutes and convert it to seconds.
function convertToSeconds(minutes) {
  return minutes * 60;
}
let seconds = convertToSeconds(5);
console.log(seconds);

//  Create a function called fahrenheitToCelsius that takes the temperature as an parameter
// and returns the equivalent temperature in Celsius. ***Do not use a console.log() inside of the function***
function fahrenheitToCelsius(temperature) {
  return ((temperature - 32) * 5) / 9;
}
console.log(fahrenheitToCelsius(100));

//  Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("Lifechoices"));

//  Create a function that takes in a string and returns the number of Vowels inthe sentence.
//  ***Do not use a console.log() inside of the function ***
function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Hello Lifechoices"));

//  Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime,
//  and false otherwise. Make sure to test your code with 4 numbers
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(6)); //True
console.log(isPrime(3)); //True
console.log(isPrime(4)); //False
console.log(isPrime(30)); //False
