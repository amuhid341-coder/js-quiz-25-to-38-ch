// // 1. Write a program that takes a positive integer from user &
// // display the following in your browser.
// // a. number
// // b. round off value of the number
// // c. floor value of the number
// // d. ceil value of the number
// // let num = parseFloat(prompt(`Enter the positive number`))
// // console.log(`Number : ${num}`);
// // console.log(`Round off value : ` + Math.round(num));
// // console.log(`Floor Value : ` + Math.floor(num) );
// // console.log(`ceil Value : ` + Math.ceil(num) );

// // 2. Write a program that takes a negative floating point
// // number from user & display the following in your browser.
// // a. number
// // b. round off value of the number
// // c. floor value of the number
// // d. ceil value of the number

// // let num1 = parseFloat(prompt(`Enter the negative number`))
// // console.log(`Number : ${num1}`);
// // console.log(`Round off value : ` + Math.round(num1));
// // console.log(`Floor Value : ` + Math.floor(num1) );
// // console.log(`ceil Value : ` + Math.ceil(num1) );


// // 3. Write a program that displays the absolute value of a
// // number.
// // E.g. absolute value of -4 is 4 & absolute value of 5 is 5

// // let num2 = parseFloat(prompt(`Enter the number to the absolute value`))
// // console.log(`Number : ${num2}`);
// // console.log(`Number` + Math.abs(num2));

// // 4. Write a program that simulates a dice using random()
// // method of JS Math class. Display the value of dice in your
// // browser.:


// // let random4 = Math.random() * 7
// // console.log(`This is the dice : ` + parseInt(random4) )

// // // 5. Write a program that simulates a coin toss using random()
// // // method of JS Math class. Display the value of coin in your
// // // browser
 
// // let random1 = Math.random() * 3
// // console.log(`1 = heads and 2 = tails this your number ` +  parseInt(random1))

// // // 6. Write a program that shows a random number between 1
// // // and 100 in your browser.

// // let random2 = Math.random() * 100
// // console.log(`Number` + parseInt(random2));


// // // 7. Write a program that asks the user about his weight. Parse
// // // the user input and display his weight in your browser.
// // // Possible user inputs can be:
// // // a. 50
// // // b. 50kgs
// // // c. 50.2kgs
// // // d. 50.2kilograms

// // // let weight1 = parseFloat(prompt(`enter you weight`))
// // // console.log(`your weight is ${weight1}kgs`);

// // // 8. Write a program that stores a random secret number from
// // // 1 to 10 in a variable. Ask the user to input a number
// // // between 1 and 10. If the user input equals the secret
// // // number, congratulate the user.

// // let random3 = Math.floor(Math.random() * 10) + 1;

// // let userinput = parseInt(prompt(`Enter the number between 1 to 10`));
// // if(userinput === random3){
// //     alert(`conratulations you guess correct number`);
// // }else if(userinput === random3 - 1){
// //     alert(` you are little low`);
// // }else if(userinput === random3 - 2){
// //     alert(` you are to low`);
// // }else if(userinput === random3  + 1){
// //     alert(` you are little high`);
// // }else if(userinput === random3 + 2){
// //     alert(` you are to high`);
// // }else{
// //     console.log(`you are wrong`);
// // }

// // // DATE METHODS

// // // 1. Write a program that displays current date and time in
// // // your browser.
// // // let currentDate = new Date()
// // // console.log(`Current date : ${currentDate}`);

// // // 2. Write a program that alerts the current month in words.
// // // For example December.

// // let getMonthsNumber = new Date().getMonth();
// // let months = [
// //     "January",
// //     "February",
// //     "March",
// //     "April",
// //     "May",
// //     "June",
// //     "July",
// //     "August",
// //     "September",
// //     "October",
// //     "November",
// //     "December"
// // ];
// // alert(`the current month is ` + months[getMonthsNumber])

// // // 3. Write a program that alerts the first 3 letters of the current
// // // day, for example if today is Sunday then alert will show
// // // Sun.

// // let getday = new Date().getDay()
// // let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// // alert(`Current day is : ` + days[getday])

// // // 4. Write a program that displays a message “It’s Fun day” if
// // // its Saturday or Sunday today.

// // if (getday === 6 ||getday === 0) {
// //     alert(`It’s Fun day`)
// // }else{
// //     alert(`It’s not Fun day`)
// // }

// // // 5. Write a program that shows the message “First fifteen
// // // days of the month” if the date is less than 16th of the month
// // // else shows “Last days of the month”.

// // let todayDate = new Date().getDate();

// // if(todayDate < 16){
// //     alert("First fifteen days of the month");
// // }else{
// //     alert("Last days of the month");
// // }

