/**
 * PWA Калькулятор покерных фишек
 * Мгновенный расчет общего количества фишек и их стоимости в рублях
 */

// Ключи для localStorage
const STORAGE_KEY_CHIPS = 'poker-chip-calculator-chips';
const STORAGE_KEY_PRICE = 'poker-chip-calculator-price';

// Получение элементов DOM
const chipInputs = document.querySelectorAll('.chip-input');
const chipPriceInput = document.getElementById('chip-price');
const totalChipsElement = document.getElementById('total-chips');
const totalRublesElement = document.getElementById('total-rubles');
const resetButton = document.getElementById('reset-btn');
const chipButtons = document.querySelectorAll('.chip-btn');

/**
 * Расчет общего количества фишек
 * @returns {number} Общее количество фишек
 */
function calculateTotalChips() {
    let total = 0;
    
    chipInputs.forEach(input => {
        const quantity = parseInt(input.value) || 0;
        const chipValue = parseInt(input.getAttribute('data-value')) || 0;
        total += quantity * chipValue;
    });
    
    return total;
}

/**
 * Расчет стоимости в рублях
 * @param {number} totalChips - Общее количество фишек
 * @param {number} chipPriceKopecks - Стоимость одной фишки в копейках
 * @returns {number} Стоимость в рублях
 */
function calculateTotalRubles(totalChips, chipPriceKopecks) {
    return (totalChips * chipPriceKopecks) / 100;
}

/**
 * Форматирование числа с двумя знаками после запятой
 * @param {number} value - Число для форматирования
 * @returns {string} Отформатированная строка
 */
function formatRubles(value) {
    return value.toFixed(2);
}

/**
 * Обновление состояния кнопок (disabled для кнопки "-" когда значение 0)
 */
function updateButtonsState() {
    chipInputs.forEach(input => {
        const value = parseInt(input.value) || 0;
        const decreaseButton = document.querySelector(`.chip-btn-decrease[data-chip="${input.id}"]`);
        if (decreaseButton) {
            decreaseButton.disabled = value <= 0;
        }
    });
}

/**
 * Обновление результатов на странице
 */
function updateResults() {
    const totalChips = calculateTotalChips();
    const chipPriceKopecks = parseInt(chipPriceInput.value) || 20;
    const totalRubles = calculateTotalRubles(totalChips, chipPriceKopecks);
    
    // Обновление отображения
    totalChipsElement.textContent = `${totalChips} шт.`;
    totalRublesElement.textContent = `${formatRubles(totalRubles)} ₽`;
    
    // Обновление состояния кнопок
    updateButtonsState();
    
    // Сохранение в localStorage
    saveToLocalStorage();
}

/**
 * Обработчик изменения полей ввода фишек
 */
function handleChipInputChange() {
    updateResults();
}

/**
 * Обработчик фокуса на поле ввода фишки
 * Очищает поле, если значение равно 0, для удобного ввода нового числа
 */
function handleChipInputFocus(e) {
    const input = e.target;
    if (input.value === '0') {
        input.value = '';
    }
    // Выделяем весь текст для удобной замены
    input.select();
}

/**
 * Обработчик потери фокуса поля ввода фишки
 * Устанавливает 0, если поле пустое
 */
function handleChipInputBlur(e) {
    const input = e.target;
    if (input.value === '' || input.value === null) {
        input.value = '0';
        updateResults();
    }
}

/**
 * Обработчик изменения стоимости фишки
 */
function handlePriceInputChange() {
    updateResults();
}

/**
 * Обработчик фокуса на поле стоимости фишки
 */
function handlePriceInputFocus(e) {
    const input = e.target;
    // Выделяем весь текст для удобной замены
    input.select();
}

/**
 * Увеличение количества фишек на единицу
 * @param {string} chipId - ID поля ввода фишки
 */
function increaseChip(chipId) {
    const input = document.getElementById(chipId);
    if (input) {
        const currentValue = parseInt(input.value) || 0;
        input.value = currentValue + 1;
        updateResults();
    }
}

/**
 * Уменьшение количества фишек на единицу
 * @param {string} chipId - ID поля ввода фишки
 */
function decreaseChip(chipId) {
    const input = document.getElementById(chipId);
    if (input) {
        const currentValue = parseInt(input.value) || 0;
        const newValue = Math.max(0, currentValue - 1);
        input.value = newValue;
        updateResults();
    }
}

/**
 * Сохранение данных в localStorage
 */
function saveToLocalStorage() {
    try {
        // Сохранение количества фишек
        const chipsData = {};
        chipInputs.forEach(input => {
            chipsData[input.id] = input.value || '0';
        });
        localStorage.setItem(STORAGE_KEY_CHIPS, JSON.stringify(chipsData));
        
        // Сохранение стоимости фишки
        localStorage.setItem(STORAGE_KEY_PRICE, chipPriceInput.value || '20');
    } catch (error) {
        console.warn('Ошибка сохранения в localStorage:', error);
    }
}

/**
 * Загрузка данных из localStorage
 */
function loadFromLocalStorage() {
    try {
        // Загрузка количества фишек
        const chipsDataStr = localStorage.getItem(STORAGE_KEY_CHIPS);
        if (chipsDataStr) {
            const chipsData = JSON.parse(chipsDataStr);
            chipInputs.forEach(input => {
                if (chipsData[input.id] !== undefined) {
                    input.value = chipsData[input.id];
                }
            });
        }
        
        // Загрузка стоимости фишки
        const price = localStorage.getItem(STORAGE_KEY_PRICE);
        if (price) {
            chipPriceInput.value = price;
        }
    } catch (error) {
        console.warn('Ошибка загрузки из localStorage:', error);
    }
}

/**
 * Сброс всех полей ввода количества фишек
 */
function resetChipInputs() {
    chipInputs.forEach(input => {
        input.value = '0';
    });
    // Очистка localStorage для фишек (но сохраняем стоимость)
    try {
        localStorage.removeItem(STORAGE_KEY_CHIPS);
    } catch (error) {
        console.warn('Ошибка очистки localStorage:', error);
    }
    updateResults();
}

// Инициализация: добавление обработчиков событий
function init() {
    // Загрузка данных из localStorage
    loadFromLocalStorage();
    
    // Обработчики для полей ввода фишек (событие input для мгновенного обновления)
    chipInputs.forEach(input => {
        input.addEventListener('input', handleChipInputChange);
        // Также обрабатываем событие change на случай, если пользователь использует стрелки
        input.addEventListener('change', handleChipInputChange);
        // Обработчики для улучшения UX при ручном вводе
        input.addEventListener('focus', handleChipInputFocus);
        input.addEventListener('blur', handleChipInputBlur);
    });
    
    // Обработчик для поля стоимости фишки
    chipPriceInput.addEventListener('input', handlePriceInputChange);
    chipPriceInput.addEventListener('change', handlePriceInputChange);
    chipPriceInput.addEventListener('focus', handlePriceInputFocus);
    
    // Обработчики для кнопок увеличения/уменьшения
    chipButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const chipId = button.getAttribute('data-chip');
            if (button.classList.contains('chip-btn-increase')) {
                increaseChip(chipId);
            } else if (button.classList.contains('chip-btn-decrease')) {
                decreaseChip(chipId);
            }
        });
    });
    
    // Обработчик кнопки сброса
    resetButton.addEventListener('click', resetChipInputs);
    
    // Первоначальный расчет
    updateResults();
}

// Запуск приложения после загрузки DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}


