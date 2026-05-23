/**
 * ==========================================================================
 * QUANTUMCALC CALCULATOR ENGINE & INTERACTIVE CONTROLS
 * ==========================================================================
 */

// --- STATE MANAGEMENT ---
const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
    historyExpression: '',
    soundEnabled: true,
};

// Audio synthesis variables
let audioCtx = null;

// --- DOM ELEMENTS ---
const displayCurrent = document.getElementById('calc-current');
const displayHistory = document.getElementById('calc-history');
const themeMenuBtn = document.getElementById('theme-menu-btn');
const themeDropdown = document.getElementById('theme-dropdown');
const currentThemeName = document.getElementById('current-theme-name');
const soundToggleBtn = document.getElementById('sound-toggle-btn');
const soundOnIcon = document.getElementById('sound-on-icon');
const soundOffIcon = document.getElementById('sound-off-icon');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Load Saved Settings from LocalStorage
    initTheme();
    initSound();
    
    // Register all Event Listeners
    initCalculatorEvents();
    initUIEvents();
    initKeyboardEvents();
});

// --- AUDIO SYNTHESIZER (Web Audio API) ---
function playClickSound() {
    if (!calculator.soundEnabled) return;
    
    try {
        // Lazy initialize AudioContext
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // If suspended by browser autoplay policy, resume it
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        // Premium organic/mechanical click synthesis
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        // Dual-pitch click: short high frequency sine decaying fast
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime); // Pitch
        osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.05); // Rapid sweep down
        
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime); // Volume
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05); // Quick decay
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } catch (error) {
        console.warn('Audio synthesis failed:', error);
    }
}

// --- CALCULATOR ENGINE LOGIC ---

function updateDisplay() {
    // Prevent screen overflow by dynamically scaling font size for long numbers
    const len = calculator.displayValue.length;
    if (len > 14) {
        displayCurrent.style.fontSize = '1.35rem';
    } else if (len > 9) {
        displayCurrent.style.fontSize = '1.75rem';
    } else {
        displayCurrent.style.fontSize = '2.25rem';
    }

    displayCurrent.textContent = calculator.displayValue;
    displayHistory.textContent = calculator.historyExpression;
}

function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        // Prevent typing multiple zeros or exceeding display limits
        if (displayValue === '0') {
            calculator.displayValue = digit;
        } else if (displayValue.length < 16) {
            calculator.displayValue += digit;
        }
    }
}

function inputDecimal(dot) {
    if (calculator.waitingForSecondOperand) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        return;
    }

    // Append decimal if not already present
    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        // Update history display with the new operator
        calculator.historyExpression = `${firstOperand} ${getOperatorSymbol(nextOperator)}`;
        return;
    }

    if (firstOperand === null && !isNaN(inputValue)) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation[operator](firstOperand, inputValue);
        
        if (result === 'Error') {
            handleReset();
            calculator.displayValue = 'Error';
            calculator.historyExpression = 'Division by zero';
            return;
        }

        calculator.displayValue = String(formatResult(result));
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
    calculator.historyExpression = `${formatResult(calculator.firstOperand)} ${getOperatorSymbol(nextOperator)}`;
}

// Map logical operator codes to clean UI display symbols
function getOperatorSymbol(op) {
    switch (op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '÷';
        default: return op;
    }
}

const performCalculation = {
    '/': (firstOperand, secondOperand) => secondOperand === 0 ? 'Error' : firstOperand / secondOperand,
    '*': (firstOperand, secondOperand) => firstOperand * secondOperand,
    '+': (firstOperand, secondOperand) => firstOperand + secondOperand,
    '-': (firstOperand, secondOperand) => firstOperand - secondOperand
};

