/*


roblem Statement
Write a function singleDigit(n) that takes a non-negative integer n and repeatedly does the following until the result is a single digit (0–9):

Convert the current number to its binary representation.

Count the number of 1 bits (set bits) in that binary string.

Replace the number with that count.

Repeat until the number is a single digit, then return it
*/

// 7 kata
function singleDigit(n) {
    if (String(n).length === 1) {
        return n;
    }
    while (true) {
        const binaryStr = n.toString(2);
        const onesOnly = [...binaryStr].filter((bit) => bit === '1');
        n = onesOnly.length;
        if (n < 10) {
            return n;
        }
    }
}