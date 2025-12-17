import { Controller } from './controller/controller.js';

const storeApp = new Controller();

window.onload = async () => {
    await storeApp.getAllProducts();
}

function validateInputs(inputs) {
    let isValid = true;
    for (const input of inputs) {
        input.setCustomValidity('');
        const span = document.querySelector(`#err-${input.id}`);

        if (!input.checkValidity()) {
            isValid = false;
            if (input.validity.valueMissing)
                input.setCustomValidity('Campo requerido');

            else if (input.validity.patternMismatch)
                input.setCustomValidity('Patrón incorrecto');

            else if (input.validity.tooShort || input.validity.tooLong)
                input.setCustomValidity(`Debe estar entre ${input.minLength} y ${input.maxLength} carácteres`);

            else if (input.validity.rangeUnderflow || input.validity.rangeOverflow)
                input.setCustomValidity(`Debe estar entre ${input.min} y ${input.max}`);
        }

        span.textContent = input.validationMessage;
    }

    return isValid;
}

document.getElementById('add-product').addEventListener('submit', (event) => {
    event.preventDefault();

    const inputs = event.target.querySelectorAll('input');
    
    if(!validateInputs(inputs)) return;
    
    const [name, price, units] = inputs;

    // storeApp.currentProduct() Objeto en
    if(!storeApp.currentProduct()) {
        storeApp.addProductToStore(name.value, units.value, price.value);
        return;
    } 

    storeApp.updateProductInStore(name.value, units.value, price.value);
    storeApp.clearForm();
});

document.querySelectorAll('form button')[1].addEventListener('click', (event) => {
    const idInput = document.querySelector('form input');
    if(idInput.value.length > 0) {
        event.preventDefault();
        storeApp.resetForm();
    }
});