function handleEquals() {
    const { firstOperand, displayValue, operator } = calculator;
    
    // Lock if typing equals without a calculation set up
    if (operator === null || firstOperand === null) {
        return;
    }

    const secondOperand = parseFloat(displayValue);
    const result = performCalculation[operator](firstOperand, secondOperand);

    if (result === 'Error') {
        handleReset();
        calculator.displayValue = 'Error';
        calculator.historyExpression = 'Cannot divide by 0';
        return;
    }

    calculator.historyExpression = `${formatResult(firstOperand)} ${getOperatorSymbol(operator)} ${formatResult(secondOperand)} =`;
    calculator.displayValue = String(formatResult(result));
    calculator.firstOperand = null;
    calculator.operator = null;
    calculator.waitingForSecondOperand = true;
}

function formatResult(value) {
    if (typeof value !== 'number') return value;
    
    // Correct JS Floating point inaccuracies (e.g. 0.1 + 0.2 = 0.3)
    let formattedValue = parseFloat(value.toFixed(10));
    
    // Convert to exponential notation if value is extremely large or tiny to prevent overflow
    if (Math.abs(formattedValue) > 999999999999 || (Math.abs(formattedValue) < 0.000000001 && formattedValue !== 0)) {
        return value.toExponential(6);
    }
    
    return formattedValue;
}

function handleBackspace() {
    if (calculator.waitingForSecondOperand) {
        // Clear history display
        calculator.historyExpression = '';
        return;
    }

    if (calculator.displayValue === 'Error' || calculator.displayValue === 'NaN') {
        calculator.displayValue = '0';
        return;
    }

    if (calculator.displayValue.length > 1) {
        calculator.displayValue = calculator.displayValue.slice(0, -1);
    } else {
        calculator.displayValue = '0';
    }
}

function handlePercent() {
    const currentValue = parseFloat(calculator.displayValue);
    if (isNaN(currentValue)) return;

    if (calculator.firstOperand !== null && calculator.operator) {
        // Percent of the first operand (e.g. 100 - 10% = 90)
        const percentValue = (calculator.firstOperand * currentValue) / 100;
        calculator.displayValue = String(formatResult(percentValue));
    } else {
        // Simple division by 100
        calculator.displayValue = String(formatResult(currentValue / 100));
    }
}

function handleToggleSign() {
    const currentValue = parseFloat(calculator.displayValue);
    if (isNaN(currentValue)) return;
    
    calculator.displayValue = String(currentValue * -1);
}

function handleReset() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
    calculator.historyExpression = '';
}

// --- CORE REGISTRY FOR EVENT HANDLERS ---

function initCalculatorEvents() {
    const buttons = document.querySelectorAll('.calculator-grid .btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            playClickSound();
            
            const { num, operator, action } = button.dataset;

            if (num !== undefined) {
                inputDigit(num);
            } else if (operator !== undefined) {
                handleOperator(operator);
            } else if (action !== undefined) {
                switch (action) {
                    case 'clear':
                        handleReset();
                        break;
                    case 'backspace':
                        handleBackspace();
                        break;
                    case 'percent':
                        handlePercent();
                        break;
                    case 'toggle-sign':
                        handleToggleSign();
                        break;
                    case 'equals':
                        handleEquals();
                        break;
                }
            }
            updateDisplay();
        });
    });
}

// --- PHYSICAL KEYBOARD INTERACTION ---

