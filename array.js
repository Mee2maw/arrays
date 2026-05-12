const prompt = require("prompt-sync")();

var a = ["Angelicah", "Melissa", "Jessica", "Ashley", "Brittany", "Amanda", "Samantha", "Stephanie", "Jennifer", "Elizabeth"];
var b = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"];
a.push("John"); 
// is used to add an element to the end of an array, 
// so it cannot be used to add "John" to the beginning of the array.
//  Instead, you can use the unshift method to add "John" to the 
// beginning of the array. Here's how you can do it:
a.unshift("John");
a.pop("Elizabeth");
 a.splice(a.indexOf("Jessica"), 1); 
// it is used to remove an element from
//  an array at a specific index, so it cannot be used to remove "Jessica"
//  from the array. Instead, you can use the splice method to remove "Jessica"
//  from the array. Here's how you can do it:
// -Apparently; Pop is used to remove the last element of an array, so it cannot be used to remove a specific element like "Jessica". Instead, you can use the splice method to remove "Jessica" from the array. Here's how you can do it:
var guestName = prompt("What is your name?");
c = a.concat(b);
if (c.includes(guestName)) {
    console.log("Welcome to the party, " + guestName + "!"); 
} else {
    console.log("Sorry, " + guestName + ", you are not on the guest list.");
}
// a.push("John");
console.log(a);
c = a.concat(b);
console.log(c);
// var c = a.concat(b);
// console.log(c);
// a [ 1,7, 8, 9, 10] = b;
// console.log(a);
var output = [];
var count = 1;
function fizzBuzz() {
    if (count % 3 === 0 && count % 5 === 0) {
        output.push("FizzBuzz");
    } else if (count % 3 === 0) {
        output.push("Fizz");
    } else if (count % 5 === 0) {
        output.push("Buzz");
    } else {
        output.push(count);
    }
    count++;
}
fizzBuzz();
console.log(output);















