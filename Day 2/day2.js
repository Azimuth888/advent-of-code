//Read input file and split ranges
const fs = require('fs');
const filePath = './Day 2/day2_input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
ranges = content.split(',');

//Init sum
invalidSum = 0;

function isIdValid(id) {
    // Id can only be invalid if the length is even (split in two equal parts)
    id = id.toString();
    if (id.length % 2 == 1) {
        //console.log('id valid, length not even:', id);
        return true; // length is uneven so its valid
    }

    // Length is even so let's check if the first half matches the second half
    //console.log('Length is even, halves are: ', id.substr(0, id.length / 2), id.substr(id.length / 2, id.length / 2));
    if (id.substr(0, id.length / 2) == id.substr(id.length / 2, id.length / 2)) {
        return false; // the first half matches the second half -> invalid
    }
    return true; // the halves didn't match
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