//!   33. Implement your own reduce().

Array.prototype.myReduce = function(callback, initialValue){
    if (typeof callback !== "function") {
        throw new TypeError(`${callback} must be a function`);
    }

    let array = this;

    if (array.length === 0 && initialValue === undefined) {
        throw new TypeError("Reduce of empty array with no initial value");
    }

    let accumlator;
    let startingIndex;

    if (initialValue !== undefined) {
        accumlator = initialValue;
        startingIndex = 0;
    } else {
        accumlator = array[0];
        startingIndex = 1;
    }

    for(let i = startingIndex; i < array.length; i++){
        accumlator = callback(accumlator, array[i], i, array)
    }

    return accumlator;

}

const numbers = [1, 2, 3, 4];

const result = numbers.myReduce((acc, curr) => acc + curr, 0);
console.log(result)