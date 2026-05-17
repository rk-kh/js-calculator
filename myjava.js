
    let display = document.getElementById('display');
    let currentInput = '';

    function appendNumber(num) {
        currentInput += num;
        display.innerText = currentInput;
    }

    function appendOperator(op) {
        if(currentInput === '') return;
        currentInput += ' ' + op + ' ';
        display.innerText = currentInput;
    }

    function clearDisplay() {
        currentInput = '';
        display.innerText = '0';
    }

    function calculateResult() {
        try {
            let result = eval(currentInput);
            display.innerText = result;
            currentInput = result.toString();
        } catch (e) {
            display.innerText = 'Error';
            currentInput = '';
        }
    }
