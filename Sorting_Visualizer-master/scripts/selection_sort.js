/**
 * Selection Sort Algorithm
 * Time Complexity: O(n²) for all cases
 * Space Complexity: O(1)
 */
function selectionSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n²)",
        timeAverage: "Θ(n²)",
        timeWorst: "O(n²)"
    });
    
    const n = ARRAY_SIZE;
    
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        
        // Highlight current minimum
        updateBar(bars[minIndex], barHeights[minIndex], COLORS.SWAPPING);
        
        // Find the minimum element in remaining unsorted array
        for (let j = i + 1; j < n; j++) {
            // Highlight bar being compared
            updateBar(bars[j], barHeights[j], COLORS.COMPARING);
            
            if (barHeights[j] < barHeights[minIndex]) {
                // Reset previous minimum to default
                updateBar(bars[minIndex], barHeights[minIndex], COLORS.DEFAULT);
                
                // Update minimum index
                minIndex = j;
                
                // Highlight new minimum
                updateBar(bars[minIndex], barHeights[minIndex], COLORS.SWAPPING);
            } else {
                // Reset compared bar to default
                updateBar(bars[j], barHeights[j], COLORS.DEFAULT);
            }
        }
        
        // Swap if needed
        if (minIndex !== i) {
            [barHeights[i], barHeights[minIndex]] = [barHeights[minIndex], barHeights[i]];
            
            updateBar(bars[i], barHeights[i], COLORS.SWAPPING);
            updateBar(bars[minIndex], barHeights[minIndex], COLORS.SWAPPING);
        }
        
        // Mark current position as sorted
        markSorted(bars[i], barHeights[i]);
    }
    
    // Mark the last element as sorted
    markSorted(bars[n - 1], barHeights[n - 1]);
}