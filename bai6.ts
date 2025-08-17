function firstMatch<T>(arr: T[], predicate: (value: T) => boolean): T | undefined {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}
const numbers = [1, 2, 3, 4, 5];
const firstEven = firstMatch(numbers, (num) => num % 2 === 0);
console.log(firstEven); 