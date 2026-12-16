const { captureOwnerStack } = require("react");

const myArray = ['kali', 'khal', 'Milo', 'Gregor'];

// myArray.forEach((num) => {
// myArray.find(())
// myArray.findIndex(

// for (let index = 0; index < 5; index++) {
//     console.log("Hi");
// }

// // Let's loop 3 times instead of 5
// for (let index = 0; index < 3; index++) {
//     console.log("Bye");
// }

for(let i = 0; i < myArray.length; i++) {
    console.log(i);
    console.log(myArray[i]);
}

const myNumbers = [1, 1, 5];
let sumOfNumbers = 0;

for(let i = 0; i < myNumbers.length; i++) {
    sumOfNumbers += myNumbers[i];
}


console.log(sumOfNumbers);

myNumbers.forEach(thisNumber => console.log(thisNumber));


for(let i = 0; i < myNumbers.length; i++) {
    console.log(myNumbers[i]);
}
