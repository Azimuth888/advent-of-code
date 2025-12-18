
index = 50;
countZero = 0;

function doMove(move) {
    // Read move
    moveDirection = move[0];
    moveAmountRaw = move.slice(1);
    //console.log("--- Read move: ", moveDirection, moveAmountRaw);

    // Calculate actual movement, 100 moves rotates 360 degrees so 100, 200, 300, .. moves do nothing -> modulus
    moveAmount = moveAmountRaw % 100;
    passingZero = Math.floor(moveAmountRaw / 100);
    countZero += passingZero;


    // Move
    //console.log('Current index: ', index);
    indexPreMove = index;
    switch (moveDirection) {
        case 'L':
            index = index - moveAmount;
            break;
        case 'R':
            index = index + moveAmount;
            break;
        default:
            console.error("Move direction does not exist: ", moveDirection);
    }
    //console.log('New index: ', index);


    validCount = 1; 
    if (indexPreMove == 0) {validCount = 0; /*console.log('asonetuhasoetnuh', passingZero, moveAmountRaw);*/}
    // Correct index
    if (index == 0) { countZero += validCount; /*console.log('aoeu', validCount);*/}
    else if (index < 0) { 
        index += 100; 
        countZero +=validCount; 
        /*console.log('added zero Correct low');*/
    }
    else if (index > 99) { index -= 100; countZero+=validCount; /*console.log('added zero Correct high');*/}

    //console.log('New corrected index: ', index);

}

// Read input txt
const fs = require('fs');
const filePath = './Day 1/day1_input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);

// Do Move for each element
lines.forEach(doMove);

// doMove('R1000');
// doMove('L1000');
// doMove('L50');
// doMove('R1');
// doMove('L1');
// doMove('L1');
// doMove('R1');
// doMove('R100');
// doMove('R1');

// doMove('L50');
// doMove('R101');

// doMove('L50')
// doMove('L68');
// doMove('L30');
// doMove('R48');
// doMove('L5');
// doMove('R60');
// doMove('L55');
// doMove('L1');
// doMove('L99');
// doMove('R14');
// doMove('L82');
// doMove('R1000');
console.log('Resulting passed zero : ', countZero);