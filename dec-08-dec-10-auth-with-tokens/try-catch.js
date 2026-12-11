// // This doesn't add context to what broke, it just says something broke around the email
// const EMAIL_MISSING = -1;
// function doSomeWork(){
//     // ...
//     // ...
//     if(someCondition){
//         return EMAIL_MISSING;
//     }

//     if(someOtherCondition){
//         return -2;
//     }
// }


// // I have to check for error codes after calling the function
// if(doSomeWork() === EMAIL_MISSING){
//     console.log("Something broke");
// }


// Exceptions are more meaninful error
// they come with support by programming languages
// const petName = 8;
// try{
//     // this is going to have some code that could break
//     console.log(petName.toUpperCase());
//     console.log("This is a very important message inside the try-block")
// } catch(myFirstExeption){
//     console.log("Sorry, something broke while trying to get an upper case version of the pet name");
//     console.log(myFirstExeption.message);
// }

// console.log("This is a very important message")
// when an exception happens the program stops and looks for a catch block. If there is no catch-block, the code just breaks to the terminal or browser


function workingWithExceptions(input) {
    if(input === null){
        throw new Error("Input cannot be null");
        // throwing an error stops the application
        // javascript will look for the nearest catch block that contains the code that broke
    }
}

try{
    workingWithExceptions(null);
}
catch(error){
    console.log("Sorry, something broke inside a function I called");
    console.log("But it is my responsibility to handle it");
}

console.log("This is a very important message after my code! :)")