function initKeyboardEvents() {
    document.addEventListener('keydown', (e) => {
        let btnId = null;
        let preventDefault = true;

        // Map Keyboard Keys to Button HTML IDs
        if (e.key >= '0' && e.key <= '9') {
            btnId = `btn-${e.key}`;
        } else if (e.key === '.') {
            btnId = 'btn-decimal';
        } else if (e.key === '+') {
            btnId = 'btn-add';
        } else if (e.key === '-') {
            btnId = 'btn-subtract';
        } else if (e.key === '*') {
            btnId = 'btn-multiply';
        } else if (e.key === '/') {
            btnId = 'btn-divide';
        } else if (e.key === 'Enter' || e.key === '=') {
            btnId = 'btn-equals';
        } else if (e.key === 'Backspace') {
            btnId = 'btn-backspace';
        } else if (e.key === 'Escape') {
            btnId = 'btn-clear';
        } else if (e.key === '%') {
            btnId = 'btn-percent';
        } else {
            preventDefault = false; // Let browser process other keystrokes
        }

        if (btnId) {
            if (preventDefault) {
                e.preventDefault();
            }
            
            const btnEl = document.getElementById(btnId);
            if (btnEl) {
                // Synthesize the active press state visually
                btnEl.classList.add('keyboard-active');
                btnEl.click(); // Trigger mouse click event flow

                setTimeout(() => {
                    btnEl.classList.remove('keyboard-active');
                }, 100);
            }
        }
    });
}

// --- UI THEME & AUDIO MANAGEMENT ---

function initUIEvents() {
    // Theme Dropdown Toggle
    themeMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeDropdown.classList.toggle('hidden');
        const isExpanded = !themeDropdown.classList.contains('hidden');
        themeMenuBtn.setAttribute('aria-expanded', isExpanded);
    });

    // Close Dropdown when clicking outside
    document.addEventListener('click', () => {
        themeDropdown.classList.add('hidden');
        themeMenuBtn.setAttribute('aria-expanded', 'false');
    });

    // Theme Options Handlers
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const selectedTheme = option.dataset.theme;
            applyTheme(selectedTheme);
            
            // Highlight Selected Theme in List
            themeOptions.forEach(opt => {
                opt.classList.remove('active');
                opt.setAttribute('aria-selected', 'false');
            });
            option.classList.add('active');
            option.setAttribute('aria-selected', 'true');
            
            themeDropdown.classList.add('hidden');
            themeMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Audio Toggle Handler
    soundToggleBtn.addEventListener('click', () => {
        calculator.soundEnabled = !calculator.soundEnabled;
        localStorage.setItem('quantumcalc-sound', calculator.soundEnabled);
        updateSoundIcons();
        
        // Play click verification sound immediately if turned on
        if (calculator.soundEnabled) {
            playClickSound();
        }
    });
}

// --- THEME UTILITIES ---
function applyTheme(theme) {
    // Clear theme classes
    document.body.className = '';
    
    // Add current theme class
    const themeClass = `theme-${theme}`;
    document.body.classList.add(themeClass);
    
    // Set UI Dropdown indicator text
    let displayThemeName = 'Dark Glass';
    if (theme === 'cyberpunk') displayThemeName = 'Cyberpunk Neon';
    if (theme === 'sakura') displayThemeName = 'Sakura Breeze';
    currentThemeName.textContent = displayThemeName;
    
    // Persist Preference
    localStorage.setItem('quantumcalc-theme', theme);
}

function initTheme() {
    const savedTheme = localStorage.getItem('quantumcalc-theme') || 'dark-glass';
    applyTheme(savedTheme);
    
    // Set matching option active in list
    const activeOption = document.querySelector(`.theme-option[data-theme="${savedTheme}"]`);
    if (activeOption) {
        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.classList.remove('active');
            opt.setAttribute('aria-selected', 'false');
        });
        activeOption.classList.add('active');
        activeOption.setAttribute('aria-selected', 'true');
    }
}

// --- AUDIO UTILITIES ---
function updateSoundIcons() {
    if (calculator.soundEnabled) {
        soundOnIcon.classList.remove('hidden');
        soundOffIcon.classList.add('hidden');
    } else {
        soundOnIcon.classList.add('hidden');
        soundOffIcon.classList.remove('hidden');
    }
}

function initSound() {
    const savedSound = localStorage.getItem('quantumcalc-sound');
    if (savedSound !== null) {
        calculator.soundEnabled = savedSound === 'true';
    } else {
        calculator.soundEnabled = true;
    }
    updateSoundIcons();
}
