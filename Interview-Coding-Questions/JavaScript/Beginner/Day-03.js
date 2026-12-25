/*

Day 3 – Array basics
21. Find the largest element in an array.
22. Find the smallest element in an array.
23. Find the second-largest element.
24. Find the second-smallest element.
25. Reverse an array without using reverse().
26. Remove duplicate elements from an array.
27. Find the sum of all array elements.
28. Find even and odd numbers from an array.
29. Move all zeros to the end.
30. Find the missing number in an array from 1 to n.


*/

//!   21. Find the largest element in an array.

// function findLargest(arr) {
//     let max = arr[0]

//     for(let i = 0; i < arr.length; i++){
//         if (max < arr[i]) {
//             max = arr[i]
//         }
//     }

//     return max;
// }

// with the help of reduce

// const findLargest = (arr) => {
//     return [...arr].reduce((curr, max) => {
//         return curr > max ? curr : max
//     }, [0])
// }

// with the help of sort
// const findLargest = (arr) => {
//     return [...arr].sort((a, b) => b - a)[0];
// }

// with Math.max
const findLargest = (arr) => {
  return Math.max(...arr);
};

// console.log(findLargest([2, 44, 54, 7, 10, 3, 6]));

//!  22. Find the smallest element in an array.

// const findSmallest = (arr)=> {
//     let min = arr[0];

//     for(let i = 1; i < arr.length; i++){
//         if (min > arr[i]) {
//             min = arr[i]
//         }
//     }
//     return min;
// }

// with help of reduce
// const findSmallest = (arr) => {
//     return [...arr].reduce((curr, min) => {
//         return curr < min ? curr : min
//     })
// }

// sort
// const findSmallest = (arr) => {
//     return [...arr].sort((a, b) => a - b)[0]
// }

// math.min
const findSmallest = (arr) => {
  return Math.min(...arr);
};

// console.log(findSmallest([45, 50, 2, 5, 10]));

//!  23. Find the second-largest element.

// const secLargest = (arr) => {
//   let max = -Infinity;
//   let secMax = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//         secMax = max
//         max = arr[i]
//     } else if (secMax < arr[i] && max > arr[i]) {
//         secMax = arr[i]
//     }
//   }
//   return secMax === -Infinity ? undefined : secMax;
// };

// with sort
// const secLargest = (arr) => {
//     let uniq = [...new Set(arr)];
//     uniq.sort((a, b) => b - a)[1];

//     return uniq.length > 1 ? uniq[1] : undefined;
// }

// with reduce 
const secLargest = (arr) => {
    const result = arr.reduce(
        (acc, curr) => {
            if (curr > acc.max) {
                acc.secMax = acc.max;
                acc.max = curr;
            } else if (curr > acc.secMax && curr < acc.max) {
                acc.secMax = curr;
            }

            return acc;

        }, {max: -Infinity, secMax: -Infinity}
    )

    return result.secMax === -Infinity ? undefined : result.secMax;
}

// console.log(secLargest([2, 4, 62, 10, 32]));
// console.log(secLargest([5, 5, 4, 3]))
// console.log(secLargest([10, 10, 10]))
// console.log(secLargest([-10, -5, -20]))
// console.log(secLargest([1]))
 


//!  24. Find the second-smallest element.

// const secSmallest = (arr) => {
//     let min = Infinity;
//     let secMin = Infinity;

//     for(let i = 0; i < arr.length; i++){
//         if (arr[i] < min) {
//             secMin = min;
//             min = arr[i];
//         } else if (arr[i] < secMin && arr[i] > min) {
//             secMin = arr[i];
//         }
//     }

//     return secMin === Infinity ? undefined : secMin;
// }

// sort
// const secSmallest = (arr) => {
//     let uniq = [...new Set(arr)];
//     uniq.sort((a, b) => a - b);
//     return uniq.length > 1 ? uniq[1] : undefined;
// }

// reduce 
const secSmallest = (arr) => {
    const result = arr.reduce(
        (acc, curr) => {
            if (curr < acc.min) {
                acc.secMin = acc.min;
                acc.min = curr;
            } else if (acc.secMin > curr && curr > acc.min) {
                acc.secMin = curr;
            }

            return acc;

        }, {min: Infinity, secMin: Infinity}
    )

    return result.secMin === Infinity ? undefined : result.secMin;
}

console.log(secSmallest([2, 4, 62, 10, 32, 1])); // 2
console.log(secSmallest([5, 5, 4, 3])) // 4
console.log(secSmallest([10, 10, 10])) // und
console.log(secSmallest([-10, -5, -20])) // -10
console.log(secSmallest([1])) // und