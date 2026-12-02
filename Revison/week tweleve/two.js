/*

Problem Statement
Write a function createPhoneNumber(numbers) that takes an array of 10 integers (each between 0 and 9) and returns a string formatted as a US phone number:
*/
//  7 kata
function createPhoneNumber(numbers) {
    const str = numbers.join('');
    return `(${str.slice(0, 3)}) ${str.slice(3, 6)}-${str.slice(6)}`;
}

console.log(createPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
// (123) 456-7890