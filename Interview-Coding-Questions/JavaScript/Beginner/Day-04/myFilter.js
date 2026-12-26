//!   32. Implement your own filter().

Array.prototype.myFilter = function(callback, thisArg){
    if (typeof callback !== "function") {
        throw new TypeError(`${callback} must be a function`);
    }

    let array = this;
    let result = [];

    for(let i = 0; i < array.length; i++){
        if (i in array) {
            if (callback.call(thisArg, array[i], i, array)) {
                result.push(array[i]);
            }
        }
    }

    return result;
}

let arr = [1, 2, 3, 4];
let ans = arr.myFilter((item) => item % 2 === 0);
console.log(ans)