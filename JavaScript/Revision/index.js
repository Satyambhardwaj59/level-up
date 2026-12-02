// console.log("Hello world");

// const arr = [1, 2, 3, 4, 5];

// arr.push(6);
// console.log(arr);
// arr.shift();
// console.log(arr);
// console.log(arr.length);


//! Splice 

// const arrSplice = [1,2,5];

// // arrSplice.splice(-1, 0, 3, 4);
// arrSplice.splice(0);
// console.log(arrSplice);

// const frutes = ['apple', 'banana', 'mango']

// frutes.splice(0, 3, "Hello", "everyone", "How", 'are', 'you', 'today');
// console.log(frutes);


//!  Slice

// const arr = ['t', 'e', 's', 't'];

// console.log(arr.slice(1, 3));   // [ 'e', 's' ]
// console.log(arr.slice(-2, 3));   // [ 's' ]


//! Concat

// const arr = [1, 2, 3];

// const arr2 = [7, 8, 9, [10, 11, [12, 13]]];

// const concArr = arr.concat([4, 5], 6, ...arr2);
// // console.log(arr)

// const con = [...arr, 4, 5, 6, ...arr2]

// console.log(concArr)
// console.log(con)

let arr = [1, 2];

// let arrayLike = {
//   0: "something",
//   length: 1
// };

let arrayLike = {
  0: "something",
  1: "else",
  [Symbol.isConcatSpreadable]: true,
  length: 2
};

console.log( arr.concat(arrayLike) );