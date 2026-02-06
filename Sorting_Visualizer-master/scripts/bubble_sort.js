/**
 * Bubble Sort Algorithm
 * Time Complexity: O(n²) worst and average, O(n) best
 * Space Complexity: O(1)
 */
function bubbleSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n)",
        timeAverage: "Θ(n²)",
        timeWorst: "O(n²)"
    });
    
    const n = ARRAY_SIZE;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            // Highlight bars being compared
            updateBar(bars[j], barHeights[j], COLORS.COMPARING);
            updateBar(bars[j + 1], barHeights[j + 1], COLORS.COMPARING);
            
            // Check if swap is needed
            if (barHeights[j] > barHeights[j + 1]) {
                // Swap values
                [barHeights[j], barHeights[j + 1]] = [barHeights[j + 1], barHeights[j]];
                
                // Show swapping
                updateBar(bars[j], barHeights[j], COLORS.SWAPPING);
                updateBar(bars[j + 1], barHeights[j + 1], COLORS.SWAPPING);
            }
            
            // Return to default color
            updateBar(bars[j], barHeights[j], COLORS.DEFAULT);
            updateBar(bars[j + 1], barHeights[j + 1], COLORS.DEFAULT);
        }
        
        // Mark the sorted element
        markSorted(bars[n - i - 1], barHeights[n - i - 1]);
    }
    
    // Mark the first element as sorted
    markSorted(bars[0], barHeights[0]);
}