//Data-Extraction.js

//USE FS MODULE TO READ SampleData.txt
const fs = require('fs');
const text = fs.readFileSync('SampleData.txt', 'utf8');


//DEFINE REGEX PATTERNS
//Matches standard email addresses with letters,numbers, valid domain names and special characters
const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/gi;

//Matches US-style 10-digit phone numbers
const phonePattern = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;

//Matches any dollar amounts
const currencyPattern = /\$(?:\d{1,3}(?:,\d{3})*|\d+)(?:\.\d{2})?/g;

//Matches 16-digit credit card numbers
const cardPattern = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;

//Matches time in the 12-hour or 24-hour format
const timePattern = /\b(?:(?:[01]\d|2[0-3]):[0-5]\d|(?:1[0-2]|0?[1-9]):[0-5]\d\s?(?:AM|PM))\b/gi;

//Matches any hashtags starting with a #
const hashtagPattern = /#[A-Za-z0-9_]+/g;


//APPLY REGEX TO TEXT USING MATCH
const matches ={
    Emails: text.match(emailPattern) || [],
    Phones: text.match(phonePattern) || [],
    Currencies: text.match(currencyPattern) || [],
    Cards: text.match(cardPattern) || [],
    Time: text.match(timePattern) || [],
    Hashtags: text.match(hashtagPattern) || [],
}

//PREPARE OUTPUT/RESULTS
let output = "";

//PRINT EXTRACTED DATA ON CONSOLE AND STORE RESULTS
for (const type in matches) {
    const line = `${type} (${matches[type].length} found): ${matches[type].join(", ")}\n`;
    console.log(line);
    output += line;
}

//WRITE THE RESULTS IN Results.txt
fs.writeFileSync("results.txt", output, "utf8");
console.log("Results have been written to results.txt");

