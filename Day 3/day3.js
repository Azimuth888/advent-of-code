// Plan to find biggest 2 number combo of a bank:
// Step 1:
// in the range from the first battery to the second last battery find biggest number
// can you use Math.max() to find it
// Step 2:
// find the first occurence of this number. Can you use string.indexOf(biggest number)
// This will search and return the index of the first occurence or -1 if it doesnt
// find it, but because of step 1 we know it's there
// Step 3:
// find the biggest battery in the range from index + 1 (search from the biggest) to
// the end of the battery bank. To find the highest battery value past the original
// Step 4:
// so the biggest 2 battery joltage is this first biggest concatenated with the next
// biggest battery to the right of the first battery and then that to a number:
// 4 & 2 -> '4' and '2' -> '42' -> 42