
index = 50;
countZero = 0;

function doMove(move) {
    // Read move
    moveDirection = move[0];
    moveAmount = move.slice(1);
    console.log("Read move: ", moveDirection, moveAmount);

    // Calculate actual movement, 100 moves rotates 360 degrees so 100, 200, 300, .. moves do nothing -> modulus
    moveAmount = moveAmount % 100;
    console.log(moveAmount);

    // Move
    console.log('Current index: ', index);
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
    console.log('New index: ', index);

    // Correct index
    if (index < 0) { index += 100; }
    else if (index > 99) { index -= 100; }
    console.log('New corrected index: ', index);

    // Count up if index = 0
    if (index == 0) { countZero++; }
}

// Read input txt
const fs = require('fs');
const filePath = './Day 1/day1_input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);

// Do Move for each element
lines.forEach(doMove);

console.log('Resulting index: ', countZero);