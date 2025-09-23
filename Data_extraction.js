//Data_extraction.js

//DEFINE REGEX PATTERNS IN A DICTIONARY
const patterns = {
    Email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/gi,
    Phone: /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g,
    Currency: /\$(?:\d{1,3}(?:,\d{3})*|\d+)(?:\.\d{2})?/g,
    Card: /\b(?:\d{4}[ -]?){3}\d{4}\b/g,
    Time: /\b(?:(?:[01]\d|2[0-3]):[0-5]\d|(?:1[0-2]|0?[1-9]):[0-5]\d\s?(?:AM|PM))\b/gi,
    Hashtags: /#[A-Za-z0-9_]+/g,
};

// Safely set text
function setText(node, text) {
    node.textContent = text;
}

//Function to Extract Data 
function extractData() {
    const input = document.getElementById('input-field').value || '';
    if (!input.trim()) {
        alert('Please paste or type some data to extract from.');
        return;
    }

    const type = document.getElementById('data-type').value;

    // Function to run regex pattern and return the matches
    function findMatches(pattern) {
        if (pattern && typeof pattern.lastIndex === 'number') pattern.lastIndex = 0;
        const raw = input.match(pattern) || [];
        // Remove Duplicates in matches
        const seen = new Set();
        const unique = [];
        raw.forEach(m => {
            if (!seen.has(m)) {
                seen.add(m);
                unique.push(m);
            }
        });
        return unique;
    }

    const output = [];

    if (type === 'all') {
        for (const key in patterns) {
            output.push({ type: key, matches: findMatches(patterns[key]) });
        }
    } else {
        const pat = patterns[type];
        if (!pat) {
            displayResults([]);
            return;
        }
        output.push({ type, matches: findMatches(pat) });
    }

    displayResults(output);
}

//Display results after Data extraction
function displayResults(results) {
    const container = document.getElementById('extracted-data');
    container.innerHTML = '';

    if (!results || results.length === 0) {
        setText(container, 'No matches found.');
        return;
    }

    //Organise Results in an array
    results.forEach(section => {
        const heading = document.createElement('h3');
        setText(heading, section.type);
        container.appendChild(heading);

        if (section.matches.length === 0) {
            const p = document.createElement('p');
            setText(p, 'No matches found for this type.');
            container.appendChild(p);
            return;
        }

        const ul = document.createElement('ul');
        section.matches.forEach(item => {
            const li = document.createElement('li');
            setText(li, item);
            ul.appendChild(li);
        });
        container.appendChild(ul);
    });
}

// Wire the button after DOM loads
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('extract-btn')
        .addEventListener('click', extractData);
});





