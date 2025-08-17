function firstMatch(arr, predicate) {
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var item = arr_1[_i];
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}
var numbers = [1, 2, 3, 4, 5];
var firstEven = firstMatch(numbers, function (num) { return num % 2 === 0; });
console.log(firstEven);