// // 6. Write a program that determines the minutes since
// // midnight, Jan. 1, 1970 and assigns it to a variable that
// // hasn't been declared beforehand. Use any variable you like
// // to represent the Date object.

// let currentDate1 = new Date()
// let minutes = new Date().getTime() / (1000 * 60)
// let time = new Date().getTime()
// console.log(`Current date : ${currentDate1}`);
// console.log(`milliseconds since : ${time}`);
//  console.log(`Minutes since 1970: ${minutes}`);
 

// // 7 . Write a program that tests whether it's before noon and
// // alert “Its AM” else “its PM”.

// let now = new Date()
// let hours = now.getHours()
// if(hours < 12){
//     alert(`Its Am`)
// }else{
//     alert(`Its Pm`)
// }

// // 8. Write a program that creates a Date object for the last day
// // of the last month of 2020 and assigns it to variable named
// // laterDate.

// let dec2020 = new Date(2020 ,11 ,31);
// console.log(dec2020);


// // 9. Create a date object of the starting date of this Ramadan
// // and alert the number of days past since 1st Ramadan?
// // Note: 1st Ramadan was on June 18, 2015

// let ramzan2015 = new Date(2015 ,5 ,18)
// let today = new Date()
// let diff = today - ramzan2015
// let days = diff / (1000 * 60 * 60 * 24)
// console.log(Math.floor(days) + ` : days have passed since 1st Ramadan was on June 18, 2015`);


// // 10. Write a program that displays in your browser the
// // seconds that elapsed between the reference date and the
// // beginning of 2015.

// let elapsed2015 = new Date(2015 ,11 ,5)
// let diff1 = today - elapsed2015
// let elapsedDays = diff / (1000 * 60)
// console.log( Math.floor(elapsedDays)+ ` : seconds have passed since : ${elapsed2015} `);


// // 11. Create a Date object for the current date and time.
// // Extract the hours, reset the date object an hour ahead and
// // finally display the date object in your browser

// let currentDate2 = new Date()
// let hours1 = currentDate2.getHours()
// currentDate2.setHours(hours + 1)
// console.log(currentDate2);


// // 12. Write a program that creates a date object and show the
// // date in an alert box that is reset to 100 years back?

// let CurrentDate3 = new Date(1926 ,)
// alert(CurrentDate3);

// // 13. Write a program to ask the user about his age. Calculate
// // and show his birth year in your browser.

// let userAge = parseInt(prompt(`Enter your age`))
// let currentYear = new Date().getFullYear()
// let birthYear = currentYear - userAge
// console.log(`Your current age is ${userAge}\n Your birth year is ${birthYear}`);

// // 14. Write a program to generate your K-Electric bill in your
// // browser. All the amounts should be rounded off to 2
// // decimal places. Display the following fields:
// // a. Customer Name
// // b. Current Month
// // c. Number of units
// // d. Charges per unit
// // e. Net Amount Payable (within Due Date)
// // f. Late Payment Surcharge
// // g. Gross Amount Payable (after Due Date)
// // Where,

// let customerName = prompt(`Enter your name`)
// let month = prompt(`Enter your months`)
// let units = Number(prompt(`enter the units you have used in this months`))
// let chargesPerUnit = Number(prompt("Enter Charges per Unit"));
// let netAmount = units * chargesPerUnit 
// let lateCharges = netAmount * 0.05
// let grossAmount = netAmount + lateCharges

// document.writeln(`
// Customer Name: ${customerName} <br>
// Month: ${month} <br>
// Units: ${units} <br>
// Charges Per Unit: ${chargesPerUnit.toFixed(2)} <br>
// Net Amount Payable: ${netAmount.toFixed(2)} <br>
// Late Payment Surcharge: ${lateCharges.toFixed(2)} <br>
// Gross Amount Payable: ${grossAmount.toFixed(2)}
// `);

// // 1. Write a function that displays current date & time in your
// // browser.

// function CurrentDate6(){
//     let currentdate = new Date()
   
//     document.writeln(` </br>${currentdate}`)
// }
// CurrentDate6()


// // 2. Write a function that takes first & last name and then it
// // greets the user using his full name.

// function fullName(){
//     let firstName = prompt(`Enter your first name`)
//     let lastName = prompt(`Enter your last name`)
//     return firstName + ` ` + lastName
// }
//    let fname = fullName()
//    document.writeln(`</br>` + fname)


// //    3. Write a function that adds two numbers (input by user)
// // and returns the sum of two numbers.

// function sum(a,b){
// return a + b
// }
// console.log(sum(4,5));

