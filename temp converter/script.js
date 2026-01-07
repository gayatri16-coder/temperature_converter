// Get DOM elements
const temperatureInput = document.getElementById('temperature');
const convertBtn = document.getElementById('convertBtn');
const resetBtn = document.getElementById('resetBtn');
const errorMessage = document.getElementById('error');
const resultsSection = document.getElementById('results');
const celsiusResult = document.getElementById('celsiusResult');
const fahrenheitResult = document.getElementById('fahrenheitResult');
const kelvinResult = document.getElementById('kelvinResult');
const celsiusInfo = document.getElementById('celsiusInfo');
const fahrenheitInfo = document.getElementById('fahrenheitInfo');
const kelvinInfo = document.getElementById('kelvinInfo');
const copyAllBtn = document.getElementById('copyAllBtn');

// Get radio buttons
const radioButtons = document.querySelectorAll('input[name="unit"]');

// Get quick example chips
const chips = document.querySelectorAll('.chip');

// Store current converted values
let currentValues = {
    celsius: null,
    fahrenheit: null,
    kelvin: null
};

// Conversion functions
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function celsiusToKelvin(celsius) {
    return celsius + 273.15;
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

function fahrenheitToKelvin(fahrenheit) {
    return celsiusToKelvin(fahrenheitToCelsius(fahrenheit));
}

function kelvinToCelsius(kelvin) {
    return kelvin - 273.15;
}

function kelvinToFahrenheit(kelvin) {
    return celsiusToFahrenheit(kelvinToCelsius(kelvin));
}

// Validation function
function validateInput(value) {
    if (value === '' || value === null) {
        return { valid: false, message: 'Please enter a temperature value' };
    }
    
    if (isNaN(value)) {
        return { valid: false, message: 'Please enter a valid number' };
    }

    const selectedUnit = document.querySelector('input[name="unit"]:checked').value;
    
    // Check for absolute zero limits
    if (selectedUnit === 'celsius' && value < -273.15) {
        return { valid: false, message: 'Temperature cannot be below -273.15°C (absolute zero)' };
    }
    
    if (selectedUnit === 'fahrenheit' && value < -459.67) {
        return { valid: false, message: 'Temperature cannot be below -459.67°F (absolute zero)' };
    }
    
    if (selectedUnit === 'kelvin' && value < 0) {
        return { valid: false, message: 'Temperature cannot be below 0K (absolute zero)' };
    }

    return { valid: true, message: '' };
}

// Format number to 2 decimal places
function formatTemp(value) {
    return Math.round(value * 100) / 100;
}

// Get contextual info for temperatures
function getTemperatureInfo(celsius) {
    if (celsius === 0) return 'Water freezes';
    if (celsius === 100) return 'Water boils';
    if (celsius === -273.15) return 'Absolute zero';
    if (celsius < -200) return 'Extremely cold';
    if (celsius < 0) return 'Below freezing';
    if (celsius < 15) return 'Cold';
    if (celsius < 25) return 'Comfortable';
    if (celsius < 35) return 'Warm';
    if (celsius < 50) return 'Hot';
    return 'Extremely hot';
}

// Convert temperature
function convertTemperature() {
    const inputValue = parseFloat(temperatureInput.value);
    const selectedUnit = document.querySelector('input[name="unit"]:checked').value;
    
    // Validate input
    const validation = validateInput(inputValue);
    
    if (!validation.valid) {
        errorMessage.textContent = validation.message;
        errorMessage.style.display = 'block';
        resultsSection.classList.remove('show');
        return;
    }
    
    // Clear error message
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
    
    let celsius, fahrenheit, kelvin;
    
    // Convert based on selected unit
    switch(selectedUnit) {
        case 'celsius':
            celsius = inputValue;
            fahrenheit = celsiusToFahrenheit(inputValue);
            kelvin = celsiusToKelvin(inputValue);
            break;
            
        case 'fahrenheit':
            fahrenheit = inputValue;
            celsius = fahrenheitToCelsius(inputValue);
            kelvin = fahrenheitToKelvin(inputValue);
            break;
            
        case 'kelvin':
            kelvin = inputValue;
            celsius = kelvinToCelsius(inputValue);
            fahrenheit = kelvinToFahrenheit(inputValue);
            break;
    }
    
    // Display results
    celsiusResult.textContent = formatTemp(celsius) + '°C';
    fahrenheitResult.textContent = formatTemp(fahrenheit) + '°F';
    kelvinResult.textContent = formatTemp(kelvin) + 'K';
    
    // Store current values
    currentValues = {
        celsius: formatTemp(celsius),
        fahrenheit: formatTemp(fahrenheit),
        kelvin: formatTemp(kelvin)
    };
    
    // Add contextual info
    const info = getTemperatureInfo(celsius);
    celsiusInfo.textContent = info;
    fahrenheitInfo.textContent = info;
    kelvinInfo.textContent = info;
    
    // Show results section with animation
    resultsSection.classList.add('show');
    
    // Add animation to result cards
    const resultCards = document.querySelectorAll('.result-card');
    resultCards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = '';
        }, 10);
    });
}

