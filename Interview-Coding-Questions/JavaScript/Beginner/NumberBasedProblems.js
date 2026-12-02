/*

1. Check whether a number is even or odd.
2. Find the largest of three numbers.
3. Find the smallest of three numbers.
4. Check whether a number is positive, negative or zero.
5. Swap two numbers without using a third variable.
6. Find the factorial of a number.
7. Print the multiplication table of a number.
8. Find the sum of digits of a number.
9. Reverse a number.
10. Check whether a number is a palindrome.
11. Check whether a number is prime.
12. Print all prime numbers between 1 and 100.
13. Generate the Fibonacci series.
14. Check whether a number is an Armstrong number.
15. Find the GCD (HCF) of two numbers.


*/

//! 1. Check whether a number is even or odd.


// 1st method
// const checkNumber = (num) => {
//     if (num % 2 === 0) {
//         return true;
//     } else return false;
// }


// 2nd method
// const checkNumber = (num) => {
//     return num % 2 === 0;
// };


// 3rd method

const checkNumber = (num) => num % 2 === 0;

// console.log(checkNumber(4));


//! 2. Find the largest of three numbers.

// without build in method

// const largestNum = (a, b, c) => {
//     if (a >= b && a >= c) {
//         return `${a} is greater`;
//     } else if (b >= a && b >= c) {
//         return `${b} is greater`;
//     } else {
//         return `${c} is greater`;
//     }
// };

// with build in method

const largestNum = (a, b, c) => {
    const largest = Math.max(a, b, c);
    return `${largest} is largest number`
}

// console.log(largestNum(9, 7, 6))


//! 3. Find the smallest of three numbers.

// without buildin methodes

const smallestNum = (a, b, c) => {
    if (a <= b && a <= c) {
        return `${a} is smallest`;
    } else if (b <= a && b <= c) {
        return `${b} is smallest`;
    } else {
        return `${c} is smallest`;
    }
}


// with build in methodes

const smallest = (a, b, c) => {
    const small = Math.min(a, b, c);

    return `${small} is smallest number`
}

// console.log(smallest(22, 7, 21));



//! 4. Check whether a number is positive, negative or zero.

const checkNum = (num) => {
    if (num > 0) {
        return `${num} is positive`;
    } else if (num === 0) {
        return `${num} is zero`;
    } else {
        return `${num} is negative`;
    }
}

// console.log(checkNum(8))
// console.log(checkNum(-9))
// console.log(checkNum(0))
// console.log(checkNum(0.5))


//!  5. Swap two numbers without using a third variable.

// with array destructuring 

// const swap = (a , b) => {
//     [a, b] = [b, a];

//     return `a is ${a} and b is ${b}`
// }

// with arthmatic 

const swap = (a , b) => {
    a = a + b;
    b = a - b;
    a = a - b;

    return `a is ${a} and b is ${b}`
}

console.log(swap(22, 14));