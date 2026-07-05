const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay(value) {
    display.value = value;
}

function isValidExpression(input) {
    return /^[\d.+\-*/() ]+$/.test(input);
}

function evaluateExpression(input) {
    if (!isValidExpression(input)) {
        return 'Error';
    }

    try {
        const result = Function(`'use strict'; return (${input})`)();
        return Number.isFinite(result) ? String(result) : 'Error';
    } catch (error) {
        return 'Error';
    }
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === 'clear') {
            expression = '';
            updateDisplay('0');
            return;
        }

        if (action === 'backspace') {
            expression = expression.slice(0, -1);
            updateDisplay(expression || '0');
            return;
        }

        if (action === 'equals') {
            const result = evaluateExpression(expression);
            expression = result;
            updateDisplay(result);
            return;
        }

        if (value !== undefined) {
            if (display.value === '0' && value !== '.') {
                expression = value;
            } else if (display.value === 'Error') {
                expression = value;
            } else {
                expression += value;
            }

            updateDisplay(expression);
        }
    });
});
