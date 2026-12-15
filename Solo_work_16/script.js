let form = document.querySelector('#request-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let object = document.querySelector('#object');
let code = document.querySelector('#code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateUsername() {
    if (username.value.trim().length < 3) {
        return showError(username, '#username-error', 'Ім\'я має містити щонайменше 3 символи');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        return showError(email, '#email-error', 'Введіть пошту з символом @ і крапкою після нього');
    }
    return showSuccess(email, '#email-error');
}

function validateObject() {
    if (object.value.trim().length < 3) {
        return showError(object, '#object-error', 'Назва об\'єкта має містити щонайменше 3 символи');
    }
    return showSuccess(object, '#object-error');
}

function validateCode() {
    let codePattern = /^[A-Za-z]{2}\d{2}$/;
    if (!codePattern.test(code.value.trim())) {
        return showError(code, '#code-error', 'Невірний код заявки: 2 латинські літери і 2 цифри. Приклад: SG15');
    }
    return showSuccess(code, '#code-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Потрібно погодитися з правилами спостережень');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let objectOK = validateObject();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && objectOK && codeOK && termsOK) {
        result.textContent = `Дякуємо, ${username.value.trim()}! Вас записано на спостереження: ${object.value.trim()}`;
    }
    else {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function () {
    result.textContent = '';
    validateUsername();
});
email.addEventListener('input', function () {
    result.textContent = '';
    validateEmail();
});
object.addEventListener('input', function () {
    result.textContent = '';
    validateObject();
});
code.addEventListener('input', function () {
    result.textContent = '';
    validateCode();
});
terms.addEventListener('change', function () {
    result.textContent = '';
    validateTerms();
});
