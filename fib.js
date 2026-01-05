function fibs (n) {
    // iterative fibonacci
    if (!Number.isInteger(n) || n <= 0) {
        return undefined;
    }
    const arr = Array(n).fill(0);
    if (n > 1) {
        arr[1] = 1;
    }
    for (let i = 2; i < n; i++) {
        arr[i] = arr[i-1] + arr[i-2];
    }
    return arr;
}

function fibonacci(n) {
    // recursive fibonacci
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const arr = fibonacci(n - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return arr;
}

console.log(fibonacci(7));
