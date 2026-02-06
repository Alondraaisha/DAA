// Visualization configuration
const DELAY_TIME = 20; // 300ms - optimized for human perception
let currentDelay = 0;

/**
 * Updates a bar's height and color with animation
 * @param {HTMLElement} bar - The bar element to update
 * @param {number} height - New height in pixels
 * @param {string} color - New background color
 */
function updateBar(bar, height, color) {
    window.setTimeout(() => {
        bar.style.height = height + "px";
        bar.style.backgroundColor = color;
    }, currentDelay);
    currentDelay += DELAY_TIME;
}

/**
 * Updates multiple bars at once (for efficiency)
 * @param {Array} updates - Array of {bar, height, color} objects
 */
function updateBars(updates) {
    window.setTimeout(() => {
        updates.forEach(({bar, height, color}) => {
            bar.style.height = height + "px";
            bar.style.backgroundColor = color;
        });
    }, currentDelay);
    currentDelay += DELAY_TIME;
}

/**
 * Resets all bars to default color
 * @param {Array} bars - Array of bar elements
 */
function resetColors(bars) {
    bars.forEach(bar => {
        bar.style.backgroundColor = "#3b82f6";
    });
}

/**
 * Marks a bar as sorted (green)
 * @param {HTMLElement} bar - The bar to mark as sorted
 * @param {number} height - Height of the bar
 */
function markSorted(bar, height) {
    window.setTimeout(() => {
        bar.style.height = height + "px";
        bar.style.backgroundColor = "#10b981";
    }, currentDelay);
    currentDelay += DELAY_TIME;
}

/**
 * Enables all control buttons after sorting completes
 */
function enableButtons() {
    console.log("enableButtons called, currentDelay:", currentDelay);
    window.setTimeout(() => {
        console.log("Enabling buttons now...");
        document.querySelectorAll(".btn-algo").forEach(btn => {
            btn.disabled = false;
            btn.classList.remove("btn-selected");
        });
        // Enable reset button after sorting is complete
        const resetButton = document.getElementById("resetBtn");
        console.log("Reset button found:", resetButton);
        if (resetButton) {
            resetButton.disabled = false;
            console.log("Reset button enabled!");
        }
    }, currentDelay);
}

/**
 * Updates the complexity information display
 * @param {Object} complexity - Object containing time complexity
 */
function updateComplexity(complexity) {
    document.getElementById("timeBest").textContent = complexity.timeBest;
    document.getElementById("timeAverage").textContent = complexity.timeAverage;
    document.getElementById("timeWorst").textContent = complexity.timeWorst;
}

/**
 * Color constants for visualization
 */
const COLORS = {
    DEFAULT: "#3b82f6",      // Blue - unsorted
    COMPARING: "#fbbf24",    // Yellow - comparing
    SWAPPING: "#ef4444",     // Red - swapping
    SORTED: "#10b981",       // Green - sorted
    PIVOT: "#8b5cf6"         // Purple - pivot (for quick sort)
};