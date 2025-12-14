// Get DOM elements
const colorBtn = document.getElementById('colorBtn');
const colorCode = document.getElementById('colorCode');
const body = document.body;

// Function to generate random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to change background color
function changeBackgroundColor() {
    const newColor = getRandomColor();
    body.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
}

// Event listener for button click
colorBtn.addEventListener('click', changeBackgroundColor);