// Reset function
function resetConverter() {
    temperatureInput.value = '';
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
    resultsSection.classList.remove('show');
    
    // Reset to Celsius
    document.getElementById('celsius').checked = true;
    
    // Reset result displays
    celsiusResult.textContent = '--';
    fahrenheitResult.textContent = '--';
    kelvinResult.textContent = '--';
    celsiusInfo.textContent = '';
    fahrenheitInfo.textContent = '';
    kelvinInfo.textContent = '';
    
    // Reset stored values
    currentValues = { celsius: null, fahrenheit: null, kelvin: null };
    
    // Focus on input
    temperatureInput.focus();
}

// Copy individual result
function copyResult(unit) {
    const value = currentValues[unit];
    if (value !== null) {
        const suffix = unit === 'kelvin' ? 'K' : unit === 'celsius' ? '°C' : '°F';
        navigator.clipboard.writeText(value + suffix).then(() => {
            showCopyFeedback();
        });
    }
}

// Copy all results
function copyAllResults() {
    if (currentValues.celsius !== null) {
        const text = `Celsius: ${currentValues.celsius}°C\nFahrenheit: ${currentValues.fahrenheit}°F\nKelvin: ${currentValues.kelvin}K`;
        navigator.clipboard.writeText(text).then(() => {
            showCopyFeedback();
        });
    }
}

// Show copy feedback
function showCopyFeedback() {
    const originalText = copyAllBtn.innerHTML;
    copyAllBtn.innerHTML = '<span>✓ Copied!</span>';
    copyAllBtn.style.background = 'var(--success-color)';
    copyAllBtn.style.color = 'white';
    copyAllBtn.style.borderColor = 'var(--success-color)';
    
    setTimeout(() => {
        copyAllBtn.innerHTML = originalText;
        copyAllBtn.style.background = '';
        copyAllBtn.style.color = '';
        copyAllBtn.style.borderColor = '';
    }, 2000);
}

// Handle quick example chips
function handleChipClick(e) {
    const value = e.target.dataset.value;
    const unit = e.target.dataset.unit;
    
    temperatureInput.value = value;
    document.getElementById(unit).checked = true;
    convertTemperature();
}

// Event listeners
convertBtn.addEventListener('click', convertTemperature);
resetBtn.addEventListener('click', resetConverter);
copyAllBtn.addEventListener('click', copyAllResults);

// Copy buttons for individual results
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const unit = e.target.dataset.value;
        copyResult(unit);
    });
});

// Quick example chips
chips.forEach(chip => {
    chip.addEventListener('click', handleChipClick);
});

// Allow Enter key to convert
temperatureInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertTemperature();
    }
});

// Allow Escape key to reset
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        resetConverter();
    }
});

// Clear error message when user starts typing
temperatureInput.addEventListener('input', () => {
    if (errorMessage.textContent) {
        errorMessage.textContent = '';
        errorMessage.style.display = 'none';
    }
});

// Auto-convert on unit change if there's a value
radioButtons.forEach(radio => {
    radio.addEventListener('change', () => {
        if (temperatureInput.value !== '' && !isNaN(temperatureInput.value)) {
            convertTemperature();
        }
    });
});

// Set focus on temperature input on load
window.addEventListener('load', () => {
    temperatureInput.focus();
});

console.log('Temperature Converter loaded successfully!');
