/**
 * Heap Sort Algorithm
 * Time Complexity: O(n log n) for all cases
 * Space Complexity: O(1)
 */
function heapSort() {
    // Update complexity information
    updateComplexity({
        timeBest: "Ω(n log n)",
        timeAverage: "Θ(n log n)",
        timeWorst: "O(n log n)"
    });
    
    const n = ARRAY_SIZE;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(n, i);
    }
    
    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
        // Move current root to end
        [barHeights[0], barHeights[i]] = [barHeights[i], barHeights[0]];
        
        // Show swapping
        updateBar(bars[0], barHeights[0], COLORS.SWAPPING);
        updateBar(bars[i], barHeights[i], COLORS.SWAPPING);
        
        // Mark sorted element
        markSorted(bars[i], barHeights[i]);
        
        // Heapify the reduced heap
        heapify(i, 0);
    }
    
    // Mark the root as sorted
    markSorted(bars[0], barHeights[0]);
}

/**
 * Heapifies a subtree rooted at index i
 * @param {number} n - Size of heap
 * @param {number} i - Root index of subtree
 */
function heapify(n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    // Highlight current node
    updateBar(bars[i], barHeights[i], COLORS.COMPARING);
    
    // Check if left child exists and is greater than root
    if (left < n) {
        updateBar(bars[left], barHeights[left], COLORS.COMPARING);
        
        if (barHeights[left] > barHeights[largest]) {
            largest = left;
        }
    }
    
    // Check if right child exists and is greater than largest so far
    if (right < n) {
        updateBar(bars[right], barHeights[right], COLORS.COMPARING);
        
        if (barHeights[right] > barHeights[largest]) {
            largest = right;
        }
    }
    
    // If largest is not root
    if (largest !== i) {
        [barHeights[i], barHeights[largest]] = [barHeights[largest], barHeights[i]];
        
        // Show swapping
        updateBar(bars[i], barHeights[i], COLORS.SWAPPING);
        updateBar(bars[largest], barHeights[largest], COLORS.SWAPPING);
        
        // Return to default
        updateBar(bars[i], barHeights[i], COLORS.DEFAULT);
        if (left < n) updateBar(bars[left], barHeights[left], COLORS.DEFAULT);
        if (right < n) updateBar(bars[right], barHeights[right], COLORS.DEFAULT);
        
        // Recursively heapify the affected subtree
        heapify(n, largest);
    } else {
        // Return to default
        updateBar(bars[i], barHeights[i], COLORS.DEFAULT);
        if (left < n) updateBar(bars[left], barHeights[left], COLORS.DEFAULT);
        if (right < n) updateBar(bars[right], barHeights[right], COLORS.DEFAULT);
    }
}