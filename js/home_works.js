// Проверка Gmail
const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value.trim();
    if (gmailRegExp.test(value)) {
        gmailResult.textContent = 'Почта верна';
        gmailResult.style.color = 'lightgreen';
    } else {
        gmailResult.textContent = 'Почта не верна';
        gmailResult.style.color = 'red';
    }
});

// Проверка ИИН (12 цифр)
const iinInput = document.getElementById('iin_input');
const iinButton = document.getElementById('iin_button');
const iinResult = document.getElementById('iin_result');

const iinRegExp = /^\d{12}$/;

iinButton.addEventListener('click', () => {
    const value = iinInput.value.trim();
    if (iinRegExp.test(value)) {
        iinResult.textContent = 'ИИН корректен';
        iinResult.style.color = 'lightgreen';
    } else {
        iinResult.textContent = 'Неверный ИИН';
        iinResult.style.color = 'red';
    }
});

// Проверка телефона РФ
const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const phoneRegExp = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;

phoneButton.addEventListener('click', () => {
    const value = phoneInput.value.trim();
    if (phoneRegExp.test(value)) {
        phoneResult.textContent = 'Номер телефона корректен';
        phoneResult.style.color = 'lightgreen';
    } else {
        phoneResult.textContent = 'Неверный номер телефона';
        phoneResult.style.color = 'red';
    }
});
