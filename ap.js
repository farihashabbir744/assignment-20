// Question 1
  function showDateTime() {
    document.getElementById("datetime").innerHTML = new Date().toString();
  }
  setInterval(showDateTime, 1000);

//   Question 2

function greetUser(firstName, lastName) {
  console.log("Hello, " + firstName + " " + lastName + "!");
}

// Question 3

function addNumbers(a, b) {
  return a + b;
}


// Question 4
    function calculator(num1, num2, operator) {
      let result;

      if (operator === "+") {
        result = num1 + num2;
      } else if (operator === "-") {
        result = num1 - num2;
      } else if (operator === "*") {
        result = num1 * num2;
      } else if (operator === "/") {
        result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
      } else {
        result = "Invalid operator";
      }

      return result;
    }

    function calculate() {
      const num1 = Number(prompt("Enter first number:"));
      const num2 = Number(prompt("Enter second number:"));
      const operator = prompt("Enter operator (+, -, *, /):");

      const answer = calculator(num1, num2, operator);
      document.getElementById("result").innerHTML = "Result: " + answer;
    }

    // Question 5
    function square(x) {
  return x * x;
    }

    // Question 6
    function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}


    // Question 7
  function showCounting(start, end) {
    let result = "";
    for (let i = start; i <= end; i++) {
      result += i + " ";
    }
    document.getElementById("output").innerText = result;
  }
  showCounting(1, 10);

// Question 8
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(x) {
        return x * x;
    }
    let hypotenuseSquared = calculateSquare(base) + calculateSquare(perpendicular);
    return Math.sqrt(hypotenuseSquared);
}
let base = 3;
let perpendicular = 4;
let hypotenuse = calculateHypotenuse(base, perpendicular);
console.log("Hypotenuse =", hypotenuse); // Hypotenuse = 5


// Question 9

function rectangleArea(width, height) {
    return width * height;
}
let area1 = rectangleArea(5, 10);
console.log("Area (using values):", area1); 

// Question 10

function isPalindrome(str) {
    let cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    let reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reversedStr;
}
console.log(isPalindrome("madam"));      
console.log(isPalindrome("racecar"));     
console.log(isPalindrome("hello"));       
console.log(isPalindrome("A man, a plan, a canal, Panama")); 


// Question 11

function capitalizeWords(str) {
    return str
        .split(' ')                        
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');                      
}
let exampleString = 'the quick brown fox';
let result = capitalizeWords(exampleString);
console.log(result); 

// Question 12

function capitalizeWords(str) {
    let words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
let exampleString = 'the quick brown fox';
let result = capitalizeWords(exampleString);
console.log(result); 
function findLongestWord(str) {
    let words = str.split(' ');
    let longestWord = '';
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    return longestWord;
}
let a = 'Web Development Tutorial';
let b = findLongestWord(a);
console.log(b); 
// Question 13
function countLetter(str, letter) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) { 
            count++;
        }
    }
    return count;
}
let result = countLetter('JSResourceS.com', 'o');
console.log(result);

// Question 14
function calcCircumference(radius) {
    let circumference = 2 * Math.PI * radius;
    console.log(`The circumference is ${circumference}`);
}
function calcArea(radius) {
    let area = Math.PI * radius * radius; 
    console.log(`The area is ${area}`);
}
let radius = 7;
calcCircumference(radius);
calcArea(radius);


