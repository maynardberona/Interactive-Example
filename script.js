

// ----TOGGLE MENU SECTION----
const menu = document.getElementById('menu');
const menuButton = document.getElementById('menuButton');

    // Toggle the menu visibility when the menu button is clicked
menuButton.addEventListener('click', function () {
    if (menu.style.display === 'none') {
        menu.style.display = 'flex';
    } else {
        menu.style.display = 'none';
    }
});


// ----ALERT BUTTON SECTION----
const alertButton = document.getElementById('alertButton');

    // Display an alert when the alert button is clicked
alertButton.addEventListener('click', function () {
    alert('Unsaved changes may be lost. Please save your work before exiting.');
});


// ----INCREMENT & DECREMENT SECTION----
const counterDisplay = document.getElementById('counter');
const incrementButton = document.getElementById('incrementButton');
const decrementButton = document.getElementById('decrementButton');

    // Initial the counter
let count = 0;

function blinkCounter() {
    counterDisplay.classList.remove('counter_blink');
    void counterDisplay.offsetWidth;
    counterDisplay.classList.add('counter_blink');
}

    // Increment the counter and update the display when the button is clicked
incrementButton.addEventListener('click', function () {
    count += 1; // Increment the counter by 1
    counterDisplay.textContent = count;
    blinkCounter();
});

    // Decrement the counter and update the display when the button is clicked
decrementButton.addEventListener('click', function () {
    count -= 1; // Decrement the counter by 1
    counterDisplay.textContent = count; // Update the counter display
    blinkCounter();
});


// ----RESET BUTTON SECTION----
const resetButton = document.getElementById('resetButton');

    // Add an event listener to the Reset button to refresh the page
resetButton.addEventListener('click', function () {
    location.reload();
});


// ----FORM NAME INPUT----
const usernameInput = document.getElementById('username');
const greetButton = document.getElementById('greetButton');
const greetingMessage = document.getElementById('greetingMessage');

    // Get reference to the form elements

    // Function to check if the input contains only letters
function isValidName(name) {
    const namePattern = /^[a-zA-Z/s]+$/; // Regular expression to allow only letters and symbols
    return namePattern.test(name);
}

    // Add an event listener to the button
greetButton.addEventListener('click', function () {
    // Get the value of the input
const username = usernameInput.value.trim();

    // Check if the input is not empty and is invalid
if (username === '') {
    greetingMessage.textContent = 'Please enter your name.';
} else if (!isValidName(username)) {
    greetingMessage.textContent = 'Invalid input. Please use only letters.';
} else {
    // Set the greeting message
    greetingMessage.textContent = `Hello, ${username}!` ;
}
});


// ----ADD PARAGRAPH BUTTON SECTION----
const addParagraphButton = document.getElementById('addParagraphButton');
const paragraphContainer = document.getElementById('paragraphContainer');

addParagraphButton.addEventListener('click', function () {
    // Create a new paragraph element
    const newParagraph = document.createElement('button');
    // Creat a class to identify the genetared button
    newParagraph.classList.add('default_button');
    // Set its text content
    newParagraph.textContent = 'Congratulations on learning Practical JavaScript!';
    // Append the paragraph to the container
    paragraphContainer.appendChild(newParagraph);
});

// RESET SCROLL POSITION ON PAGE LOAD
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

windows.addEventListener('load', function () {
    windows.scrollTo(0, 0);
});