/*


Day 4 – Array methods and manipulation
31. Implement your own map().
32. Implement your own filter().
33. Implement your own reduce().
34. Implement your own forEach().
35. Implement your own find().
36. Implement your own findIndex().
37. Implement your own includes().
38. Merge two arrays without duplicates.
39. Find common elements between two arrays.
40. Find the difference between two arrays.


*/


//!   31. Implement your own map().

Array.prototype.myMap = function(callback, thisArg){
    if (typeof callback !== "function") {
        throw new Error(`${callback} must be a function`);
    }

    let array = this;
    let result = new Array(array.length);

    for(let i = 0; i < array.length; i++){
        result = callback.call(thisArg, array[i], i, array)
    }

    return result;

}