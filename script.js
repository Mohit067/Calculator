const calculator = (function() {
    let currentInput = '0';
    let previousInput = null;
    let operation = null;
    let waitingForSecondOperand = false;

    const outputDisplay = document.getElementById('display-output');
    const historyDisplay = document.getElementById('display-history');

    function updateDisplay() {
        outputDisplay.innerText = currentInput;
        historyDisplay.innerText = (previousInput !== null && operation !== null) ? `${previousInput} ${operation}` : '';
    }

    function appendNumber(number) {
        if (waitingForSecondOperand) {
            currentInput = number;
            waitingForSecondOperand = false;
        } else {
            currentInput = (currentInput === '0' && number !== '.') ? number : currentInput + number;
        }
        updateDisplay();
    }

    function appendDecimal() {
        if (waitingForSecondOperand) {
            currentInput = '0.';
            waitingForSecondOperand = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
    }

    function chooseOperation(nextOperation) {
        const inputValue = parseFloat(currentInput);

        if (previousInput === null) {
            previousInput = currentInput;
        } else if (operation) {
            calculate();
            previousInput = currentInput;
        } else {
            previousInput = currentInput;
        }

        operation = nextOperation;
        waitingForSecondOperand = true;
        updateDisplay();
    }

    function calculate() {
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current) || operation === null) return;

        let result = 0;
        const op = operation === '×' ? '*' : operation === '÷' ? '/' : operation === '−' ? '-' : operation;

        try {
            switch (op) {
                case '+': result = prev + current; break;
                case '-': result = prev - current; break;
                case '*': result = prev * current; break;
                case '/':
                    if (current === 0) {
                        currentInput = 'Error';
                        previousInput = null;
                        operation = null;
                        waitingForSecondOperand = false;
                        updateDisplay();
                        return;
                    }
                    result = prev / current;
                    break;
                default: return;
            }

            currentInput = parseFloat(result.toFixed(6)).toString();
            previousInput = null;
            operation = null;
            waitingForSecondOperand = true;
            updateDisplay();

        } catch (e) {
            currentInput = 'Error';
            console.error('Calculation error:', e);
        }
    }

    function clearAll() {
        currentInput = '0';
        previousInput = null;
        operation = null;
        waitingForSecondOperand = false;
        updateDisplay();
    }

    function deleteLast() {
        if (currentInput === 'Error') {
            clearAll();
            return;
        }
        currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
        updateDisplay();
    }

    function handleKeyboard(event) {
        const key = event.key;
        const keyMap = { 'Enter': '=', '=': '=', 'Escape': 'AC', 'Backspace': 'DEL', '/': '÷', '*': '×', '-': '−', '+': '+', '.': '.' };
        const action = keyMap[key] || key;

        if (/[0-9]/.test(action)) appendNumber(action);
        else if (['+', '−', '×', '÷'].includes(action)) chooseOperation(action);
        else if (action === '=') calculate();
        else if (action === 'AC') clearAll();
        else if (action === 'DEL') deleteLast();
        else if (action === '.') appendDecimal();

        if (/[0-9./*+-=]|Enter|Backspace|Escape/.test(key)) event.preventDefault();
    }

    window.addEventListener('keydown', handleKeyboard);
    updateDisplay();

    return { appendNumber, appendDecimal, chooseOperation, calculate, clearAll, deleteLast, updateDisplay };
})();
