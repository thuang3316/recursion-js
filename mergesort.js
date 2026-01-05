function mergeSort(arr) {
    const n = arr.length;
    if (n <= 1) {
        return arr;
    }
    const mid = Math.floor(n / 2);
    const arrLeft = mergeSort(arr.slice(0, mid));
    const arrRight = mergeSort(arr.slice(mid));
    return merge(arrLeft, arrRight);
}

function merge(arr1, arr2) {
    const ans = [];
    const l1 = arr1.length;
    const l2 = arr2.length;

    let i = 0;
    let j = 0;

    while (i < l1 && j < l2) {
        if (arr1[i] > arr2[j]) {
            ans.push(arr2[j]);
            j ++;
        } else {
            ans.push(arr1[i]);
            i ++;
        }
    }
    i < l1 ? ans.push(...arr1.slice(i)) : ans.push(...arr2.slice(j));
    return ans;
}

// console.log(merge([1,2,5], [3,4,6,8]))
arr = [5,3,1,2,6,4];
console.log(mergeSort(arr));