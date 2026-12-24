/*


Day 2 – Strings fundamentals
11. Reverse a string without using reverse().
12. Check whether a string is palindrome.
13. Count vowels and consonants.
14. Find the frequency of each character.
15. Remove spaces from a string.
16. Find the first non-repeating character.
17. Find the first repeating character.
18. Check whether two strings are anagrams.
19. Capitalize the first letter of every word.
20. Find the longest word in a sentence.
21. Count the number of words in a string.
22. Print A to Z using loop.


*/

//!  11. Reverse a string without using reverse().

const reverseString = (str) => {
  let reversed = [];

  for (let i = str.length - 1; i >= 0; i--) {
    reversed.push(str[i]);
  }

  return reversed.join("");
};

// with build in methods

// const reverseString = (str) => {
//     let reversed = String(str).split('').reverse().join('');

//     return reversed
// }

// console.log(reverseString("Hello"));
// console.log(reverseString("Satyam"));
// console.log(reverseString("bhardwaj"));

//!  12. Check whether a string is palindrome.

// const isPalindrome = (str) => {
//     let original = str;
//     let reverse = [];

//     for(let i = str.length-1; i>=0; i--){
//         reverse.push(str[i]);
//     }

//     return original.toLowerCase() === reverse.join('').toLowerCase();
// }

// without use of array

const isPalindrome = (str) => {
  let reverse = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }

  return str.toLowerCase() === reverse.toLowerCase();
};

// with buildin methode

// const isPalindrome = (str) => {
//     let original = str;
//     let reverse = str.split('').reverse().join('');

//     return original.toLowerCase() === reverse.toLowerCase();
// }

// console.log(isPalindrome('Abcdba'));
// console.log(isPalindrome('Abcba'));
// console.log(isPalindrome('Madam'));

//!  13. Count vowels and consonants.

const countVowCon = (str) => {
  let vowel = 0;
  let consonants = 0;

  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();

    if ("aeiou".includes(char)) {
      vowel++;
    } else if (char >= "a" && char <= "z") {
      consonants++;
    }
  }

  return `in this ${str}, ${vowel} vowel and ${consonants} consonants`;
};

// console.log(countVowCon('Satyam'));
// console.log(countVowCon("hello"));       // 2 vowels, 3 consonants
// console.log(countVowCon("javascript"));  // 3 vowels, 7 consonants
// console.log(countVowCon("AEIOU"));       // 5 vowels, 0 consonants
// console.log(countVowCon("123 hello!"));  // 2 vowels, 3 consonants

//!  14. Find the frequency of each character.

// const charFrequency = (str) => {

//     const obj = {};

//     for(let i = 0; i < str.length; i++){
//         let char = str[i].toLowerCase();

//         if (obj[char]) {
//             obj[char]++;
//         } else {
//             obj[char] = 1;
//         }
//     }
//     return obj;
// }

// using for .. of

// const charFrequency = (str) => {
//     const obj = {};
//     for(const char of str.toLowerCase()){
//         obj[char] = (obj[char] || 0) + 1
//     }

//     return obj;
// }

// with build in methods  reduce

// const charFrequency = (str) => {
//     return str.toLowerCase().split('').reduce((acc, curr) => {
//         acc[curr] = (acc[curr] || 0) +1
//         return acc;
//     }, {})
// }

// using map

const charFrequency = (str) => {
  const map = new Map();

  for (const char of str.toLowerCase()) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  return Object.fromEntries(map);
};

// console.log(charFrequency('Hello'));

//!  15. Remove spaces from a string.

// const removeSpace = (str) => {
//     return str.split(' ').join('');
// }

// const removeSpace = (str) => {
//     return str.replaceAll(' ', '')
// }

// without build in

const removeSpace = (str) => {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      result += str[i];
    }
  }

  return result;
};

// console.log(removeSpace('Hello World'));

//!  16. Find the first non-repeating character.

// const nonRepeat = (str) => {

//     for(let i = 0; i < str.length; i++){
//         let count = 0;

