//Read input file and split ranges
const fs = require('fs');
const filePath = './Day 2/day2_input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
ranges = content.split(',');

//Init sum
invalidSum = 0;

function isStringRepetition(string, repetition) {
    // repetitions need to fit in string
    if (string.length % repetition.length != 0) {
        return false;
    }

    //Iterate through parts of the substring
    for (let i = 0; i < (string.length / repetition.length); i++) {
        stringPart = string.substr(i * repetition.length, repetition.length);
        if (repetition != stringPart) {
            return false; // not repeating
        }
    }
    return true; // iterated through all parts and never found one not equal
}

function isIdValid(id) {
    id = id.toString();

    //Iterate through repetition from 1 character of id to where n characters where n fits at least twice in id
    for (let i = 1; Math.floor(id.length / i) >= 2; i++) {
        repetition = id.substr(0, i);
        if (isStringRepetition(id, repetition)) {
            return false; // If repetition is found it's an invalid id
        }
    }
    return true; // No repetition found -> a valid id
}

function checkRange(range) {
    //STEP 1: get the start and end of the range
    splitRange=range.split('-');
    rangeStart = Number(splitRange[0]);
    rangeEnd = Number(splitRange[1]);
    //console.log(rangeStart, rangeEnd);
    //console.log(rangeEnd-rangeStart);

    //STEP 2: check id's in range if they are invalid
    for (let i = rangeStart; i <= rangeEnd; i++) {
        if (!isIdValid(i)) {
            //console.log(i);
            invalidSum += i;
        }
    }
}

//Check all ranges
ranges.forEach(checkRange);

//checkRange('11-22');
//checkRange('95-105');

console.log(invalidSum);