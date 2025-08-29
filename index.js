let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;
let resultElement;
let displayValue = '0';
let zeroButton;

function initializeCalculator() {
    resultElement = document.getElementById('result');
    zeroButton = document.querySelector('.zero');
    
    const buttons = document.querySelectorAll('.buttonCalck > div');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            handleButtonClick(e.target.textContent);
        });
    });

    document.addEventListener('keydown', handleKeyboardInput);
    updateDisplay();
}

function handleButtonClick(value) {
    if (value === 'C') {
        clear();
    } else if (isNumber(value)) {
        handleNumberInput(value);
    } else if (isOperator(value)) {
        handleOperatorInput(value);
    } else if (value === '=') {
        calculate();
    } else if (value === '.') {
        handleDecimal();
    }
    
    updateButtonState();
    updateDisplay();
}

function handleKeyboardInput(e) {
    const key = e.key;
    
    if (key === 'Escape' || key === 'c' || key === 'C') {
        clear();
    } else if (isNumber(key)) {
        handleNumberInput(key);
    } else if (isOperator(key)) {
        let operator = key;
        if (key === '*') operator = 'X';
        if (key === '/') operator = '/';
        handleOperatorInput(operator);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === '.') {
        handleDecimal();
    } else if (key === 'Backspace') {
        handleBackspace();
    }
    
    updateButtonState();
    updateDisplay();
    e.preventDefault();
}

function isNumber(value) {
    return !isNaN(value) && value !== ' ' && value !== '';
}

function isOperator(value) {
    return ['+', '-', 'X', '/'].includes(value);
}

function handleNumberInput(number) {
    if (shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput = currentInput === '0' ? number : currentInput + number;
    }
    updateDisplayExpression();
}

function handleOperatorInput(operator) {
    if (operation !== null && !shouldResetScreen) {
        calculate();
    }
    
    previousInput = currentInput;
    operation = operator;
    shouldResetScreen = true;
    updateDisplayExpression();
}

function handleDecimal() {
    if (shouldResetScreen) {
        currentInput = '0.';
        shouldResetScreen = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplayExpression();
}

function handleBackspace() {
    if (currentInput.length === 1 || currentInput === 'Ошибка') {
        currentInput = '0';
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplayExpression();
}

function calculate() {
    if (operation === null || shouldResetScreen) return;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case 'X':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                displayValue = 'Ошибка';
                resetCalculator();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    displayValue = previousInput + ' ' + operation + ' ' + currentInput + ' = ' + formatResult(result);
    currentInput = formatResult(result);
    operation = null;
    shouldResetScreen = true;
}

function formatResult(result) {
    const formatted = parseFloat(result.toFixed(12)).toString();
    
    if (formatted.length > 15) {
        return result.toExponential(8);
    }
    
    return formatted;
}

function clear() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetScreen = false;
    displayValue = '0';
}

function resetCalculator() {
    setTimeout(() => {
        clear();
        updateDisplay();
        updateButtonState();
    }, 1000);
}

function updateDisplayExpression() {
    if (operation !== null && !shouldResetScreen) {
        displayValue = previousInput + ' ' + operation + ' ' + currentInput;
    } else if (operation !== null && shouldResetScreen) {
        displayValue = previousInput + ' ' + operation + ' ';
    } else {
        displayValue = currentInput;
    }
}

function updateDisplay() {
    resultElement.textContent = displayValue;
    resultElement.style.fontSize = '90px';
    
    if (displayValue.includes('=') && resultElement.scrollWidth > resultElement.offsetWidth) {
        adjustFontSizeForLongResult();
    }
}

function adjustFontSizeForLongResult() {
    let fontSize = 90;
    const minFontSize = 40;
    
    while (resultElement.scrollWidth > resultElement.offsetWidth && fontSize > minFontSize) {
        fontSize -= 2;
        resultElement.style.fontSize = fontSize + 'px';
    }
    
    if (resultElement.scrollWidth > resultElement.offsetWidth) {
        truncateLongResult();
    }
}

function truncateLongResult() {
    const maxLength = resultElement.offsetWidth / 15;
    if (displayValue.length > maxLength) {
        const parts = displayValue.split(' = ');
        if (parts.length === 2) {
            const expression = parts[0];
            let result = parts[1];
            
            if (result.length > 10) {
                result = result.substring(0, 8) + '...';
            }
            
            resultElement.textContent = expression + ' = ' + result;
        }
    }
}

function updateButtonState() {
    if (currentInput !== '0' || operation !== null) {
        zeroButton.textContent = 'C';
        zeroButton.classList.add('clear-button');
    } else {
        zeroButton.textContent = '0';
        zeroButton.classList.remove('clear-button');
    }
}

document.addEventListener('DOMContentLoaded', initializeCalculator);