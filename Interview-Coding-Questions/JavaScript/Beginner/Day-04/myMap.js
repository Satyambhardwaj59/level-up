//!    31. Implement your own map().

Array.prototype.myMap = function(callback, thisArg){
    if (typeof callback !== "function") {
        throw new TypeError(`${callback} must be a function`);
    }

    let array = this;
    let result = new Array(array.length);

    for(let i = 0; i < array.length; i++){
        if (i in array) {
            result[i] = callback.call(thisArg, array[i], i, array)
        }
    }
    return result;
}

let arr = [1, 2, 3, 4];
let ans = arr.myMap((item) => item*2);
console.log(ans);