// function miniCalculator(num1,num2,operator){
//     if (operator === `+`) {
//         return num1 + num2
//     }else if(operator === `-`){
//         return num1 - num2
//     }else if(operator === `/`){
//         return num1 / num2
//     }else if(operator === `*`){
//         return num1 * num2
//     }else{
//         return `Invalid value`
//     }
// }
// console.log(miniCalculator());

// // 5. Write a function that squares its argument.

// function squares(a) {
//     return a * a
// }
// console.log(squares(55));


// // 6. Write a function that computes factorial of a number.

function factorial2(a){
    let result = 1
    
for (let i = 1; i <= a; i++) {
    result = result * i
    
}
return result
}
let result = factorial2(5)
console.log(result);

// 7. Write a function that take start and end number as inputs
// & display counting in your browser.

function stend(start,end){
    for(i = start;i <= end;i++)[
console.log(i)

    ]
}
stend(5,100)

// 8. Write a nested function that computes hypotenuse of a
// right angle triangle.
// Hypotenuse2 = Base2 + Perpendicular2
// function | JAVASCRIPT
// Page 2 of 4
// Take base and perpendicular as inputs.
// Outer function : calculateHypotenuse()
// Inner function: calculateSquare()
// function calculateHypotenuse(base, perpendicular){

function calculateHypotenuse(base, perpendicular){

    function calculateSquare(x){
        return x * x
    }

    let hypotenuse = Math.sqrt(
        calculateSquare(base) + calculateSquare(perpendicular)
    )

    return hypotenuse
}

let result1 = calculateHypotenuse(3,4)
document.writeln(result1)

// 9. Write a function that calculates the area of a rectangle.
//  A = width * height
//  Pass width and height in following manner:
// i. Arguments as value
// ii. Arguments as variables

// i) Arguments as Values
function area1(width, height){
    return width * height
}

document.writeln(area1(5,10))

// ii) Arguments as Variables
function area2(width, height){
    return width * height
}

let w = 6
let h = 8

document.writeln(area2(w,h))

// 10. Write a JavaScript function that checks whether a passed
// string is palindrome or not?
// A palindrome is word, phrase, or sequence that reads the same backward as
// forward, e.g., madam.

function checkPalindrome(str){

    let reversed = str.split("").reverse().join("")

    if(str === reversed){
        return "Palindrome"
    }
    else{
        return "Not Palindrome"
    }
}

document.writeln(checkPalindrome("madam"))

// 11. Write a JavaScript function that accepts a string as a
// parameter and converts the first letter of each word of the
// string in upper case.
// EXAMPLE STRING : 'the quick brown fox'
// EXPECTED OUTPUT : 'The Quick Brown Fox'

function capitalizeWords(str){

    let words = str.split(" ")

    for(let i = 0; i < words.length; i++){
        words[i] = words[i][0].toUpperCase() +
                   words[i].slice(1)
    }

    return words.join(" ")
}


document.writeln(capitalizeWords("the quick brown fox"))


// 12. Write a JavaScript function that accepts a string as a
// parameter and find the longest word within the string.
// EXAMPLE STRING : 'Web Development Tutorial'
// EXPECTED OUTPUT : 'Development'

function longestWord(str){

    let words = str.split(" ")
    let longest = ""

    for(let word of words){
        if(word.length > longest.length){
            longest = word
        }
    }

    return longest
}

document.writeln(longestWord("Web Development Tutorial"))

// 13. Write a JavaScript function that accepts two arguments, a
// string and a letter and the function will count the number of
// function | JAVASCRIPT
// Page 3 of 4
// occurrences of the specified letter within the string.
// Sample arguments : 'JSResourceS.com', 'o'

function countLetter(str, letter){

    let count = 0

    for(let i = 0; i < str.length; i++){
        if(str[i] === letter){
            count++
        }
    }

    return count
}

document.writeln(countLetter("JSResourceS.com","o"))


// 14. The Geometrizer
// Create 2 functions that calculate properties of a circle, using
// the definitions here.
// Create a function called calcCircumference:
// • Pass the radius to the function.
// • Calculate the circumference based on the radius, and output
// "The circumference is NN".
// Create a function called calcArea:
// • Pass the radius to the function.
// • Calculate the area based on the radius, and output "The area
// is NN".
// Circumference of circle = 2πr
// Area of circle = πr2

function calcCircumference(radius){
    let result = 2 * Math.PI * radius
    return "The circumference is " + result
}

function calcArea(radius){
    let result = Math.PI * radius * radius
    return "The area is " + result
}

document.writeln(calcCircumference(5))
document.writeln(calcArea(5))
