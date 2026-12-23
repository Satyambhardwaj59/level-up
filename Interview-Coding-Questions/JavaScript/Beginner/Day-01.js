/*

1. Reverse a number.
2. Check whether a number is palindrome.
3. Check whether a number is prime.
4. Find factorial of a number.
5. Generate Fibonacci series.
6. Find the sum of digits of a number.
7. Count digits in a number.
8. Check whether a number is Armstrong.
9. Find GCD of two numbers.
10. Find LCM of two numbers.


*/


//! 1. Reverse a number.  

const reverseNum = (num) => {
   let reverse = 0;
   let sign = num < 0 ? -1 : 1

   num = Math.abs(num);

    while(num > 0) {
        let lastDisgit = num % 10;
        reverse = reverse * 10 + lastDisgit;
        num = Math.floor(num / 10);
    }

    return reverse * sign;
}

// console.log(reverseNum(-123));
// console.log(reverseNum(1534236469));


//!  2. Check whether a number is palindrome.

const isPalindrome = (num) => {
    if (num < 0) {
        return false;
    }

    const original = num;
    let reversed = 0;

    while(num > 0){
        let lastDigit = num % 10;
        reversed = reversed * 10 + lastDigit;
        num = Math.floor(num / 10);
    }

    return original === reversed;
}

// console.log(isPalindrome(121));
// console.log(isPalindrome(12321));
// console.log(isPalindrome(12345));
// console.log(isPalindrome(-121));
// console.log(isPalindrome(0));


//!  3. Check whether a number is prime.

const isPrime = (num) => {

    if (num < 2) {
        return false;
    }

    for(let i = 2; i < Math.sqrt(num); i++){
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

// console.log(isPrime(3))  // t
// console.log(isPrime(1)) // f
// console.log(isPrime(10)) // f
// console.log(isPrime(13)) // t


//!  4. Find factorial of a number.

const fact = (num) => {
    if (num < 0) {
        return `Negative numbers ${num} do not have a factorial`;
    }

    if (num === 0 || num === 1) {
        return 1;
    }

    let result = 1;

    for(let i = 1; i <= num; i++){
        result *= i;
    }

    return result;

}

// console.log(fact(4))
// console.log(fact(3))
// console.log(fact(2))
// console.log(fact(0))
// console.log(fact(-4))


//!  5. Generate Fibonacci series.

const fibonacci = (num) => {
    if(num < 1){
        return `Invalid Number ${num}`;
    }

    let prev2 = 0;
    let prev1 = 1;


     if (num === 1) {
        return 0;
    }

    console.log(prev2, ' ');

    console.log(prev1, ' ');

    for(let i = 3; i <= num; i++){
        let curr = prev2 + prev1;

        console.log(curr, ' ');
        prev2 = prev1;
        prev1 = curr
    }
}


// print in array 
// const fibonacci = (num) => {
//     if(num < 1){
//         return `Invalid Number ${num}`;
//     }

//     let result = [];

//     let prev2 = 0;
//     let prev1 = 1;

//     result.push(prev2);

//     if (num === 1) {
//         return result;
//     }

//     result.push(prev1);

//     for(let i = 3; i <= num; i++){
//         let curr = prev2 + prev1;

//         result.push(curr);
//         prev2 = prev1;
//         prev1 = curr
//     }
//     return result;
// }

// console.log(fibonacci(1));


//!  6. Find the sum of digits of a number.

const digitSum = (num) => {
    let sum = 0;

    let sign = num < 0 ? -1 : 1;

    num = Math.abs(num);

    while(num > 0){
        let lastDigit = num % 10;
        sum += lastDigit;
        num = Math.floor(num / 10)
    }

    return sum * sign;
}

// console.log(digitSum(123456)); // 21
// console.log(digitSum(-123456)); // -21

//!  7. Count digits in a number.

const digitCount = (num) => {

    num = Math.abs(num);

    if (num === 0) {
        return 1;
    }

    let count = 0;

    while(num > 0){
        count++;
        num = Math.floor(num / 10)
    }

    return count;
}

// console.log(digitCount(123));
// console.log(digitCount(13));
// console.log(digitCount(123234123));


//!  8. Check whether a number is Armstrong.

const isArmstrong = (n) => {

    if (n < 0) {
        return `invalid input`
    }

    if (n >= 0 && n< 10) {
        return true;
    }
    
    let num = n.toString();
    let sum = 0;
    let power = num.length;

    for(let i of num){
        let value = Math.pow(parseInt(i), power);
        sum += value;
    }

    return sum === parseInt(num);
}

// console.log(isArmstrong(153));
// console.log(isArmstrong(163));
// console.log(isArmstrong(9474));
// console.log(isArmstrong(5));



//!  9. Find GCD of two numbers.


// brute-force approach.

// const gcd = (a, b) => {
    
//     let result = Math.min(a, b);

//     while(result > 0){
//         if (a % result === 0 && b % result === 0) {
//             return result;
//         }
//         result--
//     }
//  return 0;
    
// }


//  Optimized approach (Euclidean Algorithm)

const gcd = (a, b) => {
    a = Math.abs(a)
    b = Math.abs(b)

    while(b !== 0){
        let temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}


// console.log(gcd(45, 25));
// console.log(gcd(12, 18)); // 6
// console.log(gcd(20, 30)); // 10
// console.log(gcd(7, 13));  // 1


//!  10. Find LCM of two numbers.

// brute-force approach.

// const findLCM = (a, b) => {
//     let max = Math.max(a, b);
//     let lcm = max;

//     while((lcm % a !== 0) || (lcm % b !== 0)){
//         lcm += max;
//     }

//     return lcm;
// } 

// GCD methods 

const findLCM = (a, b) => {
     let result = Math.max(a, b);

     while(result > 0){
        if (a % result === 0 && b % result === 0) {
            break;
        }
        result--;
     }

    let lcm = (a * b) / result ;

    return lcm;

}

// console.log(findLCM(6, 8))
// console.log(findLCM(4, 10))


//! LCM of an Array

const arrLCM = (arr) => {
    if (arr.length === 0) {
        return 0;
    }

    let lcm = arr[0];

    for(let i = 1; i < arr.length; i++){
        lcm = findLCM(lcm, arr[i]);
    }

    return lcm;

}

console.log(arrLCM([4, 6, 8, 12]));
console.log(arrLCM([2, 3, 5]));    // 30
console.log(arrLCM([3, 6, 9]));    // 18