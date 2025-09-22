//Data-Extraction.js

//Use fs module to read file.txt
const fs = require('fs');
const text = fs.readFileSync('SampleData.txt', 'utf8');

//Define Regex Patterns
const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/gi;
const phonePattern = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
const currencyPattern = /\$(?:\d{1,3}(?:,\d{3})*|\d+)(?:\.\d{2})?/g;
const cardPattern = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
const timePattern = /\b(?:(?:[01]\d|2[0-3]):[0-5]\d|(?:1[0-2]|0?[1-9]):[0-5]\d\s?(?:AM|PM))\b/gi;
const hashtagPattern = /#[A-Za-z0-9_]+/g;

//Apply Regex to text using match
const matches ={
    Emails: text.match(emailPattern) || [],
    Phones: text.match(phonePattern) || [],
    Currencies: text.match(currencyPattern) || [],
    Cards: text.match(cardPattern) || [],
    Time: text.match(timePattern) || [],
    Hashtags: text.match(hashtagPattern) || [],
}

//Print extracted data
for (const type in matches) {
    console.log(`${type} found:`, matches[type]);
}