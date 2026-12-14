/*
 Problem Statement
The react-barq-company project entry has two naming errors that can cause broken assets and inconsistent branding:

Image filename typo: barqcompnay.png — letters a and n are swapped. Should be barqcompany.png.

URL typo: Barqq-Company — contains an extra q. Should be Barq-Company (matching the title).

These errors can lead to:

 Broken image (if the actual file is named barqcompany.png)

 Inconsistent project naming across the portfolio

 Confusing links for recruiters/clients
*/
function disemvowel(str) {
    const vowels = ["a", "e", "i", "o", "u"];
    const result = [];

    for (const char of str.split("")) {
        if (!vowels.includes(char.toLowerCase())) {
            result.push(char);
        }
    }

    return result.join("");
}