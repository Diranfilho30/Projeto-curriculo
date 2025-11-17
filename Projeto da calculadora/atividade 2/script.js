let display = document.getElementById('display');
let currentInput = '';
let ledIndex = 0;
// Vamos criar LEDs via JavaScript (já que só podemos alterar o JS)
const leds = [];

// Injeta estilos para os LEDs (equivalente ao CSS removido)
function injectLedStyles() {
    const css = `
    .leds { display:flex; gap:8px; justify-content:center; margin-top:12px; }
    .led { width:16px; height:16px; border-radius:50%; background:#333; box-shadow: inset 0 2px 5px rgba(0,0,0,0.5); transition: all 0.18s ease; }
    .led.active { background: #ff0000; box-shadow: 0 0 8px rgba(255,0,0,0.8), inset 0 2px 5px rgba(0,0,0,0.5); }
    `;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
}

// Cria e insere os LEDs no header
function createLeds(count = 5) {
    const header = document.querySelector('header.header') || document.querySelector('header') || document.body;
    const container = document.createElement('div');
    container.className = 'leds';
    for (let i = 0; i < count; i++) {
        const d = document.createElement('div');
        d.className = 'led';
        d.id = `led${i}`;
        container.appendChild(d);
        leds.push(d);
    }
    // Inserir container logo após o título, se existir
    const h1 = header.querySelector('h1');
    if (h1 && h1.parentNode === header) {
        header.insertBefore(container, h1.nextSibling);
    } else {
        header.appendChild(container);
    }
}

// Inicialização dos LEDs (styles + DOM)
injectLedStyles();
createLeds(5);

// Mapear teclas para LEDs
const keyboardMap = {
    '0': 0, '1': 1, '2': 2, '3': 3, '4': 4,
    '5': 0, '6': 1, '7': 2, '8': 3, '9': 4,
    '+': 0, '-': 1, '*': 2, '/': 3, '.': 4,
    'Enter': 3, '=': 3,
    'Backspace': 1, 'c': 0, 'C': 0
};

function pressed(value) {
    currentInput += value;
    updateDisplay();
    acenderLED(value);
}

function clearAll() {
    currentInput = '';
    updateDisplay();
    acenderLED('C');
}

function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
    acenderLED('Backspace');
}

function calculate() {
    try {
        if (currentInput.trim() === '') {
            return;
        }
        // Utilizando eval() para calcular a expressão
        let result = eval(currentInput);
        currentInput = result.toString();
        updateDisplay();
        acenderLED('=');
    } catch (error) {
        currentInput = 'Erro';
        updateDisplay();
        setTimeout(() => {
            currentInput = '';
            updateDisplay();
        }, 1000);
    }
}

function updateDisplay() {
    display.textContent = currentInput || '0';
}

// Função para acender LED baseado na tecla
function acenderLED(tecla) {
    const ledNum = keyboardMap[tecla];
    if (ledNum !== undefined) {
        piscaLED(ledNum);
    }
}

// Função para piscar um LED
function piscaLED(index) {
    const el = leds[index];
    if (el) {
        el.classList.add('active');
        setTimeout(() => el.classList.remove('active'), 180);
    }
}

// Capturar eventos do teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        pressed(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        pressed(key);
    } else if (key === '.') {
        pressed('.');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key.toLowerCase() === 'c') {
        event.preventDefault();
        clearAll();
    }
});

// Inicializa o display com 0
updateDisplay();