//         for(let j = 0; j < str.length; j++){
//             if (str[i] === str[j]) {
//                 count++;
//             }
//         }
//         if (count === 1) {
//             return str[i]
//         }
//     }

//     return null;
// }

// with build in methods

const nonRepeat = (str) => {
  return (
    str.split("").find((char) => str.indexOf(char) === str.lastIndexOf(char)) ||
    null
  );
};

// console.log(nonRepeat('abcdbc'))

//!  17. Find the first repeating character.

// const firstRepeat = (str) => {
//     return str.split('').find(char => str.indexOf(char) !== str.lastIndexOf(char)) || null;
// }

// without buildin methods

// const firstRepeat = (str) => {
//     for(let i = 0; i < str.length; i++){
//         let count = 0;

//         for(let j = 0; j < str.length; j++){
//             if (str[i] === str[j]) {
//                 count++;
//             }
//         }

//         if (count > 1) {
//             return str[i];
//         }
//     }

//     return null;
// }

// optimized approach

const firstRepeat = (str) => {
  let seen = new Set();

  for (let char of str.toLowerCase()) {
    if (seen.has(char)) {
      return char;
    }

    seen.add(char);
  }

  return null;
};

// console.log(firstRepeat(""));

//!  18. Check whether two strings are anagrams.

const isAnagrams = (str1, str2) => {
  const normStr1 = str1.toLowerCase().split(" ").join("");
  const normStr2 = str2.toLowerCase().split(" ").join("");

  if (normStr1.length !== normStr2.length) {
    return false;
  }

  const obj = {};

  for (let char of normStr1) {
    obj[char] = (obj[char] || 0) + 1;
  }

  for (let char of normStr2) {
    if (!obj[char]) {
      return false;
    }

    obj[char]--;
  }

  return true;
};

// console.log(isAnagrams("listen", "silent"));       // true
// console.log(isAnagrams("hello", "world"));         // false
// console.log(isAnagrams("Debit Card", "Bad Credit")); // true

//! 19. Capitalize the first letter of every word.

// const capitalizeFirstLetter = (str) => {
//     return str.split(' ').map(char => char.charAt(0).toUpperCase() + char.slice(1)).join(' ')
// }

const capitalizeFirstLetter = (str) => {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (i === 0 || str[i - 1] === " ") {
      // result += str[i].toUpperCase();

      result += String.fromCharCode(str.charCodeAt(i) - 32);
    } else {
      result += str[i];
    }
  }

  return result;
};

// console.log(capitalizeFirstLetter("hello world javascript developer"));

//! 20. Find the longest word in a sentence.

// const longestWord = (str) => {
//   let longest = "";
//   let current = "";

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] !== " ") {
//       current += str[i];
//     } else {
//       if (current.length >= longest.length) {
//         longest = current;
//       }

//       current = "";
//     }
//   }

//   if (current.length >= longest.length) {
//     longest = current;
//   }

//   return longest;
// };


// with reduce

// const longestWord = (str) => {
//   return str.split(" ").reduce((longest, current) => {
//     return current.length > longest.length ? current : longest ;
//   }, "");
// };


// with sort

const longestWord = (str) => {
    return str.split(' ').sort((a, b) => b.length - a.length)[0]
}

// console.log(longestWord("I am learning JavaScript programming"));


//!  21. Count the number of words in a string.

// const wordsCount = (str) => {
//     let count = 0;

//     for(let i = 0; i < str.length; i++){
//         if (str[i] !== ' ' && (i === 0 || str[i - 1] === ' ')) {
//             count++;
//         }
//     }

//     return count;
// }


// with build in methods

const wordsCount = (str) => {
     return str.trim() === '' ? 0 : str.trim().split(' ').length
}

// console.log(wordsCount("Hello sam"));
// console.log(wordsCount(""));
// console.log(wordsCount("  I am learning"));


//!   22. Print A to Z using loop.

const printAtoZ = () => {
    for(let i = 65; i < 91; i++){
        let char = String.fromCharCode(i);
        console.log(char);
    }
}

printAtoZ();