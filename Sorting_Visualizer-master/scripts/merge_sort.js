/**
 * Merge Sort Algorithm
 * Time Complexity: O(n log n) for all cases
 * Space Complexity: O(n)
 */
function mergeSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n log n)",
        timeAverage: "Θ(n log n)",
        timeWorst: "O(n log n)"
    });
    
    mergeSortHelper(0, ARRAY_SIZE - 1);
    
    // Mark all as sorted at the end
    for (let i = 0; i < ARRAY_SIZE; i++) {
        markSorted(bars[i], barHeights[i]);
    }
}

/**
 * Recursive helper function for merge sort
 */
function mergeSortHelper(left, right) {
    if (left >= right) {
        return;
    }
    
    const mid = Math.floor((left + right) / 2);
    
    mergeSortHelper(left, mid);
    mergeSortHelper(mid + 1, right);
    merge(left, mid, right);
}

/**
 * Merges two sorted subarrays
 */
function merge(left, mid, right) {
    const leftArr = [];
    const rightArr = [];
    
    // Copy data to temporary arrays
    for (let i = left; i <= mid; i++) {
        leftArr.push(barHeights[i]);
        updateBar(bars[i], barHeights[i], COLORS.COMPARING);
    }
    
    for (let i = mid + 1; i <= right; i++) {
        rightArr.push(barHeights[i]);
        updateBar(bars[i], barHeights[i], COLORS.COMPARING);
    }
    
    // Merge the temporary arrays back
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
        if (leftArr[i] <= rightArr[j]) {
            barHeights[k] = leftArr[i];
            updateBar(bars[k], barHeights[k], COLORS.SWAPPING);
            i++;
        } else {
            barHeights[k] = rightArr[j];
            updateBar(bars[k], barHeights[k], COLORS.SWAPPING);
            j++;
        }
        k++;
    }
    
    // Copy remaining elements of leftArr
    while (i < leftArr.length) {
        barHeights[k] = leftArr[i];
        updateBar(bars[k], barHeights[k], COLORS.SWAPPING);
        i++;
        k++;
    }
    
    // Copy remaining elements of rightArr
    while (j < rightArr.length) {
        barHeights[k] = rightArr[j];
        updateBar(bars[k], barHeights[k], COLORS.SWAPPING);
        j++;
        k++;
    }
    
    // Return merged section to default color
    for (let i = left; i <= right; i++) {
        updateBar(bars[i], barHeights[i], COLORS.DEFAULT);
    }
}