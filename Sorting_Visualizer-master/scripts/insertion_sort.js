/**
 * Insertion Sort Algorithm
 * Time Complexity: O(n²) worst and average, O(n) best
 * Space Complexity: O(1)
 */
function insertionSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n)",
        timeAverage: "Θ(n²)",
        timeWorst: "O(n²)"
    });
    
    const n = ARRAY_SIZE;
    
    // First element is already "sorted"
    markSorted(bars[0], barHeights[0]);
    
    for (let i = 1; i < n; i++) {
        let key = barHeights[i];
        let j = i - 1;
        
        // Highlight the key element being inserted
        updateBar(bars[i], barHeights[i], COLORS.COMPARING);
        
        // Move elements greater than key one position ahead
        while (j >= 0 && barHeights[j] > key) {
            barHeights[j + 1] = barHeights[j];
            
            // Show the shifting
            updateBar(bars[j + 1], barHeights[j + 1], COLORS.SWAPPING);
            updateBar(bars[j], barHeights[j], COLORS.COMPARING);
            
            j--;
        }
        
        // Place key at its correct position
        barHeights[j + 1] = key;
        updateBar(bars[j + 1], barHeights[j + 1], COLORS.SWAPPING);
        
        // Mark all elements up to current position as sorted
        for (let k = 0; k <= i; k++) {
            markSorted(bars[k], barHeights[k]);
        }
    }
}