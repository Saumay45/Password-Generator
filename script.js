// DOM element references
const passwordDisplay = document.getElementById('passwordDisplay');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const includeUppercase = document.getElementById('includeUppercase');
const includeLowercase = document.getElementById('includeLowercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');
const generateButton = document.getElementById('generateButton');
const copyButton = document.getElementById('copyButton');
const messageBox = document.getElementById('messageBox');

// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

/**
 * Updates the displayed password length value when the slider is moved.
 */
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
});

/**
 * Generates a password based on the selected criteria.
 */
function generatePassword() {
    const length = parseInt(lengthSlider.value);
    let charset = '';
    let password = [];

    // Build the character set and ensure at least one of each selected type is included
    if (includeUppercase.checked) {
        charset += uppercaseChars;
        password.push(uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)]);
    }
    if (includeLowercase.checked) {
        charset += lowercaseChars;
        password.push(lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)]);
    }
    if (includeNumbers.checked) {
        charset += numberChars;
        password.push(numberChars[Math.floor(Math.random() * numberChars.length)]);
    }
    if (includeSymbols.checked) {
        charset += symbolChars;
        password.push(symbolChars[Math.floor(Math.random() * symbolChars.length)]);
    }
    
    // Handle case where no checkboxes are ticked
    if (charset === '') {
        passwordDisplay.textContent = 'Select options';
        passwordDisplay.classList.add('text-red-400');
        return;
    }
    passwordDisplay.classList.remove('text-red-400');


    // Fill the rest of the password length with random characters from the full charset
    const remainingLength = length - password.length;
    for (let i = 0; i < remainingLength; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password.push(charset[randomIndex]);
    }

    // Shuffle the password array to ensure random character placement
    const shuffledPassword = password.sort(() => Math.random() - 0.5);
    
    passwordDisplay.textContent = shuffledPassword.join('');
}

/**
 * Copies the generated password to the clipboard.
 */
copyButton.addEventListener('click', () => {
    const password = passwordDisplay.textContent;
    if (password && password !== 'Select options') {
        // A fallback for navigator.clipboard which may not work in all contexts (e.g., secure iframes)
        const textArea = document.createElement('textarea');
        textArea.value = password;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            // Show confirmation message
            messageBox.classList.remove('hidden');
            setTimeout(() => {
                messageBox.classList.add('hidden');
            }, 2000);
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
        }
        document.body.removeChild(textArea);
    }
});

// Add event listener to the generate button
generateButton.addEventListener('click', generatePassword);

// Generate a password on initial page load
window.onload = generatePassword;
