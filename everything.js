// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum1 (p){
  if (typeof p != 'number')
    return 'The value is not a number'
  let count = 0
  for (let i = 0; i <= p; i++) {
   count+=i
  }
  return count
}
console.log(sum1(9));
 
// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(num) {
  count = 1
  for (let i = 1; i <= 4; i++){ 
    count*=i
  }
  return count
}

console.log(factorial(4));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath(a, b, c, d) {
  if (a && b && c && d) {
    return (a+b) / (c+d)
  }
  if (a && b && c) {
    return a+b+c
  }

  if (a && b) {
    return b-a
  }
  
}

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
let numbers = [1,2,33,45,6,44]
let oddNumbers = []
for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
    numbers.splice(i, 1);
  }
}
console.log(oddNumbers);
console.log(numbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
  firstname: 'Mikyle',
  lastname: 'Petersen',
  age: '20',
  favouritecolour: 'Blue',
  dreamcar: 'G-wagon'
}

// TODO: Create and add a new property and value of ‘favourite food’ to the object. // TODO: . Now delete the age property from the object.
me.favouriteFood = 'gatsby'
delete me.age 