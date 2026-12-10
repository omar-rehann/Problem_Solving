/*

roblem Statement
Given a string of digits, find the maximum 5-digit number that can be formed from any 5 consecutive digits in the string.
Input:  "1234567890"
Output: 67890
*/

// 7 kata

function solution(digits) {
    const fiveDigitNumbers = [];
    for (let i = 0; i <= digits.length - 5; i++) {
        const chunk = digits.slice(i, i + 5);
        fiveDigitNumbers.push(Number(chunk));
    }
    return Math.max(...fiveDigitNumbers);
}