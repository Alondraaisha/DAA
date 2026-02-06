/**
 * Quick Sort Algorithm
 * Time Complexity: O(n²) worst, O(n log n) average and best
 * Space Complexity: O(log n)
 */
function quickSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n log n)",
        timeAverage: "Θ(n log n)",
        timeWorst: "O(n²)"
    });
    
    quickSortHelper(0, ARRAY_SIZE - 1);
    
    // Mark all as sorted at the end
    for (let i = 0; i < ARRAY_SIZE; i++) {
        markSorted(bars[i], barHeights[i]);
    }
}

/**
 * Recursive helper function for quick sort
 */
function quickSortHelper(low, high) {
    if (low < high) {
        const pivotIndex = partition(low, high);
        
        quickSortHelper(low, pivotIndex - 1);
        quickSortHelper(pivotIndex + 1, high);
    }
}

/**
 * Partitions the array around a pivot
 */
function partition(low, high) {
    const pivot = barHeights[high];
    
    // Highlight pivot
    updateBar(bars[high], barHeights[high], COLORS.PIVOT);
    
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        // Highlight current element being compared
        updateBar(bars[j], barHeights[j], COLORS.COMPARING);
        
        if (barHeights[j] < pivot) {
            i++;
            
            // Swap elements
            [barHeights[i], barHeights[j]] = [barHeights[j], barHeights[i]];
            
            // Show swapping
            updateBar(bars[i], barHeights[i], COLORS.SWAPPING);
            updateBar(bars[j], barHeights[j], COLORS.SWAPPING);
        }
        
        // Return to default color
        updateBar(bars[j], barHeights[j], COLORS.DEFAULT);
    }
    
    // Place pivot in correct position
    i++;
    [barHeights[i], barHeights[high]] = [barHeights[high], barHeights[i]];
    
    updateBar(bars[i], barHeights[i], COLORS.SWAPPING);
    updateBar(bars[high], barHeights[high], COLORS.DEFAULT);
    
    // Return pivot to default
    updateBar(bars[i], barHeights[i], COLORS.DEFAULT);
    
    return i;
}