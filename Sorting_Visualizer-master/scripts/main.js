// Configuration
const ARRAY_SIZE = 18;
const MIN_HEIGHT = 50;
const MAX_HEIGHT = 380;



// Fixed steady array - same every time
const FIXED_ARRAY = [280, 150, 320, 90, 240, 180, 360, 120, 200, 340, 80, 260, 140, 300, 100, 220, 160, 380];

// Global variables
let bars = [];
let barHeights = [];
let isSorting = false;

// DOM elements
const container = document.getElementById("arrayContainer");
const algoButtons = document.querySelectorAll(".btn-algo");
const resetBtn = document.getElementById("resetBtn");

/**
 * Generates the fixed array and creates visual bars
 */
function generateArray() {
    console.log("generateArray called, isSorting:", isSorting);
    if (isSorting) return;
    
    // Clear existing content
    container.innerHTML = "";
    bars = [];
    barHeights = [];
    
    // Use the fixed array
    for (let i = 0; i < ARRAY_SIZE; i++) {
        const height = FIXED_ARRAY[i];
        barHeights.push(height);
        
        // Create bar element
        const bar = document.createElement("div");
        bar.classList.add("array-bar");
        bar.style.height = height + "px";
        bar.style.backgroundColor = COLORS.DEFAULT;
        
        bars.push(bar);
        container.appendChild(bar);
    }
    
    // Reset complexity display
    updateComplexity({
        timeBest: "-",
        timeAverage: "-",
        timeWorst: "-"
    });
    
    // Disable reset button since array is fresh
    const resetButton = document.getElementById("resetBtn");
    if (resetButton) {
        resetButton.disabled = true;
        console.log("Reset button disabled after generating fresh array");
    }
}

/**
 * Disables all control buttons during sorting
 */
function disableButtons() {
    isSorting = true;
    algoButtons.forEach(btn => {
        btn.disabled = true;
    });
}

/**
 * Enables all control buttons after sorting
 */
function enableAllButtons() {
    isSorting = false;
    algoButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove("btn-selected");
    });
}

// Event Listeners
algoButtons.forEach(btn => {
    btn.addEventListener("click", function() {
        if (isSorting) return;
        
        // Reset the array to original state before starting
        generateArray();
        
        // Disable buttons and mark selected
        disableButtons();
        this.classList.add("btn-selected");
        
        // Reset delay counter
        currentDelay = 0;
        
        // Get algorithm type
        const algo = this.getAttribute("data-algo");
        
        // Execute the appropriate sorting algorithm
        switch(algo) {
            case "bubble":
                bubbleSort();
                break;
            case "selection":
                selectionSort();
                break;
            case "insertion":
                insertionSort();
                break;
            case "merge":
                mergeSort();
                break;
            case "quick":
                quickSort();
                break;
            case "heap":
                heapSort();
                break;
        }
        
        // Re-enable buttons after sorting completes
        enableButtons();
    });
});


// Initialize array on page load
window.addEventListener("load", function() {
    generateArray();
});
resetBtn.addEventListener("click", function () {
    if (isSorting) return;

    // Reset delay & state
    currentDelay = 0;
    isSorting = false;

    // Generate fresh shuffled array
    generateArray();

    // Disable reset again until next sort
    resetBtn.disabled = true;
});
